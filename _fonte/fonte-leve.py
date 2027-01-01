import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
def faz(alvo,out):
    f=TTFont(sys.argv[1]); ax=f['fvar'].axes[0]; k=(alvo-ax.minValue)/(ax.maxValue-ax.minValue)
    if alvo==340: print(ax.minValue,ax.defaultValue,ax.maxValue,{tuple(sorted(v.axes.items())) for g in f['gvar'].variations.values() for v in g},'HVAR' in f,'MVAR' in f)
    for g in f['gvar'].variations.values():
        for v in g: v.scaleDeltas(k)
    for t in('HVAR','MVAR','avar'):
        if t in f: del f[t]
    f=instancer.instantiateVariableFont(f,{'wght':700},inplace=False)
    for r in f['name'].names:
        if r.nameID in(1,4,16): r.string='Titulo Leve'
        if r.nameID==6: r.string='TituloLeve-Regular'
    f['OS/2'].usWeightClass=300; f.flavor='woff2'; f.save(out)
for a in(230,): faz(a,f"/tmp/leve{a}.woff2")
