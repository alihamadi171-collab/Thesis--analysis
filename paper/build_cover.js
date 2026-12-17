const fs=require('fs');const d=require('docx');const {Document,Packer,Paragraph,TextRun,PageBreak}=d;const F='Palatino Linotype';
const p=(t,o={})=>new Paragraph({spacing:{after:o.after??160},children:[new TextRun({text:t,font:F,size:o.size||22,bold:o.b,italics:o.i})]});
const kids=[p('Title page (upload separately from the anonymised manuscript)',{b:true,size:24}),
p('Title: “I Could Support Myself”: Economic Participation, Provider Roles and Psychosocial Well-Being among Older Syrian Refugees in Jordan'),
p('Article type: Article (original research)'),p('Target journal: Social Sciences (MDPI), section International Migration'),
p('Authors: Ali Ahmad Al Hamadi 1,* and Nada Eltaiba 1,2'),
p('1 Department of Social Work, German Jordanian University, Amman, Jordan'),
p('2 The University of Western Australia, Perth, WA 6009, Australia'),
p('* Correspondence: alihamadi171@gmail.com'),
p('Author contributions: Conceptualization, methodology, investigation, data curation, formal analysis and writing — original draft: A.A.A.H.; supervision, validation and writing — review and editing: N.E. All authors have read and agreed to the submitted version of the manuscript.'),
p('Ethics: Research proposal approved by the Graduate Studies Council, German Jordanian University (Ticket No. 88761; approval communicated 12 February 2026; effective from the first semester of 2025/2026).'),
new Paragraph({children:[new PageBreak()]}),p('Cover letter',{b:true,size:24})].concat(fs.readFileSync('cover.txt','utf8').split('\n\n').map(t=>p(t)));
Packer.toBuffer(new Document({sections:[{children:kids}]})).then(b=>{fs.writeFileSync(process.argv[2],b);console.log('ok')});
