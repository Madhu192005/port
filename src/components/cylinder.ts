import {
  Group,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from "three";
import { clamp, offset, type Frame } from "./gallery";

export function cylinder(
  canvas: HTMLCanvasElement,
  images: HTMLImageElement[],
  frame: Frame,
) {
  const context = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new Scene(),
    camera = new PerspectiveCamera(),
    ring = new Group();
  scene.add(ring);
  const step = (2 * Math.PI) / images.length;
  const span = step * 0.935;
  const radius = 1 / span;
  const cards = images.map((image, i) => {
    const height = image.naturalHeight / image.naturalWidth;
    const geo = new PlaneGeometry(1, height, 56, 1);
    const pos = geo.attributes.position;
    // A unit of image width follows a unit of arc length on the cylinder.
    for (let v = 0; v < pos.count; v++) {
      const a = pos.getX(v) * span;
      pos.setXYZ(v, radius * Math.sin(a), pos.getY(v), radius * Math.cos(a));
    }
    const tex = new Texture(image);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    tex.needsUpdate = true;
    const mat = new ShaderMaterial({
      transparent: true,
      uniforms: {
        photo: { value: tex },
        fade: { value: 1 },
        height: { value: height },
      },
      vertexShader: `
        varying vec2 coord;
        void main(){
          coord = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
        }`,
      fragmentShader: `
        varying vec2 coord;
        uniform sampler2D photo;
        uniform float fade, height;
        void main(){
          vec2 q = (abs(coord - 0.5) - 0.5) * vec2(1.,height) + 0.014;
          float d = length(max(q,0.)) - 0.014;
          float aa = max(fwidth(d),0.0001);
          gl_FragColor = vec4(texture2D(photo,coord).rgb,fade*(1.-smoothstep(-aa,aa,d)));
          #include <colorspace_fragment>
          gl_FragColor.rgb *= mix(0.54,1.,fade);
        }`,
    });
    const mesh = new Mesh(geo, mat);
    mesh.rotation.y = i * step;
    ring.add(mesh);
    return { mesh, tex };
  });
  let distance = 3,
    horizontal = 2,
    request = 0,
    visible = false,
    hover = 0,
    target = 0;
  function draw() {
    request = 0;
    if (!visible) return;
    const { turn, entry } = frame,
      entering = 1 - entry;
    hover += (target - hover) * 0.14;
    if (Math.abs(target - hover) > 0.001) invalidate();
    const spread = entering * 0.56;
    ring.rotation.set(
      -0.06 - entering * 0.08,
      -step * turn,
      0.04 + entering * 0.105,
      "ZXY",
    );
    ring.position.set(entering * horizontal * 0.58, -0.045 - entering * 0.1, 0);
    cards.forEach(({ mesh }, i) => {
      const delta = offset(i, turn, images.length);
      const angle = delta * step;
      // Move cards radially out from their own sectors during the entrance.
      mesh.position.set(
        Math.sin(i * step) * spread,
        0,
        Math.cos(i * step) * spread,
      );
      mesh.visible = Math.abs(angle) < Math.PI / 2 + span / 2;
      mesh.material.uniforms.fade.value = clamp(1.12 - 0.43 * Math.abs(angle));
    });
    camera.position.set(
      0.065 * hover,
      0.065,
      distance + radius + spread + entering * 0.72 - 0.055 * Math.abs(hover),
    );
    camera.lookAt(0, 0, radius + spread);
    renderer.render(scene, camera);
  }
  function invalidate() {
    if (visible && !request) request = requestAnimationFrame(draw);
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5, 2000 / w));
    renderer.setSize(w, h, false);
    distance = w < 900 ? 6 : 4.2;
    camera.aspect = w / h;
    horizontal = Math.max(w < 650 ? 1.24 : 1.64, 0.79 * camera.aspect);
    camera.fov =
      (360 / Math.PI) * Math.atan(horizontal / camera.aspect / (2 * distance));
    camera.updateProjectionMatrix();
    invalidate();
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    invalidate();
  });
  observer.observe(canvas);
  function move(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    target = e.type === "pointerleave" ? 0 : (e.clientX / innerWidth - 0.5) * 2;
    invalidate();
  }
  const host = canvas.parentElement!;
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", move);
  resize();
  return {
    invalidate,
    dispose() {
      visible = false;
      cancelAnimationFrame(request);
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", move);
      cards.forEach(({ mesh, tex }) => {
        mesh.geometry.dispose();
        mesh.material.dispose();
        tex.dispose();
      });
      renderer.dispose();
    },
  };
}
