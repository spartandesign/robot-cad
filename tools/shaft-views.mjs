/** Run node tools/shaft-views.mjs to rebuild the V31 diagrams and numbered keys. */
import {readFileSync, writeFileSync} from 'node:fs'
const root = new URL('../docs/',import.meta.url)
const save = (path,data)=>writeFileSync(new URL(path,root),data)
const ink='#163551', white='#ffffff', blue='#00747b', red='#dc3541'
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const group=(x,y,s,extra='')=>'<g transform="translate('+x+' '+y+') '+extra+'">'+s+'</g>'
const circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const box=(x,y,w,h,c,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
const line=(x,y,a,b)=>'<path d="M'+x+' '+y+'L'+a+' '+b+'"/>'
const label=(x,y,t,size=19,c=ink)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" stroke="none" font-size="'+size+'">'+t+'</text>'
const steel='url(#steel)',black='url(#black)',gold='url(#gold)'
const face=(x,body)=>group(x,0,body,'scale(.46 1)')
function tube(x,w,r,bore,finish=steel,cap='#cfdae3'){
  return group(x-w/2,0,face(0,circle(0,0,r,cap))+box(0,-r,w,2*r,finish,0)+face(w,circle(0,0,r,cap)+(bore?circle(0,0,bore,ink)+circle(2,0,bore*.66,white):'')))
}
function gear(n,square=false,wide=false){
  const r={12:31,36:66,60:96}[n],w=wide?39:20
  const p=(a,b)=>[Math.round(100*b*Math.cos(a))/100,Math.round(100*b*Math.sin(a))/100].join(',')
  const path=range(n,i=>[[-.5,r-6],[-.31,r-6],[-.16,r],[.16,r],[.31,r-6]].map(([t,b])=>p((i+t)*2*Math.PI/n,b)).join(' ')+' ')
  const rim=c=>'<polygon points="'+path+'" fill="'+c+'" stroke-width="1.5"/>'
  const web=n===12?'':circle(0,0,r-12,'#a21c30')+range(n===60?12:8,i=>group(0,0,box(-3,-r+12,6,r-20,'#f45854')+circle(0,29,5,white),'rotate('+i*360/(n===60?12:8)+')'))
  return '<g stroke="#761830">'+face(-w/2,rim('#97172a'))+box(-w/2,6-r,w,2*(r-6),'#a21c30',0)+range(n,i=>{
    const a=2*Math.PI*i/n
    return Math.cos(a)<0?face(-w/2,'<path d="M'+p(a,r)+'h'+(w/.46)+'" stroke="#761830" stroke-width="4"/>'):''
  })+face(w/2,rim(red)+web+circle(0,0,18,'#f66260')+(square?box(-12,-12,24,24,'#d2dde2')+box(-7,-7,14,14,ink):circle(0,0,11,white)))+'</g>'
}
function wheel(){
  return [-17,17].map(x=>group(x,0,face(0,circle(0,0,91,'#223348')+circle(0,0,67,'#53667a')+range(10,i=>group(0,0,box(-23,-101,46,25,steel,12)+box(-7,-64,14,50,ink),'rotate('+36*i+')'))+circle(0,0,25,black)+circle(0,0,12,white)))).join('')
}
function rail(){return box(-22,-82,39,164,steel)+box(-22,-82,6,164,'#8298ab')+range(5,i=>box(-10,-69+i*31,16,16,white))}
const nut=tube(0,16,21,10,steel)+face(9,'<path d="M0 -23L20 -12V12L0 23L-20 12V-12Z" fill="#b9ccd8"/>'+circle(0,0,10,white))
const screw=group(0,0,tube(-22,13,16,0,gold,'#efbb45')+box(-15,-7,42,14,steel)+range(9,i=>line(-12+i*4,-7,-8+i*4,7)))
const stack=(n,w,r=21)=>range(n,i=>tube((i-(n-1)/2)*(w+8),w,r,11))
const plates=range(4,i=>group(i*18-27,0,box(-7,-53,12,106,steel)+box(-5,-7,8,14,white)+box(-5,-39,8,12,white)))
const art={
 screw,end:group(0,0,screw,'scale(-1 1)'),rail:rail(),wheel:wheel(),nut,plates,
 short:tube(0,8,23,13,black,'#455a70'), hub:tube(0,9,26,14,black,'#455a70'),
 mid:tube(0,31,24,13,black,'#455a70'),long:tube(0,57,23,13,black,'#455a70'),thin:tube(0,69,16,13),
 g36:gear(36,false,true),g60:gear(60),g12:gear(12,true),slider:gear(36,true),motorGear:gear(36,true,true),
 bush:tube(0,15,21,10,black,'#53667a'),collar:tube(-7,31,22,11,black,'#455a70')+tube(12,7,44,11,black,'#455a70'),
 motor:box(-42,-62,99,124,black,12)+box(-5,-47,59,94,'#253347',5)+range(5,i=>line(5+i*9,-35,5+i*9,35))+tube(-45,21,27,10),
 eye:box(-14,-72,28,72,red,7)+tube(0,34,30,11),triple:stack(3,13),washers:stack(2,4),
 stops:stack(4,12),washer:stack(1,4),rod:tube(25,48,27,0,'#cf303d','#e85050')+tube(-23,49,8,0)
}
const start=[['screw','Outer #8-32 screw'],['rail','Outer rail web']]
const end=[['rail','Inner rail web'],['end','Inner #8-32 screw']]
const post='2″ round threaded post · ¼″ OD'
const views=[
 ['wheel','H7 + H29','Geared omni wheel',post, [...start,['short','0.065″ outer spacer'],['g36','Stock 36T HS gear'],['hub','0.065″ hub spacer'],['wheel','2.75″ omni'],['mid','Inner spacer · fit to hub'],...end],
 'Measure the wheel width W in inches across its hub faces. The CAD allows 1.315″ minus W for the inner spacer. Couple the wheel to the 36T through the hub mounting pattern. Confirm the coupling hardware clears the rail.'],
 ['idler','H11 + H25','Free idler',post,[...start,['mid','0.360″ outer spacer'],['g60','60T idler · ¼″ wide'],['thin','1.340″ thin-wall sleeve'],...end],
 'The long sleeve is on the robot-center side. Tighten both end screws and turn the gear. The sleeve must clear the adjacent gear teeth.'],
 ['bank','H15 + H21','Compound output',post,[...start,['mid','0.240″ outer spacer'],['g36','36T bank gear · ½″'],['long','0.850″ middle spacer'],['g60','60T low gear · ¼″'],['short','0.100″ inner spacer'],...end],
 'The 36T and 60T must turn together on the post. Confirm the coupling on the bench. For a turned ¼″ bank 36T, substitute 0.365″ at ③ and 0.975″ at ⑤. Keep ⑦ unchanged.'],
 ['selector','H18','Sliding selector','⅛″ square shaft · 3.72″ modeled span',[
 ['rail','Outer rail web'],['slider','Sliding 36T + insert'],['collar','Stepped thrust collar'],['g12','Sliding 12T + insert'],['bush','Inboard bushing'],['rail','Inner rail web'],['slider','Common 36T + insert']],
 'The collar flange faces the 12T. Only ②–④ slide. The common 36T stays fixed axially beyond the inner rail. Each insert has a modeled 0.130″ square opening. Check shaft support, retention and sliding fit before powering.'],
 ['input','H15 + H21','Motor input','Motor output · 1.69″ rotation envelope',[
 ['rail','Inner rail · reference'],['motorGear','Motor 36T'],['rail','Aluminum carrier'],['motor','V5 motor · 600 RPM']],
 'Start on the center side of the inner rail. The shaft projects out of the motor through the carrier to the 36T and ends short of the rail. It never joins the compound post. Align this gear with H18 part ⑦. Check engagement and retention before cutting a shaft.'],
 ['guide','H17 + H19','Selector guide','2″ guide screw · 276-5004',[
 ['screw','Guide screw head'],['rail','Outer stop bracket'],['nut','Guide nut'],['stops','Four ⅛″ spacers'],['washer','Stop washer · 22-33'],['plates','Four sliding plates']],
 'Use two parallel guides per side. The same four 276-1110 plates ride on both screws. Keep the plates free to move along the guides. The washer establishes the high stop.'],
 ['rod','Above H18','Rod connection','Cylinder rod · one per side',[
 ['nut','Outer rod nut'],['plates','Shared four-plate stack'],['nut','Inner rod nut'],['rod','Rod and cylinder']],
 'Thread the inner nut on first, pass the rod through the plate stack and fit the outer nut. Use the separate clamp screw and nut to hold the four layers together. The plates contact the collar from above and do not rotate with the gears.'],
 ['pivot','Center bridge','Cylinder pivot','1¾″ pivot screw · 276-4999',[
 ['screw','Pivot screw head'],['rail','First clevis ear'],['triple','Three ⅛″ spacers'],['washers','Two washers'],['eye','Rear cylinder eye'],['washers','Two washers'],['triple','Three ⅛″ spacers'],['rail','Second clevis ear'],['nut','Narrow nut']],
 'Read this crosswise from the screw head to the nut. Keep both washer pairs next to the eye. Check pivot diameter and free swing before connecting air.']
]
function draw([id,where,title,shaft,parts]){
 const pivot=id==='pivot', motor=id==='input'
 const positions=parts.map((_,i)=>70+i*940/(parts.length-1))
 if(id==='wheel') positions.splice(4,3,525,654,782)
 const left=motor?positions[1]-30:68, right=motor?positions[3]-40:1012
 const bar=id==='selector'?box(68,-8,944,17,steel)+line(68,-2,1012,-2):tube((left+right)/2,right-left,11,post===shaft?6:0)
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 410" width="1080" height="410" role="img"><title>'+where+' · '+title+'</title><desc>'+parts.map(([_,n],i)=>(i+1)+' '+n).join(', ')+'</desc><defs>'+
 [['steel','#8da2b5','#f5fcff','#8093a5'],['black','#26364b','#667b91','#192836'],['gold','#bd7512','#ffdf83','#a86c17']].map(([name,a,b,c])=>'<linearGradient id="'+name+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".35" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>').join('')+
 '</defs><rect width="1080" height="410" fill="white"/><g font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" stroke="'+ink+'" stroke-width="1.7" stroke-linejoin="round">'+
 label(100,31,pivot?'SCREW HEAD':motor?'INNER RAIL':'OUTSIDE',21)+label(540,31,where+'   /   '+title,24,blue)+label(980,31,pivot?'NUT END':'INBOARD',21)+
 '<path d="M25 200H1055" stroke="#86a1b8" stroke-dasharray="7 6" stroke-width="2"/>'+
 parts.map(([key],i)=>group(positions[i],200,line(0,-103,0,-107)+circle(0,-126,19,ink)+label(0,-118,i+1,23,white)+art[key])).join('')+
 box(15,317,1050,82,'#eef5fb',10)+group(0,338,bar)+label(540,383,shaft,23)+'</g></svg>'
}
const link=([id,where,title])=>'<a href="#ax-'+id+'">'+title+'</a>'
const section='<section id="shafts"><h2>Exploded views · shaft order</h2><p>Read from the outside of either rail pair toward the robot center. For the second side, start at its own outside rail. The pivot runs across the clevis. The bar below each drawing shows the same supporting post, shaft or screw by itself.</p>'+
 '<nav class="shaft-links" aria-label="Shaft diagrams">'+views.map(link).join('')+'</nav>'+
 '<aside>These are schematic drawings based on V31, with extra space between parts. Use the numbered keys for order. Spacer lengths are nominal CAD values. Measure the actual parts before cutting. Coupling and retention hardware still needs a physical fit check. Rail sections, repeated plates and screws shown from multiple angles count only once.</aside>'+
 views.map(v=>{
 const [id,where,title,shaft,parts,note]=v
 const path='media/v31/'+id+'.svg'
 save(path,draw(v))
 return '<article class="shaft" id="ax-'+id+'"><h3>'+where+' · '+title+'</h3><a href="'+path+'" aria-label="Enlarge '+title+'"><img width="1080" height="410" src="'+path+'" alt="'+title+' in installation order on '+shaft+'"></a><ol>'+parts.map(([_,name])=>'<li>'+name+'</li>').join('')+'</ol><p>'+note+'</p><a href="#shafts">All shaft views ↑</a></article>'
 }).join('\n')+'</section>'
const page=readFileSync(new URL('v31.html',root),'utf8').replace(/<section id="shafts">[\s\S]*?<\/section>\s*/,'').replace('<a href="#shafts">Exploded views</a>','')
save('v31.html',page.replace('<a href="#build">','<a href="#shafts">Exploded views</a><a href="#build">').replace('<h2 id="build">',section+'\n<h2 id="build">'))
