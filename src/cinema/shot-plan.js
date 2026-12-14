export const shots=[
 [],
 ['dawn boy breeze','field boy rabbit','street boy poet rababa','home boy sister drops','dark boy blanket','canal boy jars'],
 ['canal boy sail','canal boy ring','street boy dogs','field boy change','canal boy brother crossing'],
 ['home boy family','home boy mother comfort','street boy brother walk','field boy mother stop','dark boy alone'],
 ['home boy father cap','street boy walk','home boy father guests','home boy father stumble','home boy guest guests'],
 ['school boy master praise','school boy master book','school boy master oath','school boy master count','school monitor master witness'],
 ['home boy faqih book','street boy cousin laugh','school boy master book','school boy monitor scold','street boy walk'],
 ['home boy azhari case','school boy azhari pair','school boy pages','home mother azhari robe','street boy azhari procession'],
 ['court boy sheikh crowd','office boy clerk argue','court clerk azhari pulpit','home mother azhari incense','field boy villager harvest','shop boy tailor spool'],
 ['home little dolls','home boy little bread','dark little mother blanket','street boy father loss','office brother doctor medical','dark brother father sick','dark brother telegram','dark boy prayer'],
 ['home boy father promise','station boy father case','court boy sheikh pulpit','school boy azhari pages','school boy azhari book'],
 ['home daughter narrator letter','home daughter narrator tears','court boy azhari walk','home daughter narrator meal','home boy mother comfort','dark daughter narrator lamp'],
 ['street boy azhari walk','street boy cafe','street boy noise','stairs boy azhari climb','stairs boy parrot','flat boy mat'],
 ['flat boy door','court boy breeze','canal boy father sail','court boy sheikh crowd','flat boy azhari debate','court boy sheikh book','court boy wait'],
 ['flat boy door','flat boy tea','field boy cousin book','street boy minaret','dark boy rustle','dark boy azhari lamp','dark boy azhari rest'],
 ['dark boy ali stick','flat boy ali knock','street ali walk','flat boy ali laugh','flat boy bread','flat boy ali meal','dark boy azhari loss'],
 ['school boy azhari book','school student azhari buy','flat neighbor student coin','school student neighbor verse','flat boy neighbor pages','court student neighbor letter','dark boy azhari silence'],
 ['court boy faqih crowd','school boy faqih pages','flat boy azhari clock','court boy examiner scold','court boy examiner book','school boy examiner seal','office boy doctor medical'],
 ['flat boy azhari door','dark boy azhari invite','flat boy azhari tears','dark boy wait','flat boy azhari sweet','flat boy azhari letter'],
 ['canal boy cousin sail','station boy cousin case','dark boy lamp','court boy faqih pages','flat boy clock','stairs boy cousin embrace'],
 ['flat boy cousin book','court boy cousin walk','street boy cousin coin','school boy faqih pages','school student sheikh scold','dawn boy cousin walk','station boy cousin case'],
 ['station boy cousin walk','field boy villager stop','home boy father book','home boy father meal','street boy villager argue','home boy father praise','station boy father farewell'],
 ['court young sheikh debate','school young azhari book','school young azhari pair','court young marsafi crowd','school young marsafi verse','home mother marsafi meal','office young examiner letter','court young marsafi silence','office young director article','office young director door']
].map(row=>row.map(entry=>{
 const words=entry.split(' '),act=words.pop(),[place,left,right]=words;
 return {place,left,right,act};
}));
