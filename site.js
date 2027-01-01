/* Calculadora de análises. Dados: IN 161/2022, IN 313/2024 e RDC 907/2024 (Anvisa).
   Cada parâmetro: [nome, amostras (n), tolerância (c), limite (m), máximo (M)]. */
{
const A='Ausência',A0=A,IN='IN 161/2022, Anexo I, categoria ',I3='IN 161/2022, alterada pela IN 313/2024, categoria ';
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
 const fixo=el.dataset.calc,q=s=>el.querySelector(s),ol=q('.prods'),mais=q('.mais-p'),det=q('.det'),MAX=15;
 const op=k=>Object.entries(S[k].p).map(([i,p])=>`<option value="${k}.${i}">${p[0]}</option>`).join('');
 const segs=fixo==='todos'?['beb','cosm','carn']:fixo==='lab'?['beb','carn']:[fixo];
 const opcoes=segs.length>1?segs.map(k=>`<optgroup label="${S[k].nome}">${op(k)}</optgroup>`).join(''):op(segs[0]);
 const dado=v=>{const [k,i]=v.split('.');return S[k].p[i]},livre=v=>{const p=dado(v)[2];return !!p&&p[0][1]===null};
 const passo=(c,t,v,m)=>`<label class="ps ${c}"><span>${t}</span><span class="st"><button type="button" data-d="-1" aria-label="Diminuir: ${t}">−</button><input type="number" min="1" max="${m}" value="${v}" inputmode="numeric"><button type="button" data-d="1" aria-label="Aumentar: ${t}">+</button></span></label>`;
 let modo='p',aberto=0;
 const linhas=()=>[...ol.children];
 const novo=v=>{const li=document.createElement('li');li.innerHTML=`<div class="l1"><select class="pr" aria-label="Produto">${opcoes}</select>${passo('lt','Lotes por mês',20,999)}<button type="button" class="tira" aria-label="Remover este produto">×</button></div>${passo('ma','Amostras por lote do produto',1,99)}`;
  const s=li.querySelector('select'),us=linhas().map(l=>l.querySelector('.pr').value),V=[...s.options].map(o=>o.value);
  if(!v||!V.includes(v)){const u=us.at(-1),seg=u&&u.split('.')[0];v=V.find(x=>!us.includes(x)&&(!seg||x.startsWith(seg+'.')))||V.find(x=>!us.includes(x))||V[0]}
  s.value=v;ol.append(li);return li};
 const val=(l,c,m)=>Math.min(m,Math.max(1,Math.round(+l.querySelector('.'+c+' input').value)||1));
 const calc=()=>{
  const P=linhas().map(l=>{const v=l.querySelector('.pr').value,[nome,norma,ps]=dado(v),L=val(l,'lt',999),lv=livre(v),a=val(l,'ma',99);l.querySelector('.ma').hidden=!lv;
   const it=(ps||[]).map(([n,qt,c,m,M])=>({n,q:qt??a,c,m,M,t:(qt??a)*L}));return{nome,norma,ps,L,lv,a,it,t:it.reduce((s,x)=>s+x.t,0)}});
  const T=P.reduce((s,x)=>s+x.t,0),n=P.length;ol.classList.toggle('um',n<2);mais.hidden=n>=MAX;aberto=Math.min(aberto,n-1);
  q('.num').textContent=fmt(T);q('.tot').textContent=T||n>1?`ensaios por mês, somando ${n>1?n+' produtos':'todos os lotes do produto'}.`:'Sem padrão específico na norma para este produto.';
  const A={};for(const p of P)for(const x of p.it){const y=A[x.n]??={t:0,p:new Set};y.t+=x.t;y.p.add(p.nome)}
  const AL=Object.entries(A).sort((x,y)=>y[1].t-x[1].t);
  el.querySelectorAll('.modo button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===modo));
  det.innerHTML=modo==='a'?(AL.length?`<table><thead><tr><th>Análise</th><th>Produtos</th><th>Ensaios por mês</th></tr></thead><tbody>${AL.map(([k,x])=>`<tr><th scope="row">${k}</th><td>${x.p.size}</td><td>${fmt(x.t)}</td></tr>`).join('')}</tbody></table>`:'<p class="nota">Nenhuma análise prevista na norma para os produtos escolhidos.</p>')
   :P.map((p,i)=>`<details${i===aberto?' open':''} data-i="${i}"><summary><span>${p.nome}</span><b>${p.ps?fmt(p.t):'–'}</b></summary>${!p.ps?'<p class="nota">A IN 161/2022 não traz padrão específico para cerveja. O controle segue a especificação da cervejaria, e nossas microbiologistas ajudam a montar o plano.</p>':`<table class="pilha2"><thead><tr><th>Parâmetro</th>${p.lv?'':'<th>Amostras</th>'}<th>Limite</th><th>Máximo</th></tr></thead><tbody>${p.it.map(x=>`<tr><th scope="row">${x.n}</th>${p.lv?'':`<td data-l="Amostras"><span class="am" role="img" aria-label="${x.q} amostras, ${x.c} com tolerância">${Array.from({length:x.q},(_,k)=>`<i class="${k<x.c?'c':''}"></i>`).join('')}</span></td>`}<td data-l="Limite">${x.m}</td><td data-l="Máximo"${x.M?'':' class="na"'}>${x.M||(x.m===A0?'Não se aplica':x.m)}</td></tr>`).join('')}</tbody></table><p class="nota">Base: ${p.norma}. ${p.lv?'A norma traz os limites, mas o número de amostras é definido pela empresa.':'Cada círculo é uma amostra. Os laranjas mostram quantas podem passar do limite sem ultrapassar o máximo.'}</p>`}</details>`).join('');
  q('.wa').href='https://wa.me/5548998220565?text='+encodeURIComponent('Olá! Usei a calculadora do site e quero uma proposta.\n\n'+P.map((p,i)=>`${i+1}. ${p.nome}: ${p.L} lotes por mês${p.lv?`, ${p.a} ${p.a>1?'amostras':'amostra'} por lote`:''}${p.ps?`, ${fmt(p.t)} ensaios`:' (sem padrão específico na norma)'}`).join('\n')+`\n\nTotal: ${fmt(T)} ensaios por mês`+(AL.length?'\n\nPor análise:\n'+AL.map(([k,x])=>`- ${k}: ${fmt(x.t)}`).join('\n'):''));
 };
 const h=location.hash.slice(1);novo(h);
 ol.addEventListener('input',e=>{aberto=linhas().indexOf(e.target.closest('li'));calc()});
 ol.addEventListener('change',e=>{if(e.target.type==='number')e.target.value=Math.min(+e.target.max,Math.max(1,Math.round(+e.target.value)||1))});
 ol.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();const li=b.closest('li');
  if(b.dataset.d){const i=b.parentNode.querySelector('input');i.value=Math.min(+i.max,Math.max(1,(+i.value||1)+ +b.dataset.d));aberto=linhas().indexOf(li)}
  else{const p=li.previousElementSibling||li.nextElementSibling;li.remove();p.querySelector('.pr').focus()}calc()});
 mais.onclick=()=>{const li=novo();aberto=linhas().length-1;calc();li.querySelector('.pr').focus({preventScroll:true});li.scrollIntoView({block:'nearest'})};
 q('.modo').onclick=e=>{if(e.target.dataset.m){modo=e.target.dataset.m;calc()}};
 det.addEventListener('click',e=>{const s=e.target.closest('summary');if(!s)return;e.preventDefault();const i=+s.parentNode.dataset.i;aberto=aberto===i?-1:i;det.querySelectorAll('details').forEach((d,k)=>d.open=k===aberto)});
 calc();
}
const ab=document.getElementById('analiso');
if(ab){ab.innerHTML='<option value="">O que você produz ou analisa?</option>'+['beb','cosm','carn'].map(k=>`<optgroup label="${S[k].nome}">${Object.entries(S[k].p).map(([i,p])=>`<option value="${k}.${i}">${p[0]}</option>`).join('')}</optgroup>`).join('');
 ab.form.addEventListener('submit',e=>{e.preventDefault();location.href='calculadora.html'+(ab.value?'#'+ab.value:'')})}
for(const v of document.querySelectorAll('[data-vit]')){const B=[...v.querySelectorAll('.abas button')],I=[...v.querySelectorAll('.palco>img')],T=[...v.querySelectorAll('.leg')];let atual=0;
 const vai=n=>{B.forEach((b,i)=>{b.classList.toggle('on',i===n);b.setAttribute('aria-pressed',i===n)});I.forEach((x,i)=>x.classList.toggle('on',i===n));T.forEach((x,i)=>x.classList.toggle('on',i===n));atual=n};
 B.forEach((b,i)=>b.onclick=()=>vai(i));vai(0);
 if(T.length){/* passa sozinho até a pessoa interagir; no computador, troca ao passar o mouse */
  let tm=0,ho,livre=!matchMedia('(prefers-reduced-motion:reduce)').matches;
  const anda=()=>{v.classList.add('anda');tm=setInterval(()=>vai((atual+1)%B.length),5000)},para=()=>{clearInterval(tm);tm=0;v.classList.remove('anda')};
  const ob=new IntersectionObserver(([e])=>{if(!e.isIntersecting)para();else if(livre&&!tm)anda()},{threshold:.5});ob.observe(v);
  const fim=()=>{livre=false;para();ob.disconnect()};for(const t of ['pointermove','pointerdown','focusin','click'])v.addEventListener(t,fim,{once:true});
  if(matchMedia('(hover:hover)').matches)B.forEach((b,i)=>{b.onpointerenter=()=>{ho=setTimeout(()=>vai(i),110)};b.onpointerleave=()=>clearTimeout(ho)})}}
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
/* links como produtos#frascos abrem a busca já filtrada */
{const f={placas:'Placa',frascos:'Frasco',tubos:'Tubo',chromagar:'CHROMagar'}[location.hash.slice(1)],b=f&&document.querySelector(`.filtros [data-f="${f}"]`);if(b){b.click();addEventListener('load',()=>document.getElementById('meios').scrollIntoView())}}
/* seção de produtos: a opção 2 fica guardada em ?opcao=2, sem botão na tela */
{const o=document.getElementById('oferta');if(o){if(new URLSearchParams(location.search).get('opcao')==='2')o.querySelectorAll('section').forEach(s=>s.hidden=s.dataset.o!=='2');if(location.hash==='#oferta')addEventListener('load',()=>o.scrollIntoView({behavior:'instant'}))}}

/* calculadora de tempo de preparo (página Laboratórios) */
{const el=document.querySelector('[data-custo]');if(el){
 const v=k=>{const i=el.querySelector('#c-'+k);return Math.max(0,parseFloat(String(i.value).replace(',','.'))||0)};
 const n0=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:0});
 const n1=x=>x.toLocaleString('pt-BR',{maximumFractionDigits:1});
 const conta=()=>{
  const placas=v('placas'),lote=Math.max(1,v('lote')),tempo=v('tempo');
  const lotes=placas?Math.ceil(placas/lote):0,horas=lotes*tempo/60,ano=horas*12,dias=ano/8;
  el.querySelector('.num').textContent=placas&&horas?n1(horas):'';
  el.querySelector('.tot').textContent=placas&&horas?`horas por mês só preparando meio, em ${n0(lotes)} ${lotes===1?'lote':'lotes'}`:'Coloque as placas por mês para ver o resultado.';
  el.querySelector('.res').innerHTML=placas&&horas?[
   ['No ano',n1(ano)+' horas'],
   ['Em dias de trabalho',n1(dias)+' dias por ano'],
   ['Lotes de preparo',n0(lotes)+' por mês'],
   ['Placas por preparo',n0(lote)]
  ].map(([a,b],i)=>`<div${i===0?' class="forte"':''}><dt>${a}</dt><dd>${b}</dd></div>`).join(''):'';
  const txt=placas&&horas?`Olá! Usei a calculadora do site da Kitlabor. Hoje preparo ${n0(placas)} placas por mês, em ${n0(lotes)} lotes, o que dá ${n1(horas)} horas de preparo por mês e ${n1(ano)} horas por ano. Quero uma proposta de placas prontas.`:'Olá! Quero uma proposta de placas prontas para o meu laboratório.';
  el.querySelector('.wa').href='https://wa.me/5548998220565?text='+encodeURIComponent(txt);
 };
 el.querySelectorAll('input').forEach(i=>i.addEventListener('input',conta));conta();
}}

/* botao flutuante de WhatsApp: sempre visivel, em todas as paginas */
{const z=document.querySelector('.zap');if(z){requestAnimationFrame(()=>z.classList.add('ve'))}}

/* submenu de Segmentos: clique, teclado e fechar ao sair */
{const cx=document.querySelector('.topo .seg');if(cx){
 const bt=cx.querySelector('button'),pn=cx.querySelector('.sub');
 const abre=v=>{pn.hidden=!v;bt.setAttribute('aria-expanded',v)};
 bt.addEventListener('click',()=>abre(pn.hidden));
 cx.addEventListener('focusout',e=>{if(!cx.contains(e.relatedTarget))abre(false)});
 document.addEventListener('click',e=>{if(!cx.contains(e.target))abre(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pn.hidden){abre(false);bt.focus()}});
 addEventListener('resize',()=>abre(false),{passive:true});
}}
