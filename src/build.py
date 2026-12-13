import re,glob,os,sys
d=os.path.dirname(os.path.abspath(__file__))
def rd(p):
    return open(os.path.join(d,p),encoding='utf-8').read() if os.path.exists(os.path.join(d,p)) else ''
order=['tree','azi','harta','sand','journey','jurnal']
css=rd('core.css')+'\n'+'\n'.join(rd(f'parts/{n}.css') for n in order)
html='\n'.join(rd(f'parts/{n}.html') for n in order)
js=rd('core.js')+'\n'+'\n'.join('/* ---- %s ---- */\n'%n+rd(f'parts/{n}.js') for n in order)
t=rd('template.html')
t=t.replace('/*CSS*/',css).replace('<!--SECTIONS-->',html).replace('/*JS*/',js.replace('</script','<\\/script'))
out=sys.argv[1] if len(sys.argv)>1 else os.path.join(d,'..','index.html')
open(out,'w',encoding='utf-8').write(t)
print(len(t))
