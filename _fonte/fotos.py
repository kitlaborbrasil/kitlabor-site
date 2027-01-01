"""Prepara as imagens do site. Uso: python3 _fonte/fotos.py pasta_dos_originais"""
import sys; from PIL import Image,ImageOps; import numpy as np
O=sys.argv[1]; ab=lambda n:ImageOps.exif_transpose(Image.open(f'{O}/{n}')).convert('RGB')
hx=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)])/255
def sv(a,n,q=82): Image.fromarray((np.clip(a,0,1)*255).astype('uint8')).save(f'img/{n}.jpg',quality=q,optimize=True,progressive=True)
# painéis dos segmentos: foto em duas tintas, na cor da marca
D={'beb':('o/envase.jpg','#011726','#005996','#c4e3f5',.47,.5),'cos':('o/bisnaga.jpg','#2a1500','#d9860f','#fff0cf',.5,.5),'car':('o/costelas.jpg','#260b03','#cf4a12','#ffd9bf',.44,.5)}
for n,(f,e,m,c,b,cx) in D.items():
    for suf,w,h in (('',1100,1300),('-g',2000,1200)):
        i=ImageOps.fit(ab(f),(w,h),Image.LANCZOS,centering=(cx,.5)); L=np.asarray(i.convert('L')).astype(float)/255; L=L**(np.log(b)/np.log(L.mean())); L=np.clip(L,0,1)[...,None]
        a=np.where(L<.5,hx(e)+(hx(m)-hx(e))*L*2,hx(m)+(hx(c)-hx(m))*(L-.5)*2); sv(a,n+suf,70)
# fotos coloridas: mesma luz e sombra azulada
F={'placas':('o/placas.jpg',1500,1400,.92,None),'colonias':('o/colonias.jpg',2000,1200,.85,.36),'luva':('o/placa-luva.jpg',1500,1400,.62,.52)}
for n,(f,w,h,s,b) in F.items():
    a=np.asarray(ImageOps.fit(ab(f),(w,h),Image.LANCZOS)).astype(float)/255; L=(a@[.3,.59,.11])[...,None]; a=L+(a-L)*s
    if b: a=np.clip(a,0,1)**(np.log(b)/np.log(L.mean()))
    L=np.clip((a@[.3,.59,.11])[...,None],0,1); k=.3 if b else .1; a=a*(1-k*(1-L)**2)+hx('#052139')*k*(1-L)**2; sv(a,n)
i=ab('o/tubos.jpg'); i=i.crop((0,int(.24*i.height),int(.56*i.width),int(.76*i.height))); i.thumbnail((1400,1400)); i.save('img/tubos.jpg',quality=82,optimize=True)
i=ab('o/filtracao.jpg'); i=i.crop((0,int(.08*i.height),i.width,int(.95*i.height))); i.thumbnail((1500,1500)); i.save('img/filtracao.jpg',quality=82,optimize=True)
# telas reais do LabReport, com dados demonstrativos
for n in ('painel','historico','qualidade'): ab(f'lr-{n}.png').resize((1700,1100),Image.LANCZOS).save(f'img/lr-{n}.png',optimize=True)
ab('lr-historico-full.png').crop((383,706,2020,1662)).save('img/lr-graficos.png',optimize=True)
i=Image.open(f'{O}/lr-laudo.png').convert('RGB'); i.save('img/lr-laudo.png',optimize=True)
i=ab('o/frascos.jpg'); W,H=i.size; i.crop((int(.2*W),int(.255*H),W,int(.765*H))).resize((1500,1435),Image.LANCZOS).save('img/frascos.jpg',quality=80,optimize=True,progressive=True)
# página Produtos: painéis com a mesma luz (brancos puxados para o azul da marca)
def painel(n,f,x0,x1,y0,y1,g=1.22):
    i=ab(f); W,H=i.size; i=ImageOps.fit(i.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H))),(1500,1250),Image.LANCZOS); a=np.asarray(i).astype(float)/255
    L=(a@[.3,.59,.11])[...,None]; sat=a.max(-1,keepdims=True)-a.min(-1,keepdims=True); m=np.clip(1-sat*3.2,0,1)
    b=a**g; frio=b*np.array([.80,.89,.97]); a=b*(1-m)+frio*m; sv(a,n,80)
painel('p-placas','o/placas.jpg',.14,.94,0,1); painel('p-frascos','o/frascos.jpg',.1,1,.27,.77); painel('p-tubos','o/tubos.jpg',0,.86,.262,.74)
i=ab('o/tubos.jpg'); W,H=i.size; i.crop((0,int(.13*H),W,int(.75*H))).resize((1500,1398),Image.LANCZOS).save('img/tubos.jpg',quality=82,optimize=True,progressive=True)
# itens de revenda: folder do swab e catálogo 2026, com o fundo levado ao branco para fundir com a página
i=ab('o/swab.png').resize((1230,1845),Image.LANCZOS); i.save('img/swab.jpg',quality=84,optimize=True,progressive=True)
for n,c,fd in (('bolsa',(90,100,446,512),236),('micropipeta',(150,0,900,1006),244),('agitador',(180,20,906,966),247)):
    a=np.asarray(ab(f'o/{n}.png').crop(c)).astype(float)/fd; h,w=a.shape[:2]
    e=np.minimum.outer(np.minimum(np.arange(h),np.arange(h)[::-1])/(.05*h),np.ones(w)); x=np.minimum(np.arange(w),np.arange(w)[::-1])/(.06*w); e=np.clip(np.minimum(e,x),0,1)[...,None]
    a=np.clip(a,0,1)*e+(1-e); z=Image.fromarray((a*255).astype('uint8')); z=z.resize((int(900*w/h),900),Image.LANCZOS); z.save(f'img/{n}.jpg',quality=88,optimize=True,progressive=True)
# filtração com as bordas fundidas no fundo da seção da home
i=Image.open('img/filtracao.jpg').convert('RGB'); a=np.asarray(i).astype(float)/255; h,w=a.shape[:2]; r=lambda n,p:np.clip(np.minimum(np.arange(n),np.arange(n)[::-1])/(p*n),0,1)
e=np.minimum(r(h,.07)[:,None],r(w,.1)[None]); e=(e*e*(3-2*e))[...,None]; f=hx('#F1F2F7'); sv(np.minimum(a,1)*f*e+f*(1-e),'filtracao-home',84)
# home, opção 2: fotos largas para a tela cheia; opção 1: recorte do sistema de filtração
def larga(n,f,x0,x1,y0,y1): i=ab(f); W,H=i.size; ImageOps.fit(i.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H))),(2000,1080),Image.LANCZOS).save(f'img/w-{n}.jpg',quality=78,optimize=True,progressive=True)
larga('placas','o/placas.jpg',0,1,.1,.95); larga('frascos','o/frascos.jpg',0,1,.38,.74); larga('tubos','o/tubos.jpg',0,1,.3,.66); larga('luva','o/placa-luva.jpg',0,1,0,1); larga('colonias','o/colonias.jpg',0,1,0,1)
p=Image.open('img/filtracao-home.jpg').convert('RGB'); c=Image.new('RGB',(2000,1080),'#F1F2F7'); q=p.resize((int(p.width*900/p.height),900),Image.LANCZOS); c.paste(q,(1180,40)); c.save('img/w-filtracao.jpg',quality=80,optimize=True,progressive=True)
c=Image.new('RGB',(1000,1000),'#F1F2F7'); q=p.resize((int(p.width*860/p.height),860),Image.LANCZOS); c.paste(q,((1000-q.width)//2,0)); c.save('img/m-filtracao.jpg',quality=80,optimize=True,progressive=True)
p=Image.open('img/lr-painel.png').convert('RGB').resize((1420,919),Image.LANCZOS); c=Image.new('RGB',(2000,1080),'#0B3F6E'); c.paste(p,(1000,90)); c.save('img/w-labreport.jpg',quality=84,optimize=True,progressive=True)
# versões leves para o mosaico da home
for n in ('placas','frascos','tubos','colonias','luva'): i=Image.open(f'img/{n}.jpg'); i.thumbnail((1000,1000) if n!='colonias' else (1300,1300)); i.save(f'img/m-{n}.jpg',quality=74,optimize=True,progressive=True)
i=Image.open('img/lr-painel.png').convert('RGB').crop((0,0,1100,1100)); i.thumbnail((900,900)); i.save('img/m-labreport.jpg',quality=80,optimize=True,progressive=True)
# laboratórios: placa com colônias (escolha da Isabela, 29/12/2026). Nunca microscópio nem ágar sangue: remetem a análise clínica
def grafite(i,b):
    L=(np.asarray(i.convert('L')).astype(float)/255)[...,None]**b; e,m,c=hx('#090f11'),hx('#41595f'),hx('#e8f0f2')
    return np.where(L<.5,e+(m-e)*L*2,m+(c-m)*(L-.5)*2)
i=ab('o/colonias-placa.jpg'); W,H=i.size; cw=int(H*.846); x=int(.5*W-cw/2)
sv(grafite(i.crop((x,0,x+cw,H)).resize((1100,1300),Image.LANCZOS),.7),'lab',72)
q=grafite(i.resize((1400,1050),Image.LANCZOS),.8); a=np.ones((1200,2000,3))*hx('#090f11')
v=np.minimum(np.minimum(np.arange(1400),np.arange(1400)[::-1])[None,:]/160,np.minimum(np.arange(1050),np.arange(1050)[::-1])[:,None]/30).clip(0,1)[...,None]
a[110:1160,600:2000]=q*v+hx('#090f11')*(1-v); sv(a,'lab-g',74)
# CHROMagar: placa CCA real (foto do site da CHROMagar) substitui a foto de banco nos recortes de colônias
s=Image.open(f'{O}/o/chromagar-cca.png').convert('RGB')
s.crop((230,790,1330,1450)).resize((1300,780),Image.LANCZOS).save('img/m-colonias.jpg',quality=80,optimize=True,progressive=True)
s.crop((230,800,1330,1394)).resize((2000,1080),Image.LANCZOS).save('img/w-colonias.jpg',quality=78,optimize=True,progressive=True)
# cosméticos: painéis da cadeia de produção
def ambar(f,n,b,cx):
    i=ab('o/'+f); W,H=i.size; cw=min(W,int(H*.72)); ch=min(H,int(cw/.72)); x=int(min(max(cx*W-cw/2,0),W-cw)); i=i.crop((x,(H-ch)//2,x+cw,(H-ch)//2+ch)).resize((720,1000),Image.LANCZOS)
    L=np.asarray(i.convert('L')).astype(float)/255; L=np.clip(L**(np.log(b)/np.log(L.mean())),0,1)[...,None]; e,m,c=hx('#2a1500'),hx('#d9860f'),hx('#fff0cf')
    sv(np.where(L<.5,e+(m-e)*L*2,m+(c-m)*(L-.5)*2),n,74)
for f,n,b,cx in (('cos-po.jpg','c-materia',.5,.5),('cos-agua-gota.jpg','c-agua',.34,.5),('cos-tanque.jpg','c-ambiente',.45,.5),('cos-luva-azul.jpg','c-maos',.68,.38),('cos-pote.jpg','c-produto',.5,.5)): ambar(f,n,b,cx)
# cárneos e laticínios: pontos críticos da linha
for f,n_,b,cx in (('car-esteira.jpg','p-esteira',.44,.5),('car-linha.jpg','p-linha',.46,.5),('car-tanque-leite.jpg','p-tanque',.44,.5),('car-camara.jpg','p-camara',.4,.5),('car-queijos-cura.jpg','p-cura',.46,.5)):
    i=ab('o/'+f); W,H=i.size; cw=min(W,int(H*.72)); ch=min(H,int(cw/.72)); x=int(min(max(cx*W-cw/2,0),W-cw)); i=i.crop((x,(H-ch)//2,x+cw,(H-ch)//2+ch)).resize((720,1000),Image.LANCZOS)
    L=np.asarray(i.convert('L')).astype(float)/255; L=np.clip(L**(np.log(b)/np.log(L.mean())),0,1)[...,None]; e,m,c=hx('#260b03'),hx('#cf4a12'),hx('#ffd9bf')
    sv(np.where(L<.5,e+(m-e)*L*2,m+(c-m)*(L-.5)*2),n_,74)
# bebidas: onde a Pseudomonas se instala
for f,n_,b,cx in (('beb-vedacao.jpg','b-vedacao',.42,.5),('beb-valvula.jpg','b-valvula',.42,.5)):
    i=ab('o/'+f); W,H=i.size; cw=min(W,int(H*.9)); ch=min(H,int(cw/.9)); x=int(min(max(cx*W-cw/2,0),W-cw)); i=i.crop((x,(H-ch)//2,x+cw,(H-ch)//2+ch)).resize((900,1000),Image.LANCZOS)
    L=np.asarray(i.convert('L')).astype(float)/255; L=np.clip(L**(np.log(b)/np.log(L.mean())),0,1)[...,None]; e,m,c=hx('#011726'),hx('#005996'),hx('#c4e3f5')
    sv(np.where(L<.5,e+(m-e)*L*2,m+(c-m)*(L-.5)*2),n_,76)
