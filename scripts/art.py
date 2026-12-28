"""Generate the original studio illustrations. Optional authoring dependency: Pillow."""
from PIL import Image, ImageDraw
from pathlib import Path
out=Path('public/art')
out.mkdir(parents=True,exist_ok=True)
def wave():
    im=Image.new('RGB',(1140,580),'#142c92');d=ImageDraw.Draw(im)
    for x in range(0,1140,24):
        for y in range(0,580,24): d.point((x,y),fill='#697fd8')
    for i in range(115):
        t=(i-57)/57; x=570+t*556
        amp=(.21+.79*m.exp(-3*t*t))*(.68+.26*m.cos(9*t)) 
        h=183*amp*(.32+.68*abs(m.cos(9*t+.75)))
        for j in range(90):
            q=j/89; y=310-h+2*h*q+28*m.sin(6*t)
            v=int(120+125*m.sin(q*pi))
            d.ellipse((x-2.6,y-1.8,x+2.6,y+1.8),fill=(min(255,v-20),min(255,v+1),252))
    im.save(out/'echo.webp',quality=89)
wave()
def blocks(name,bg,palette):
    im=Image.new('RGB',(1000,520),bg); d=ImageDraw.Draw(im)
    for i in range(-10,11):
        d.line((500+67*i-600,560,500+67*i+600,-110),fill=palette[0])
        d.line((500+67*i+600,560,500+67*i-600,-110),fill=palette[0])
    for a,b,h in [(0,-1,95),(-1,0,65),(1,0,70),(0,1,56),(0,0,145)]:
        x=500+(a-b)*78;y=315+(a+b)*40;w=74;v=37
        d.polygon([(x-w,y-h),(x,y+v-h),(x,y+v),(x-w,y)],fill=palette[1])
        d.polygon([(x+w,y-h),(x,y+v-h),(x,y+v),(x+w,y)],fill=palette[2])
        d.polygon([(x-w,y-h),(x,y-v-h),(x+w,y-h),(x,y+v-h)],fill=palette[3])
    im.save(out/name,quality=87)
blocks('inventory.webp','#26242c',['#37343e','#be7041','#9b482f','#f5b775'])


