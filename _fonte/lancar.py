"""Gera a versão do domínio oficial em ../kitlabor-lancamento. Uso: python3 _fonte/lancar.py (na raiz)"""
import glob,json,os,re,shutil
D='https://kitlabor.com.br'; ANTIGO='https://antigo.kitlabor.com.br'  # endereço onde o WordPress atual vai ficar
S='../kitlabor-lancamento'; shutil.rmtree(S,ignore_errors=True)
shutil.copytree('.',S,ignore=shutil.ignore_patterns('.git','_fonte','README.md'))
os.chdir(S); rota=lambda f:'/' if f=='index.html' else '/'+f[:-5]
# política de privacidade (a do site atual é só um modelo vazio)
c=open('contato.html').read(); i=c.index('<main'); i=c.index('>',i)+1; j=c.index('</main>')
P='''<section style="padding:clamp(130px,18vh,190px) var(--lado) 90px"><div style="max-width:720px"><h1 class="t1">Política de <i>privacidade</i></h1>
<p style="margin-top:1.2em">Esta política explica como a Kitlabor trata dados pessoais neste site, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
<h2 style="margin:1.5em 0 .4em;font-size:1.5rem">O que o site coleta</h2><p>O formulário de contato e a calculadora montam uma mensagem no seu aparelho. Ela só chega à Kitlabor se você a enviar pelo WhatsApp. Nesse caso, recebemos o que você escreveu e o seu número.</p><p style="margin-top:1em">O serviço de hospedagem registra dados técnicos de acesso, como o endereço IP, para manter o site seguro e funcionando.</p>
<h2 style="margin:1.5em 0 .4em;font-size:1.5rem">Para que usamos</h2><p>Para responder ao seu contato, preparar orçamentos e prestar suporte técnico.</p>
<h2 style="margin:1.5em 0 .4em;font-size:1.5rem">Cookies e medição de visitas</h2><p>Se você aceitar, o site carrega o Google Tag Manager, que pode ativar ferramentas de medição de visitas e de anúncios e gravar cookies no seu aparelho. Sem o seu aceite, ele não é carregado. Guardamos a sua escolha neste navegador, e você pode mudá-la quando quiser em <a href="#cookies" data-cookies>Preferências de cookies</a>.</p>
<h2 style="margin:1.5em 0 .4em;font-size:1.5rem">Serviços de terceiros</h2><p>As conversas acontecem no WhatsApp, que tem política própria. A busca de certificados consulta os arquivos publicados pela Kitlabor.</p>
<h2 style="margin:1.5em 0 .4em;font-size:1.5rem">Seus direitos</h2><p>Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail <a href="mailto:atendimento@kitlabor.com.br">atendimento@kitlabor.com.br</a>.</p></div></section>'''
c=c[:i]+P+c[j:]; c=re.sub(r'<title>.*?</title>','<title>Política de privacidade | Kitlabor</title>',c)
c=re.sub(r'(<meta (?:name="description"|property="og:description") content=")[^"]*','\\1Como a Kitlabor trata dados pessoais neste site.',c); c=re.sub(r'(<meta property="og:title" content=")[^"]*','\\1Política de privacidade | Kitlabor',c)
open('politica-de-privacidade.html','w').write(c)
R=[]
for f in sorted(glob.glob('*.html')):
    s=open(f).read(); s=re.sub(r'<meta name="claude:search"[^>]*>\n?','',s).replace(D+'/politica-de-privacidade/','/politica-de-privacidade' if f=='404.html' else 'politica-de-privacidade.html')
    # links limpos: sem .html, para o menu nao custar um redirecionamento a cada clique
    s=re.sub(r'href="/?index\.html(#[^"]*)?"', lambda m:'href="/'+(m.group(1) or '')+'"', s)
    s=re.sub(r'href="/?([a-z0-9-]+)\.html(#[^"]*)?"', lambda m:'href="/'+m.group(1)+(m.group(2) or '')+'"', s)
    s=s.replace('Política de privacidade</a>. ','Política de privacidade</a>. <a href="#cookies" data-cookies>Preferências de cookies</a>. ',1)
    if f!='404.html':
        u=D+rota(f); R.append(u); s=s.replace('<meta name="robots" content="noindex">',f'<link rel="canonical" href="{u}"><meta property="og:url" content="{u}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:image" content="{D}/img/compartilhar.jpg"><meta name="twitter:card" content="summary_large_image">')
    open(f,'w').write(s)
s=open('estilo.css').read(); open('estilo.css','w').write(s+"""
.ck{position:fixed;z-index:60;left:16px;bottom:16px;width:min(430px,calc(100vw - 32px));background:#fff;color:#142427;border-radius:10px;box-shadow:0 14px 50px rgba(3,16,28,.35);padding:18px 20px;font-size:.94rem;line-height:1.5}.ck p{margin:0 0 14px;color:inherit}.ck a{color:#005996}.ck div{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ck button{font:600 .95rem/1 inherit;font-family:inherit;min-height:46px;border-radius:8px;border:1.5px solid #005996;background:#fff;color:#005996;cursor:pointer}.ck button:hover{background:#005996;color:#fff}.ck button:focus-visible{outline:3px solid #F5821F;outline-offset:2px}
""")
s=open('site.js').read()+"""
/* Medição: o Tag Manager só carrega depois do aceite */
{const ID='GTM-PBC8DDQD',K='kitlabor-cookies',le=()=>{try{return localStorage.getItem(K)}catch{return null}},gr=v=>{try{localStorage.setItem(K,v)}catch{}};
let ok=false;const liga=()=>{if(ok)return;ok=true;window.dataLayer=window.dataLayer||[];dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+ID;document.head.append(s)};
const pede=()=>{if(document.querySelector('.ck'))return;const d=document.createElement('section');d.className='ck';d.setAttribute('aria-label','Aviso de cookies');d.innerHTML='<p>Podemos usar cookies para medir as visitas e melhorar os nossos anúncios? <a href="/politica-de-privacidade">Saiba mais</a></p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
d.addEventListener('click',e=>{const v=e.target.dataset.v;if(!v)return;const antes=le();gr(v);d.remove();if(v==='sim')liga();else if(antes==='sim')location.reload()});document.body.append(d)};
const v=le();if(v==='sim')liga();else if(v!=='nao')pede();
/* Conversão do Google Ads: a tag do Tag Manager só reconhece o botão antigo do RD (id rd-floating_button). Este aviso faz os links de WhatsApp do site novo contarem nela, uma vez por clique.
   Quando o acionador for refeito no Tag Manager, apagar estas linhas para não contar em dobro. */
const conta=()=>{if(ok)dataLayer.push({event:'gtm.click','gtm.elementId':'rd-floating_button','gtm.elementUrl':'https://wa.me/5548998220565'})};
document.addEventListener('click',e=>{if(e.target.closest('a[href*="wa.me"]'))conta()});
document.addEventListener('click',e=>{if(e.target.closest('[data-cookies]')){e.preventDefault();pede()}})}
"""; open('site.js','w').write(s.replace(D+'/',ANTIGO+'/'))
open('robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {D}/sitemap.xml\n')
open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{u}</loc></url>' for u in R)+'</urlset>\n')
r=lambda a,b,p=True:{"source":a,"destination":b,"permanent":p}
json.dump({"cleanUrls":True,"trailingSlash":False,"redirects":[
 r('/solucoes/solucoes-para-a-industria-de-aguas-envasadas','/bebidas'),r('/solucoes/industrias-de-bebidas','/bebidas'),r('/solucoes/industrias-de-cosmeticos','/cosmeticos'),
 r('/solucoes/industrias-de-alimentos','/carneos-e-laticinios'),r('/solucoes/laboratorios-de-analise','/laboratorios'),r('/solucoes/companhias-de-saneamento','/laboratorios'),
 r('/solucoes','/#segmentos'),r('/linhas-de-produto','/produtos'),r('/catalogo/:p*','/produtos'),r('/comece-ja','/contato'),r('/politica-de-cookies','/politica-de-privacidade'),
 # certificados e PDFs antigos: temporário (302), porque o endereço do WordPress pode mudar
 r('/certificados/:p+',ANTIGO+'/certificados/:p+',False),r('/sem-categoria/:p+',ANTIGO+'/sem-categoria/:p+',False),r('/wp-content/:p+',ANTIGO+'/wp-content/:p+',False)]},open('vercel.json','w'),indent=1)
