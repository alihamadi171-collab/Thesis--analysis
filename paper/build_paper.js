const fs=require('fs');const d=require('docx');
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,BorderStyle,AlignmentType,Footer,PageNumber,LineRuleType}=d;
const F='Palatino Linotype';
const R=JSON.parse(fs.readFileSync('refs.json'));const T=JSON.parse(fs.readFileSync('tables.json'));const BM=JSON.parse(fs.readFileSync('backmatter.json'));const M=JSON.parse(fs.readFileSync('refs_mdpi.json'));const ANON=process.argv[3]==='anon';
const num={};let n=0;
const src=fs.readFileSync('paper_content.txt','utf8');
function cite(t){return t.replace(/\{([^}]+)\}/g,(_,g)=>{const ns=g.split(',').map(k=>{if(!num[k])num[k]=++n;return num[k];}).sort((a,b)=>a-b);
 const out=[];for(let i=0;i<ns.length;i++){let j=i;while(j+1<ns.length&&ns[j+1]===ns[j]+1)j++;out.push(j-i>=2?`${ns[i]}–${ns[j]}`:ns.slice(i,j+1).join(','));i=j;}return '['+out.join(',')+']';});}
const run=(t,o={})=>new TextRun({text:t,font:F,size:o.size||20,bold:o.b,italics:o.i});
const para=(t,o={})=>new Paragraph({alignment:o.al||AlignmentType.JUSTIFIED,spacing:{after:o.after??100,before:o.before||0,line:o.line||260},indent:o.ind,keepNext:o.kn,children:Array.isArray(t)?t:[run(t,o)]});
const B={style:BorderStyle.SINGLE,size:4,color:'000000'},N={style:BorderStyle.NONE,size:0,color:'FFFFFF'};
function table(tb){const w=tb.rows[0].length===5?[700,900,600,1500,4960]:[2600,4000,2060];
 const rows=tb.rows.map((r,i)=>new TableRow({tableHeader:i===0,children:r.map((c,j)=>new TableCell({width:{size:w[j],type:WidthType.DXA},borders:{top:i===0?B:N,bottom:(i===0||i===tb.rows.length-1)?B:N,left:N,right:N},margins:{top:40,bottom:40,left:60,right:60},children:[para(c,{size:17,b:i===0,al:AlignmentType.LEFT,after:0,line:220})]}))}));
 return [para(tb.caption,{size:18,b:true,al:AlignmentType.LEFT,before:120,kn:true}),new Table({width:{size:w.reduce((a,b)=>a+b),type:WidthType.DXA},columnWidths:w,rows}),para(tb.note,{size:16,i:true,al:AlignmentType.LEFT,after:160})];}
const kids=[];const ANONTX=t=>ANON?t.replace('the German Jordanian University (Ticket No. 88761)','[university removed for review]'):t;let abstract='',kw='',title='',type='';
for(const raw of src.split('\n')){const l=raw.trim();if(!l)continue;
 if(l.startsWith('@title ')){title=l.slice(7);continue}if(l.startsWith('@type ')){type=l.slice(6);continue}
 if(l.startsWith('@abstract ')){abstract=l.slice(10);
  kids.push(para(type,{i:true,size:18,al:AlignmentType.LEFT}));kids.push(para(title,{b:true,size:36,al:AlignmentType.LEFT,after:200,line:360}));
  if(ANON){kids.push(para('[Author names and affiliations removed for peer review]',{i:true,size:18,al:AlignmentType.LEFT,after:240}));}else{kids.push(para('Ali Ahmad Al Hamadi 1,* and Nada Eltaiba 1,2',{b:true,size:20,al:AlignmentType.LEFT,after:80}));
for(const t of ['1 Department of Social Work, German Jordanian University, Amman, Jordan','2 The University of Western Australia, Perth, WA 6009, Australia','* Correspondence: alihamadi171@gmail.com'])kids.push(para(t,{size:16,al:AlignmentType.LEFT,after:20}));
kids.push(para('',{after:200}));}
  kids.push(para([run('Abstract: ',{b:true,size:18}),run(cite(abstract),{size:18})],{after:120}));continue}
 if(l.startsWith('@keywords ')){kids.push(para([run('Keywords: ',{b:true,size:18}),run(l.slice(10),{size:18})],{after:300}));continue}
 if(l.startsWith('@table ')){kids.push(...table(T[l.slice(7)]));continue}
 if(l==='@backmatter'){for(let [k,v] of Object.entries(BM)){if(ANON)v=v.replace(/A\.A\.A\.H\./g,'Author 1').replace(/N\.E\./g,'Author 2').replace(/the German Jordanian University \(Ticket No\. 88761;/,'[university removed for review] (Ticket No. [removed];');kids.push(para([run(k+': ',{b:true,size:18}),run(v,{size:18})]));}continue}
 if(l.startsWith('## ')){kids.push(para(l.slice(3),{i:true,size:20,al:AlignmentType.LEFT,before:120,kn:true}));continue}
 if(l.startsWith('# ')){kids.push(para(l.slice(2),{b:true,size:20,al:AlignmentType.LEFT,before:200,kn:true}));continue}
 kids.push(para(cite(ANONTX(l)),{ind:{firstLine:425}}));}
kids.push(para('References',{b:true,size:20,al:AlignmentType.LEFT,before:240,kn:true}));
const order=Object.entries(num).sort((a,b)=>a[1]-b[1]);
for(const [k,i] of order)kids.push(para(`${i}.\t${M[k]}`,{size:17,al:AlignmentType.LEFT,ind:{left:425,hanging:425},after:40}));
console.log('refs cited',order.length,'of',R.order.length);
const doc=new Document({creator:'',title:title,sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1417,bottom:1417,left:1531,right:1531}}},
 footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],font:F,size:16})]})]})},children:kids}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(process.argv[2],b);console.log('ok',b.length)});
