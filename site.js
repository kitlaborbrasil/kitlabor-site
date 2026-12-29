/* Calculadora de análises. Dados: IN 161/2022, IN 313/2024 e RDC 907/2024 (Anvisa).
   Cada parâmetro: [nome, amostras (n), tolerância (c), limite (m), máximo (M)]. */
{
const A='Ausência',IN='IN 161/2022, Anexo I, categoria ',I3='IN 161/2022, alterada pela IN 313/2024, categoria ';
const sal=(n=5,c=0,u='25 g')=>[`Salmonella (${u})`,n,c,A,''];
const ec=(c,m,M,u='g')=>[`Escherichia coli (por ${u})`,5,c,m,M];
const st=(c,m,M)=>['Estafilococos coagulase positiva (por g)',5,c,m,M];
const bl=(m,M)=>['Bolores e leveduras (por mL)',5,2,m,M];
const aves=[['Salmonella Enteritidis (25 g)',5,0,A,''],['Salmonella Typhimurium (25 g)',5,0,A,''],ec(3,'5 × 10²','5 × 10³')];
const agua=['Coliformes totais (250 mL)','Escherichia coli (250 mL)','Enterococos (250 mL)','Pseudomonas aeruginosa (250 mL)','Esporos de clostrídios sulfito redutores (50 mL)','Esporos de Clostridium perfringens (50 mL)'].map(x=>[x,5,0,A,'']);
const cos=(m,M,t)=>[['Mesófilos aeróbios totais (por g ou mL)',null,null,m,M],...['Pseudomonas aeruginosa','Staphylococcus aureus','Coliformes totais e fecais'].map(x=>[x+' (1 g ou 1 mL)',null,null,A,'']),...(t?[['Clostrídios sulfito redutores (1 g)',null,null,A,'']]:[])];
const cq=e=>[['Enterotoxinas estafilocócicas (ng/g)',5,0,A,''],sal(),st(2,'10²','10³'),e];
const S={
beb:{nome:'Indústrias de bebidas',aj:['Placas prontas de produção própria','Equipamentos em comodato para montar o laboratório','Contraprova em laboratório parceiro','Microbiologistas por WhatsApp e telefone'],p:{
 agua:['Água mineral natural',IN+'24a',agua],
 sais:['Água adicionada de sais',IN+'24a',agua],
 refri:['Refrigerante',IN+'12a',[bl('10','10²')]],
 sucoc:['Suco ou refresco com conservador, sem refrigeração',IN+'12b',[bl('10','10²')]],
 sucop:['Suco pasteurizado refrigerado',IN+'12e',[sal(5,0,'25 mL'),['Enterobacteriaceae (por mL)',5,2,'10','10²'],bl('10','10²')]],
 sucon:['Suco in natura ou reconstituído',IN+'12f',[sal(5,0,'25 mL'),ec(2,'10','10²','mL')]],
 cerv:['Cerveja','',null]}},
cosm:{nome:'Indústria de cosméticos',aj:['Placas prontas de produção própria','CHROMagar Staph e Candida, com leitura pela cor','Microbiologistas por WhatsApp e telefone','Treinamento da equipe'],p:{
 t1:['Tipo I: infantil, área dos olhos ou contato com mucosas','RDC 907/2024, artigo 30',cos('10²','5 × 10²')],
 t2:['Tipo II: demais produtos suscetíveis','RDC 907/2024, artigo 31',cos('10³','5 × 10³')],
 t1t:['Talco infantil (Tipo I)','RDC 907/2024, artigo 30',cos('10²','5 × 10²',1)],
 t2t:['Talco (Tipo II)','RDC 907/2024, artigo 31',cos('10³','5 × 10³',1)]}},
carn:{nome:'Indústria de cárneos e laticínios',aj:['Placas prontas de produção própria','CHROMagar Salmonella Plus, STEC e Listeria','Testes rápidos FSTest para higiene de superfícies','Microbiologistas por WhatsApp e telefone'],p:{
 aves:['Carne de aves crua',I3+'5a',aves],
 bov:['Carne bovina crua',I3+'6a',[sal(),ec(2,'10','10²')]],
 sui:['Carne suína crua',I3+'6a',[sal(5,1),ec(3,'10²','10³')]],
 moi:['Carne bovina moída, hambúrguer ou almôndega crus',I3+'6b',[sal(),ec(2,'10','10²'),st(2,'10²','10⁴')]],
 lin:['Linguiça suína fresca',I3+'6c',[sal(5,1),ec(3,'10²','10³')]],
 coz:['Mortadela, salsicha ou presunto cozido',I3+'6f',[sal(10,0),['Clostridium perfringens (por g)',5,1,'10²','10³'],st(1,'10²','10³'),ec(2,'< 10','10²')]],
 lei:['Leite pasteurizado',IN+'9a',[['Enterobacteriaceae (por mL)',5,0,'10','']]],
 qdu:['Queijo com umidade abaixo de 46%',IN+'9b',cq(ec(2,'10','10²'))],
 qmo:['Queijo com umidade de 46% ou mais',IN+'9b',cq(ec(1,'10²','10³'))],
 iog:['Iogurte ou leite fermentado',IN+'9g',[sal(5,0,'25 mL'),ec(2,'3','10','mL'),bl('10²','10³')]]}},
lab:{nome:'Laboratório ambiental ou de análises de alimentos',aj:['Meios prontos em placas, frascos e tubos, de fabricação própria','CHROMagar para água: AquaCHROM e CCA','CHROMagar para alimentos: STEC, Salmonella Plus e Listeria','Microbiologistas por WhatsApp e telefone'],p:null}};

const fmt=x=>x.toLocaleString('pt-BR');
for(const el of document.querySelectorAll('[data-calc]')){
 const fixo=el.dataset.calc,q=s=>el.querySelector(s);
 const op=k=>Object.entries(S[k].p).map(([i,p])=>`<option value="${k}.${i}">${p[0]}</option>`).join('');
 const segs=fixo==='todos'?['beb','cosm','carn']:fixo==='lab'?['beb','carn']:[fixo];
 q('.pr').innerHTML=segs.length>1?segs.map(k=>`<optgroup label="${S[k].nome}">${op(k)}</optgroup>`).join(''):op(segs[0]);
 const calc=()=>{
  const [k,i]=q('.pr').value.split('.'),[nome,norma,ps]=S[k].p[i],L=+q('.lt').value,livre=!!ps&&ps[0][1]===null,a=+q('.ma').value||1;
  q('.ltv').textContent=L;q('.lma').hidden=!livre;q('.lma').style.display=livre?'':'none';
  let res;
  if(!ps){q('.out').innerHTML='<div class="res"><p class="g">A IN 161/2022 não traz padrão específico para cerveja. O controle segue a especificação da cervejaria, e nossas microbiologistas ajudam a montar o plano.</p></div>';res=`Produto: ${nome}\nLotes por mês: ${L}`}
  else{const lote=ps.reduce((t,p)=>t+(p[1]??a),0);
   q('.out').innerHTML=`<div class="linha"><strong class="num">${fmt(lote*L)}</strong><p class="g">ensaios por mês. ${ps.length>1?`São ${ps.length} parâmetros`:'É 1 parâmetro'} e ${lote} ensaios por lote do produto. Base: ${norma}.</p></div>
   <div><table class="pilha2"><thead><tr><th>Parâmetro</th>${livre?'':'<th>Amostras</th>'}<th>Limite</th><th>Máximo</th></tr></thead><tbody>${ps.map(([n,q,c,m,M])=>`<tr><th scope="row">${n}</th>${livre?'':`<td data-l="Amostras"><span class="am" role="img" aria-label="${q} amostras, ${c} com tolerância">${Array.from({length:q},(_,j)=>`<i class="${j<c?'c':''}"></i>`).join('')}</span></td>`}<td data-l="Limite">${m}</td><td data-l="Máximo"${M?"":' class="na"'}>${M||(m===A?'Não se aplica':m)}</td></tr>`).join('')}</tbody></table>
   <p class="nota">${livre?'A norma traz os limites, mas o número de amostras é definido pela empresa.':'Cada círculo é uma amostra. Os laranjas mostram quantas podem passar do limite sem ultrapassar o máximo.'}</p></div>`;
   res=`Produto: ${nome}\nNorma: ${norma}\nLotes por mês: ${L}\nEnsaios por mês: ${fmt(lote*L)}`}
  q('.wa').href='https://wa.me/5548998220565?text='+encodeURIComponent('Olá! Usei a calculadora do site e quero uma proposta.\n\n'+res);
 };
 const h=location.hash.slice(1);if([...q('.pr').options].some(o=>o.value===h))q('.pr').value=h;
 el.addEventListener('input',calc);calc();
}
const ab=document.getElementById('analiso');
if(ab){ab.innerHTML='<option value="">O que você produz ou analisa?</option>'+['beb','cosm','carn'].map(k=>`<optgroup label="${S[k].nome}">${Object.entries(S[k].p).map(([i,p])=>`<option value="${k}.${i}">${p[0]}</option>`).join('')}</optgroup>`).join('');
 ab.form.addEventListener('submit',e=>{e.preventDefault();location.href='calculadora.html'+(ab.value?'#'+ab.value:'')})}
for(const v of document.querySelectorAll('[data-vit]')){const B=[...v.querySelectorAll('.abas button')],I=[...v.querySelectorAll('.palco img')];
 const vai=n=>{B.forEach((b,i)=>{b.classList.toggle('on',i===n);b.setAttribute('aria-pressed',i===n)});I.forEach((x,i)=>x.classList.toggle('on',i===n))};
 B.forEach((b,i)=>b.onclick=()=>vai(i));vai(0)}
const bu=document.getElementById('busca');if(bu){const L=[...document.querySelectorAll('.lm label')],F=[...document.querySelectorAll('.filtros button')],or=document.getElementById('orca');document.querySelectorAll('.fab .paineis a').forEach(a=>a.addEventListener('click',()=>F.find(b=>b.dataset.f===a.dataset.f).click()));let fm='';
 const lim=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const ve=()=>{const t=lim(bu.value);let n=0;for(const l of L){const ok=l.dataset.n.includes(t)&&(!fm||l.dataset.f.split('|').includes(fm));l.hidden=!ok;n+=ok}document.getElementById('nada').hidden=n>0};
 const so=()=>{const S=L.map(l=>l.firstChild).filter(i=>i.checked);document.getElementById('conta').textContent=S.length?(S.length>1?S.length+' meios marcados':'1 meio marcado'):'';
  or.href='https://wa.me/5548998220565?text='+encodeURIComponent('Olá! Quero um orçamento de meios de cultura.'+(S.length?'\n\n'+S.map(i=>'- '+i.value).join('\n'):''))};
 bu.oninput=ve;F.forEach(b=>b.onclick=()=>{fm=b.dataset.f;F.forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});ve()});L.forEach(l=>l.firstChild.onchange=so)}
const vd=document.getElementById('tour');if(vd){const C=[...document.querySelectorAll('.caps button')];
 C.forEach(b=>b.onclick=()=>{vd.currentTime=+b.dataset.t;vd.play().catch(()=>{})});
 vd.ontimeupdate=()=>{const t=vd.currentTime;C.forEach((b,i)=>b.classList.toggle('on',t>=+b.dataset.t&&(!C[i+1]||t<+C[i+1].dataset.t)))}}
const m=document.querySelector('.menu');if(m)m.onclick=()=>{const n=document.querySelector('.topo nav');m.setAttribute('aria-expanded',n.classList.toggle('on'))};
const f=document.querySelector('form.ct');if(f)f.addEventListener('submit',e=>{e.preventDefault();const t=[...new FormData(f)].filter(x=>x[1]).map(([k,v])=>`${k}: ${v}`).join('\n');const a=document.getElementById('abrir');a.href='https://wa.me/5548998220565?text='+encodeURIComponent('Olá! Vim pelo site da Kitlabor.\n\n'+t);a.hidden=false;a.focus()});
}

/* certificados: consulta os PDFs publicados no WordPress da Kitlabor */
const cf=document.getElementById('cert');if(cf){const lo=document.getElementById('lote'),ul=document.getElementById('lotes'),ti=document.getElementById('tit');let vez=0,tm;
 const cria=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
 const aviso=(t,h,l)=>{const li=cria('li','espera',t+' ');const a=cria('a','',l);a.href=h;li.append(a);ul.replaceChildren(li)};
 const zap='https://wa.me/5548998220565?text='+encodeURIComponent('Olá! Preciso do certificado de um lote.');
 const vai=async()=>{const q=lo.value.trim(),n=++vez;ti.textContent=q?'Buscando…':'Últimos certificados';
  try{const r=await fetch('https://kitlabor.com.br/wp-json/wp/v2/media?'+new URLSearchParams({search:q||'Lote',mime_type:'application/pdf',per_page:q?20:7,_fields:'title,source_url,date'}));if(!r.ok)throw 0;const d=new DOMParser(),L=(await r.json()).map(x=>({...x,t:d.parseFromString(x.title.rendered,'text/html').body.textContent})).filter(x=>/^lote/i.test(x.t)&&x.source_url.startsWith('https://kitlabor.com.br/'));if(n!==vez)return;
   if(!L.length){ti.textContent='Nenhum certificado encontrado';aviso('Confira os 5 primeiros números da etiqueta. Se o lote estiver certo,',zap,'peça o certificado pelo WhatsApp.');return}
   if(q)ti.textContent=L.length>1?L.length+' certificados encontrados':'1 certificado encontrado';
   ul.replaceChildren(...L.map(x=>{const m=x.t.match(/^lote[_\s]*([\d]+)[.\/]?(\d*)[_\s-]*(.*)$/i)||[,x.t,'',''],li=cria('li'),a=cria('a');a.href=x.source_url;a.target='_blank';a.rel='noopener';const s=cria('span');s.append(cria('strong','',m[3]||'Meio de cultura'),cria('em','','Publicado em '+new Date(x.date).toLocaleDateString('pt-BR')));a.append(cria('b','',m[1]+(m[2]?'/'+m[2]:'')),s,cria('u','','Abrir PDF'));li.append(a);return li}))
  }catch{if(n!==vez)return;ti.textContent='A busca não respondeu';aviso('Tente de novo em instantes ou',"https://kitlabor.com.br/certificados/",'use a busca do site atual.')}};
 cf.addEventListener('submit',e=>{e.preventDefault();clearTimeout(tm);vai();if(innerWidth<901)ti.scrollIntoView({block:'center'})});lo.addEventListener('input',()=>{clearTimeout(tm);if(!lo.value||lo.value.trim().length>3)tm=setTimeout(vai,450)});vai()}
/* topo: some ao descer a página e volta ao subir */
{const R=document.documentElement;let y0=0;addEventListener('scroll',()=>{const y=scrollY;R.classList.toggle('rolou',y>40);if(Math.abs(y-y0)>6){R.classList.toggle('some',y>y0&&y>140&&!document.querySelector('.topo nav.on'));y0=y}},{passive:true})}
