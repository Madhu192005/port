"""Build phone-free public resume editions solely from approved portfolio copy."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
out=Path('src/assets/resumes')
out.mkdir(parents=True,exist_ok=True)
tracks={
'software-developer':('Software Developer','I build full-stack applications and AI-powered support tools, with a focus on practical workflows and usable interfaces.','JavaScript, TypeScript, Java, Python, SQL, React, Node.js, Express.js, PostgreSQL, Git, REST APIs',[
('Echo Base AI','Multilingual laptop troubleshooting assistant using retrieval-augmented generation, conversational context, ElevenLabs voice interaction and Capacitor.'),
('Supply Chain and Inventory Management','Inventory auditing, stock management, procurement tracking and supplier reliability analytics. Built with Express, SQLite and a static HTML/CSS/JavaScript frontend.'),
('ZIP Compression and Decompression CLI','Rust archive utility supporting DEFLATE compression, recursive directory traversal and safe error handling.')]),
'business-analyst':('Business Analyst','I connect business requirements with data analysis, reporting and software workflows.','Requirements gathering, process analysis, user stories, gap analysis, stakeholder analysis, Agile, Scrum, SQL, Power BI, Microsoft Excel, KPI analysis',[
('Supply Chain and Inventory Management','Inventory auditing, stock management, procurement tracking and supplier reliability analytics with role-based access.'),
('Sales Prediction and Analytics','Exploratory sales analysis, data cleaning, predictive modeling and business reporting with Python and Power BI.'),
('Electricity Demand Prediction','Analyzed historical consumption, engineered features and visualized electricity demand forecasts.')]),
'digital-marketing':('Digital Marketing','I develop content plans and explore search optimization, audience engagement and digital experiences.','On-page SEO, technical SEO, keyword research, content strategy, copywriting, Google Analytics 4, Search Console, Google Ads, Mailchimp, HubSpot',[
('E-commerce SEO and Content Marketing','Researched keywords, wrote 50+ optimized product descriptions and explored technical SEO and content planning.'),
('Social Media and Influencer Campaign','Planned multi-platform strategies, influencer partnerships, brand collaborations and audience engagement.'),
('SEO Growth and Website Optimization','Built a digital marketing agency website demonstration and explored SEO and website optimization.')])}
for slug,(role,summary,skills,projects) in tracks.items():
 doc=SimpleDocTemplate(str(out/(slug+'.pdf')),pagesize=A4,leftMargin=23*mm,rightMargin=23*mm,topMargin=18*mm,bottomMargin=16*mm,title='Madhusudhanan S | '+role,author='Madhusudhanan S')
 flow=[]
 def line(txt,size=10,bold=False,color='#262a32',gap=4):
    flow.append(Paragraph(txt,ParagraphStyle('line',fontName='Helvetica-Bold' if bold else 'Helvetica',fontSize=size,leading=size*1.32,textColor=colors.HexColor(color),spaceAfter=gap)))
 def heading(txt):
    flow.append(Spacer(1,6));line(txt.upper(),10,True,'#2546b9',6)
 line('Madhusudhanan S',25,True);line(role,15,True,'#2546b9')
 line('Tiruchirappalli, Tamil Nadu, India | madhusudhanan4321@gmail.com')
 line('<link href="https://github.com/Madhu192005">GitHub: Madhu192005</link> &nbsp; / &nbsp; <link href="https://www.linkedin.com/in/madhusudhanan-s-663b3a199/">LinkedIn: Madhusudhanan S</link>')
 heading('Profile');line(summary);heading('Skills');line(skills);heading('Selected projects')
 for title,body in projects:line(title,11,True,gap=1);line(body)
 heading('Experience and applied learning')
 line('Web Developer Intern | Codsoft Technologies',11,True,gap=1);line('Remote, October - November 2025. Developed product browsing, shopping cart and checkout workflows for a robotics components e-commerce platform.')
 line('Data Visualization Job Simulation | Tata Group - Forage',11,True,gap=1);line('Virtual, June 2025. Completed dashboard, business data visualization and operational analysis exercises.')
 heading('Education');line('B.Tech - Computer Science and Business Systems',11,True,gap=1);line('Saranathan College of Engineering, 2022 - 2026 | CGPA 8.1/10')
 doc.build(flow)

