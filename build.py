# Construit index.html : injecte le contenu (data.js + lessons.js) dans le gabarit src/app.html
s=open('src/app.html',encoding='utf-8').read()
d=open('src/data.js',encoding='utf-8').read()+"\n"+open('src/lessons.js',encoding='utf-8').read()
open('index.html','w',encoding='utf-8').write(s.replace('/*DATA*/',d))
