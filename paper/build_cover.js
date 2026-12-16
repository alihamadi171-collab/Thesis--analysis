const fs=require('fs');const d=require('docx');const {Document,Packer,Paragraph,TextRun,PageBreak}=d;const F='Palatino Linotype';
const p=(t,o={})=>new Paragraph({spacing:{after:o.after??160},children:[new TextRun({text:t,font:F,size:o.size||22,bold:o.b,italics:o.i})]});
const kids=[p('Title page (upload separately from the anonymised manuscript)',{b:true,size:24}),
p('Title: “I Could Support Myself”: Economic Participation, Provider Roles and Psychosocial Well-Being among Older Syrian Refugees in Jordan'),
p('Article type: Article (original research)'),p('Target journal: Social Sciences (MDPI), section International Migration'),
p('Authors: Ali Ahmad Al Hamadi 1,* and [supervisor full name] 1'),
p('1 School of Applied Humanities and Languages / Social Work Programme [confirm exact department], German Jordanian University, Amman, Jordan'),
p('* Correspondence: [corresponding author email]'),
p('Ethics: Institutional Review Board, German Jordanian University — protocol code [insert], date of approval [insert].'),
new Paragraph({children:[new PageBreak()]}),p('Cover letter',{b:true,size:24})].concat(fs.readFileSync('cover.txt','utf8').split('\n\n').map(t=>p(t)));
Packer.toBuffer(new Document({sections:[{children:kids}]})).then(b=>{fs.writeFileSync(process.argv[2],b);console.log('ok')});
