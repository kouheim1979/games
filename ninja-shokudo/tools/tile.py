import sys,glob
from PIL import Image
d,o,k,n=sys.argv[1],sys.argv[2],float(sys.argv[3]),int(sys.argv[4]); a=int(sys.argv[5]) if len(sys.argv)>5 else 0; b=int(sys.argv[6]) if len(sys.argv)>6 else 999
f=sorted(glob.glob(d+'/*.png'))[a:b]; im=[Image.open(x).convert('RGB') for x in f]; w,h=int(max(i.width for i in im)*k),int(max(i.height for i in im)*k); r=(len(im)+n-1)//n
s=Image.new('RGB',(n*(w+6),r*(h+6)),'white')
for i,m in enumerate(im): s.paste(m.resize((int(m.width*k),int(m.height*k)),Image.LANCZOS),((i%n)*(w+6),(i//n)*(h+6)))
s.save(o); print(s.size,[x.split('/')[-1] for x in f])
