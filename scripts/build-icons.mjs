import * as icons from 'simple-icons'
import {mkdir,writeFile} from 'node:fs/promises'
const names={
 'Java':'siOpenjdk','Python':'siPython','Rust (Basics)':'siRust','JavaScript':'siJavascript','TypeScript':'siTypescript','HTML5':'siHtml5','CSS3':'siCss','React':'siReact','Node.js':'siNodedotjs','Express.js':'siExpress','MySQL':'siMysql','PostgreSQL':'siPostgresql','MongoDB':'siMongodb','Docker (Basics)':'siDocker','Git':'siGit','GitHub':'siGithub','Postman':'siPostman','Figma':'siFigma','Pandas':'siPandas','NumPy':'siNumpy','Scikit-learn':'siScikitlearn','Selenium':'siSelenium','Jira':'siJira','Google Analytics 4':'siGoogleanalytics','Google Ads':'siGoogleads','Meta Ads Manager':'siMeta','Google Search Console':'siGooglesearchconsole','Looker Studio':'siLooker','Mailchimp':'siMailchimp','Accenture':'siAccenture','HubSpot':'siHubspot','WordPress':'siWordpress','ElevenLabs':'siElevenlabs','Capacitor':'siCapacitor'
}
await mkdir('public/icons',{recursive:true})
const output={"Power BI":"powerbi.svg","Microsoft Excel":"excel.svg","Canva":"canva.svg","OCI":"oracle.svg","Matplotlib":"matplotlib.svg"}
for(const [name,key] of Object.entries(names)){
 const icon=icons[key]
 if(!icon)throw Error('Missing Simple Icons glyph: '+key)
 const file=key.slice(2).toLowerCase()+'.svg'
 await writeFile('public/icons/'+file,icon.svg.replace('<svg ','<svg aria-hidden="true" '))
 output[name]=file
}
await writeFile('src/iconMap.json',JSON.stringify(output,null,2)+'\n')

