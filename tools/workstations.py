from pathlib import Path
from html import escape as esc
import csv, re
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from pypdf import PdfWriter
for font,fn in [('R','arial'),('B','arialbd')]:fm.registerFont(TTFont(font,'C:/Windows/Fonts/'+fn+'.ttf'))
D=Path('docs/stations')
base='https://spartandesign.github.io/robot-cad/'
os='https://dusd.onshape.com/documents/53d042b94a09e17c5fbd47fd/w/ea0f09f5707d35aa3c325413/e/'
master=os+'08186b6cc818122c88e7bd15'
lift=os+'c55f304447981c9dadb65ee4'
legacy='https://dusd.onshape.com/documents/5e734642c8c6875ee16f6557/w/b82cd4d7ce34408d333bad3b/e/'
ez='https://ez-robotics.github.io/EZ-Template/'
safety='https://kb.vex.com/hc/en-us/articles/360052788671-Precautions-and-Safety-Guidelines-When-Working-with-VEX-V5-Robots'
guide='https://www.vexrobotics.com/v5/competition/vrc-current-game'
policy='https://library.globalrobotics.org/hc/en-us/articles/51372675292820-Student-Centered-Policy'
links=[re.findall(r'https://dusd.onshape.com/[^" ]+',Path('docs/v31-29.html').read_text(encoding='utf8'))[0],legacy+'adc6dc5d767af347125b6c9b',lift,legacy+'b5fb8692bc02262571cff2e4']
keys=['drive','claw','lift','code']
names=['V31 two-speed drivetrain','R3.34 claw and R4.04M guides','Chain attachment and scoring stop','EZ-Template and one tracking pod']
refs=['v31-29.html','osprey.html','four-bar.html','odom.html']
details=['Hole map, spacers and high / low CAD','Guide patterns, chain video and catch details','Four-bar reference fixture and motion','Tracking wheel, post and cable details']
lists=['v31-29/parts.csv','osprey/kit.csv','stations/lift-parts.csv','media/odom/parts.csv']
aim=['Build one free-running side. Mirror it and prove both gear ratios by hand.','Build two jaws that pull inward, hold a Pin in a Cup and release without shaking.','Build one pin sample and a separate stop sample. Check both before making a set.','Make the robot drive straight, turn and stop. Add one measuring wheel and check its readings.']
kits=['''4|35-hole 1×2×1 rails, two inner and two outer
2|29-hole cross braces, 14.50 in each
4|276-8106 omni wheels, 2.75 in
4|276-4840 motors with matching 600 rpm cartridges
12 + 4|36T thick gears + 36T thin gears
8 + 2|60T thin gears + 12T thin selectors
2 + 2|15-hole motor carriers + H18 square shafts
14|Posts and ties, use one V31 variant throughout
2 + 1|276-8642 cylinders, 25 mm + 19-hole bridge
1 kit|Bearings, spacers, screws, collars and clevises per V31 list''','''1 + 2|276-4840 motor + 276-7573 48T gears
4 + 80|276-8030 8T sprockets + 228-2500-230 links
4|2 in soft rollers from 276-8823, count wheels
2 + 4|276-2169-001 12T gears + 276-1032 ties, plus spares
12 + 2|276-8023 bearings + 275-1065 steel bar locks
3 + 4|276-1149 shaft blanks + 276-2290 channel blanks
2 + 2|1/16 in polycarbonate catches and tapered guides
1|275-1089 #32 trial return band
4 + 4|275-1016 stop posts + 276-4991 guide screws
1 kit|Frame hardware, adapters, collars and spacers per claw list''','''1 + 1|276-2290 lug and matching clamp from channel stock
1|275-1140 steel bridge. Keep the original cross-tie
1 run|228-2500-230 IQ chain, include both adjacent links
2 + 2|M3 × 20 low-head screws and M3 locknuts, trial hardware
2 + 1|9 mm OD steel washers + M3 × 6 mm threaded support
1 + 1|11 mm tie spacer + 0.4 mm tie shim, 7 mm OD
1 + 1|Modified 276-7465 HS arm + 276-2290 angle on bridge
1 + 2|276-4993 pivot screw + 275-1024 steel washers
1 + 1|276-4991 brace screw + 276-4990 reaction screw
2 + 1|275-1027 Nylocks + modified 275-1016 reaction post''','''1 set|Borrow station 1 drive, controller and four motor cables
1 each|V5 Brain, battery, radio, USB cable and computer
1 + 1|V5 Inertial Sensor and 276-6050 Rotation Sensor
2|Smart Cables for the sensors, plus a radio cable
1 + 1|276-9044 2 in omni and 276-8023 bearing
1 + 1|228-2500-2225 capped shaft + 228-3510 rubber collar
1|275-1141 strip for two 7-hole cheeks and two 3-hole ears
2 + 2|Five-hole angle rails + matching light bands
4 each|276-2018 spacers and 275-1024 retaining washers
1 kit|Long pod deck, shoulder screws and hardware per pod list''']
steps=['''Choose one drawing|Start with variant A for Osprey. Compare a real post with the 1.900 in trial gap. If it measures 2 in, stop and review the B spacer stack. Never mix A and B.
Mark four rails|Choose the same H1 end on every rail. Count holes, starting at 1. Mark H18 first, then H15 and H21. Add H11, H25, H7 and H29. Pair the rails and check each mark.
Dry-fit a side|Fit the posts loosely between one inner and one outer rail. A screw must grip its threads before hitting bottom. Test a spare shaft through both sides. It should slide freely.
Build the wheel pairs|Couple a thick 36T gear to each omni at H7 and H29. Follow the A spacer drawing from outside to inside. Spin the hub and check every roller clears both rails.
Fit the free gears|At H11 and H25, add a thin 60T idler. An idler spins freely on its support. At H15 and H21, lock a thick 36T to a thin 60T so both turn together.
Make the selector|Align the outside bearing with H18 and its screws with H17 and H19. Fit the common shaft, fixed-position 36T and sliding 36T and 12T selectors. Match the two range drawings.
Check one side|With motors disconnected and air vented, select one range by hand. Turn slowly. Only one gear path should drive the wheels. Repeat in the other range. Stop if teeth bind.
Mirror and square|Build the second side from the same H1 end. Fit H35 ties and both 29-hole braces. Upper flanges face up. Match both diagonals before tightening a little at a time.
Mount the drive|Use one 15-hole carrier per side. Align the inboard motor shafts at H15 and H21, separate from the compound posts. Fit one thick 36T per motor. Leave plugs accessible.
Fit the shift bridge|With air disconnected, center the 19-hole bridge. Install both 25 mm cylinders with the clevises and pivot spacers in the detail drawing. Move both selectors by hand before plumbing.''','''Set out matched pairs|Print the guide profiles at actual size. Check scale against the drawing. Pair left and right plates, label inside faces and use temporary shafts to check matching holes.
Build the frame|Use the pivot row as your reference. Place four 5 in columns 1 in behind it at 0.5 and 2 in each side of center. Fit the shelf posts per plan. Leave the top open.
Align the bearings|Seat four fixed bearings and four on each jaw. Slide straight test shafts through each pair before tightening. If a shaft catches, realign the bearings.
Make mirror jaws|Lay the jaws side by side. Place one 8T sprocket at each pivot and one at each roller axle. Fit two soft rollers per roller axle. Check the rolling surfaces match in height.
Fit the chains|Count two groups of 40 links. Make one uncrossed loop per jaw. Sight along the sprockets. Turn a full loop by hand and correct any climbing or rubbing.
Mesh the drive|Fit the two 48T gears and align one with the motor. Keep the motor unplugged. Turn one gear. The other turns backward and both inner roller surfaces must pull toward the frame.
Build the ratchets|Fit one 12T gear and two guided tie tips on each jaw. A pawl is a tip that catches a tooth. Start long, trim a tiny amount and test. Never use a motor while trimming.
Check the backups|Seat a steel bar lock beneath each keyed plastic catch. Test each tip alone and then both together across all 12 teeth. One direction should click. The other should hold.
Add tapered guides|Fit both guides underneath with wide ends facing the incoming object. Use four 3/8 in screws up into the 1 in stop posts. Confirm the jaws reach both stops without pinching a guide.
Fit the return|Try one #32 band between matching moving jaw posts below the ratchets. Keep it clear of gears and chains. Check the release motion by hand and close the frame. Do not force a locked jaw.''','''Start with one sample|Use the fixed-side attachment around pin 300 as the example. Find its lug, bridge and adjacent tie in the lift model. Work on a bench fixture. Leave the robot and other seven sets alone.
Check the pattern|Compare the two M3 axes to the actual lug. The model places their centers 0.375 in apart. The steel bridge supports the screw ends. Check the real holes before copying this spacing.
Make the supports|With instructor approval transfer the hole centers to scrap first. Clamp the work and use approved tools. Deburr both faces. Keep the original VEX cross-tie intact. No tapping or countersinking.
Fit the pin side|Start the M3 screw through the steel bridge. Pass it through the open link space and into the 6 mm threaded support. Seat the support against the lug. Never drill a chain link.
Fit the tie side|On the parallel screw use the 0.4 mm shim under the bridge, then the 11 mm spacer to the lug. Fit a 9 mm OD washer and locknut on the back of each lug hole. Keep the bridge parallel.
Check the chain|The support and bridge carry the pin on opposite sides of the chain. Flex both neighboring links. If a side plate rubs, stop. Check link position and screw diameter before changing any holes.
Build the stop separately|Use the R4.19D arm, bracket and bridge geometry. Verify pivot bores of 0.176 in in the arm and 0.192 in in the bracket in CAD. Use a prepared sample if tooling cannot hold that fit.
Capture the arm|Fit the 5/8 in screw from below through bracket, washer, swinging arm, washer and Nylock. Check the screw reaches through the nylon. The arm must turn without wobbling or binding.
Brace the bracket|Fit the 1/4 in reaction screw into the prepared post and the separate 3/8 in through screw with Nylock. Mark both nuts and the bracket so movement will show. Test the pivot over 90 degrees.
Check the load path|With the four-bar supported at pickup, swing out the stop. Move slowly toward scoring. Confirm the arm seats against the reaction face. Unload and return to pickup before folding it away.''','''Start a port map|With the battery disconnected, label both ends of every cable. Write down the actual Brain ports for left and right motors, IMU, radio and tracking sensor. Never guess a port.
Mount the IMU|The inertial sensor measures heading. Secure it to the rigid chassis, away from flexing panels. Route its cable clear of the shifter. Connect a charged battery only after inspection.
Configure the project|Use the official EZ-Template starter in PROS. Save a team copy. Match motor ports, direction, IMU port, 2.75 in drive wheels and effective wheel rpm. Record the library version.
Verify direction|Support the drive wheels off the mat on a stable stand. Keep everyone clear. Let the IMU calibrate without moving it. Use a brief low-speed command. Both sides must drive forward together.
Make a baseline|On a clear mat in one confirmed gear, mark the axle start. Command 24 in straight, stop, then measure. Test a separate 90 degree turn. Record errors before changing one setting.
Build the Long pod|Label two seven-hole cheeks from the wheel end. H1 is the axle, H3 holds sensor and bearing, H6 is the pivot and H7 holds the moving band post. Use the Long drawing for the deck.
Fit the wheel|Align the rotation sensor rotor and opposite bearing with H1. Secure each at H3. Slide the capped shaft from the bearing through the wheel into the sensor. Add the collar and check free rotation.
Add light preload|Fit the H6 shoulder pivots through ears and cheeks. Loop one band per side from H7 to the fixed post above it. The short tail lifts and the wheel presses down. Leave slack in the cable.
Calibrate distance|Roll a measured 24 in. Record absolute wheel turns. Effective diameter equals distance divided by (3.1416 times turns). Repeat three times. Check sign and actual pod offset before enabling odometry.
Compare and recover|Repeat the baseline with tracking enabled. Use a motion timeout and a driver cancel. Keep shifting disabled until both gear speeds are verified. Record a safe stop if the target is missed.''']
test=[
['Mark H18 and both wheels on one side. With motors disengaged and air vented, turn H18 five times. Observe from the same side each time. Test both sides.','High should give five opposite wheel turns. Low should give one opposite turn. Repeat each gear three times per side. Use a second sheet as needed. Stop if teeth bind.','High range|Low range|Both sides|Selector sync|Free rolling|Plug access','Side / gear','Front turns','Rear turns','Bind or skip?','Both sides pass three times per gear. Give station 4 the verified starting gear and wheel direction.'],
['Use one object at a time, then a Pin nested inside a Cup. Start centered. Mark offsets of half an inch on each side. Try one inch only after clean smaller offsets.','Count pickup, five seconds of retention and release on command. Reset between trials. Record a separate set per object and offset. Reject a split guide or skipped tooth.','Cup|Pin|Pin in Cup|Left offset|Right offset|All teeth hold','Piece / offset','Pickup','Hold 5 s','Release','Aim for 9 clean trials in 10 per condition. Give station 3 the measured claw and payload mass.'],
['Keep the sample off the powered robot. Flex neighboring links and mark the screw heads. Test the stop unloaded first. An adult must approve any restrained load test.','Use an independent catch and secured mass. Increase total test mass in stages of 0.35, 0.70, 1.05 and 1.40 kg. Keep clear of the drop zone. Stop on binding, bending, loosening or loss of contact.','Links free|Bridge flat|Nut engaged|Arm seats|Marks aligned|No cracks','Pin / mass','Rub or bind','Seat / play','Mark moved?','Inspect after unloading. Any slip or permanent bend means stop. Get a second check before copying.'],
['Use a taped start line, one gear and the same battery condition. Run five 24 in drives and five 90 degree turns. Repeat on a new sheet with tracking enabled.','Measure from the same axle mark. Error equals actual minus target. A 23.5 in move toward a 24 in target gives an error of minus 0.5 in. Change just one setting between sets.','Drive signs|IMU ready|Pod sign|Wheel contact|Cable slack|Cancel tested','Gear / target','Actual','Error','Setting','Aim for 4 of 5 within 1 in and 4 of 5 within 3 degrees. Share the port map and stop command.']]
tools=['Square, marker, ruler, drivers, calipers and two straight test shafts.','Drivers, calipers, marker, flush cutters, square and real game pieces.','Clamped fixture, calipers, drivers, marker and instructor-approved tools.','PROS computer, stand, ruler, tape, square, cables and charged battery.']
safe='Wear eye protection. Disconnect the battery and vent air before adjustments. Support moving parts. Use cutting tools only with instructor approval. Keep clear during powered tests.'
navy='#112F43';teal='#006C63';orange='#B84A17';ice='#EDF4F6'
def txt(x,y,s,z=10,b=False,f=navy):
 font='B' if b else 'R'
 assert x+fm.stringWidth(s,font,z)<586,(s,x,z)
 c.setFillColor(HexColor(f));c.setFont(font,z);c.drawString(x,y,s)
def para(y,s,w=528,x=36,size=10.5,lead=14):
 for z in simpleSplit(s,'R',size,w):txt(x,y,z,size);y-=lead
 return y
def rect(x,y,w,h,col):
 c.setFillColor(HexColor(col));c.rect(x,y,w,h,fill=1,stroke=0)
def link(x,y,lab,url):
 txt(x,y,lab,10,True,teal);c.linkURL(url,(x,y-4,x+fm.stringWidth(lab,'B',10),y+12),relative=0)
def art(i):
 def box(x,y,w,h,f):rect(36+x,655-y-h,w,h,f)
 def line(x,y,u,v,f=navy,k=1.5):
  c.setStrokeColor(HexColor(f));c.setLineWidth(k);c.line(36+x,655-y,36+u,655-v)
 def dot(x,y,r,f=navy):
  c.setFillColor(HexColor(f));c.circle(36+x,655-y,r,stroke=0,fill=1)
 def label(x,y,s,col=navy,z=10):txt(x+36,655-y,s,z,True,col)
 box(0,0,540,160,ice)
 if i==0:
  label(12,18,'SIDE VIEW    /    Count from the same end on both rails',teal)
  box(19,66,502,18,navy)
  for j in range(35):box(23+14.35*j,72,6,6,'#FFFFFF')
  for j,t,r in zip([7,11,15,18,21,25,29],['Wheel','Idler','Pair','Shift','Pair','Idler','Wheel'],[26,21,19,15,19,21,26]):
   x=26+14.35*(j-1);f=orange if j==18 else teal;dot(x,75,r,f);dot(x,75,5,'#FFFFFF');label(x-10,42,'H'+str(j),f);label(x-13,119,t)
  label(17,57,'H1');label(490,57,'H35');label(17,144,'Pair = 36T and 60T locked together. The 60T idlers must spin freely.')
 if i==1:
  label(12,18,'TOP VIEW    /    Incoming object enters between the rollers',teal)
  for j,x in enumerate([242,298]):
   end=197 if j==0 else 343
   dot(x,51,27,navy);line(x,51,end,116,teal,9);dot(x,51,4,orange);dot(end,116,21,teal);dot(end,116,6,navy)
  line(270,148,270,92,orange,3);line(270,92,263,103,orange,3);line(270,92,277,103,orange,3)
  label(12,50,'48T gears');line(97,48,212,48);label(12,102,'Soft roller');line(74,100,174,114)
  label(371,51,'Pawl at each pivot');line(319,53,366,49);label(374,84,'Uncrossed chain');line(323,81,369,81)
  label(202,151,'Intake',orange);label(374,124,'2 rollers per jaw')
 if i==2:
  label(12,18,'PIN SAMPLE    /    Side view',teal);label(299,18,'STOP    /    Pivot stack',teal)
  box(56,37,10,96,teal);box(209,37,10,96,navy)
  for y in (59,109):
   box(28,y-3,199,6,orange);box(219,y-8,9,16,orange);box(33,y-9,16,18,navy);box(49,y-12,6,24,orange)
  box(66,49,69,20,navy);box(66,99,136,20,navy);box(202,99,7,20,teal)
  label(72,62,'Support','#FFFFFF',9);label(91,112,'11 mm spacer','#FFFFFF',9);label(145,43,'Chain');line(158,45,158,53);label(13,89,'Lug',teal);line(35,86,57,79);label(189,147,'Bridge');label(68,147,'Tie + shim',teal);label(234,63,'Pin',orange);label(234,112,'Tie',orange)
  line(281,24,281,145,'#B7CDD4')
  box(345,28,8,104,orange);box(331,35,36,19,navy);box(326,55,46,5,orange);box(329,61,97,25,teal);box(326,87,46,5,orange);box(310,93,84,13,navy);box(332,106,34,12,orange)
  label(394,45,'Nylock');line(368,42,390,42);label(433,77,'Swing arm',teal);label(404,104,'Bracket');label(300,143,'Washer above and below arm',orange)
 if i==3:
  label(12,18,'LONG POD    /    Number the cheek from the wheel end',teal)
  box(82,79,312,16,navy);dot(88,87,44,teal);dot(88,87,27,ice)
  for j in range(7):dot(88+50*j,87,6,orange if j in (0,2,5,6) else '#ffffff')
  box(322,31,102,10,teal);line(388,37,388,87,orange,4);dot(388,36,6,orange)
  label(77,68,'H1');label(14,147,'Wheel and sensor axis');label(143,52,'H3  Mount');line(188,56,188,77)
  label(280,125,'H6  Pivot');line(338,94,320,114);label(375,112,'H7  Tail');label(431,38,'Fixed post');label(411,68,'Light band',orange);line(388,64,407,64,orange);label(180,147,'Tail up pushes the wheel down. Fit one loop per side.')
def head(i,j,title):
 rect(0,706,612,86,navy);txt(36,761,'SPARTAN   /   OSPREY    +    STATION 0'+str(i+1)+'     /     '+['KIT','ASSEMBLY','TEST'][j-1],10,True,'#80E2CE');txt(36,724,title,22,True,'#FFFFFF')
def cad_urls(name):
 return re.findall(r'href="(https://dusd.onshape.com/documents/[^"]+)"',Path('docs/'+name+'.html').read_text(encoding='utf8'))
high,low=cad_urls('v31-29')[:2]
bench,intake,motion=cad_urls('osprey')[1:4]
side,long=cad_urls('odom')[:2]
models=[
 [('V31 high gear',high),('V31 low gear',low)],
 [('R3.34 claw',bench),('R4.04M guides',intake),('Chain video (MP4)',motion)],
 [('R4.19D lift and stop',lift),('R4.18J-B2 bench',os+'ab016ee08773b95d95f9b612')],
 [('Longitudinal pod',long),('Lateral pod',side)]]
assert all(re.fullmatch('https://dusd.onshape.com/documents/[0-9a-f]{24}/w/[0-9a-f]{24}/e/[0-9a-f]{24}',u) for group in models for _,u in group)
def foot(i,j):
 for n,(label,url) in enumerate(models[i]+[('R4.19D robot',master)]):link(36+135*n,57,label,url)
 rect(36,47,540,1,teal);link(36,28,'Station '+str(i+1)+' online',base+'station-'+keys[i]+'.html');link(176,28,'Open first assembly',models[i][0][1]);link(340,28,'More build details',base+refs[i]);txt(532,28,str(j)+' / 3',10,True);c.showPage()
import pypdfium2 as pdf
rows=lambda i:[r.split('|') for r in kits[i].splitlines()]
for i,k in enumerate(keys):
 with open(D/(k+'-parts.csv'),'w',newline='',encoding='utf-8-sig') as f:
  w=csv.writer(f);w.writerow(['Qty','Pick for '+names[i],'Actual part or substitution','Checked']);w.writerows([a,b,'',''] for a,b in rows(i))
 with open(D/(k+'-test.csv'),'w',newline='',encoding='utf-8-sig') as f:
  w=csv.writer(f);w.writerow(['Date','Team','Builder','Checker','Trial',*test[i][3:7],'Observation','Next change']);w.writerows(['','','','',j,*['']*6] for j in range(1,11))
 c=Canvas(str(D/(k+'.pdf')),pagesize=(612,792));c.setTitle(names[i]+' | Osprey student station')
 head(i,1,names[i]);para(683,aim[i]);art(i)
 txt(36,476,'Pick list   /   check the full parts file before cutting',14,True,teal)
 for j,(a,b) in enumerate(rows(i)):
  y=447-21*j
  if j%2==0:rect(36,y-5,540,21,ice)
  c.setStrokeColor(HexColor(teal));c.rect(44,y,9,9,stroke=1,fill=0);txt(64,y,a,10,True);txt(121,y,b,10)
 txt(36,226,'Tools',12,True,teal);para(207,tools[i]);txt(36,166,'Before you start',12,True,orange);para(147,safe);para(87,'These sketches show relationships only. Use the linked CAD and real parts to confirm fit. Check any substitute with your team before cutting.',size=10)
 foot(i,1);head(i,2,names[i]);y=679
 for j,r in enumerate(steps[i].splitlines()):
  a,b=r.split('|');rect(36,y-8,26,22,teal);txt(41,y-2,str(j+1).zfill(2),11,True,'#FFFFFF');txt(73,y,a,12,True);y=para(y-16,b,498,73,10.4,13)-17
 assert y>44,(k,y)
 foot(i,2);head(i,3,'Test sheet   /   '+['Drive','Claw','Lift','Programming'][i])
 txt(36,681,'Builder __________________    Checker __________________    Date __________________',11)
 t=test[i];para(653,t[0]);y=para(605,t[1]);assert y>=551
 for j,label in enumerate(t[2].split('|')):
  x=37+180*(j%3);y=536-22*(j//3);c.setStrokeColor(HexColor(teal));c.rect(x,y,10,10,stroke=1,fill=0);txt(x+17,y,label,10,True)
 rect(36,468,540,26,navy)
 for x,lab in zip([43,84,204,304,411],['Try',*t[3:7]]):txt(x,477,lab,10,True,'#ffffff')
 for j in range(10):
  y=443-25*j
  if j%2==0:rect(36,y,540,25,ice)
  txt(44,y+8,str(j+1),10,True)
 for x in [36,77,196,295,402,576]:rect(x,218,.5,250,'#A6BBC2')
 for j in range(11):rect(36,218+25*j,540,.5,'#A6BBC2')
 para(198,t[-1],size=10);txt(36,157,'Decision     [  ] Repeat      [  ] Revise      [  ] Ready for team review',11,True,teal)
 txt(36,132,'What changed? __________________________________________________________________',10)
 para(100,'What did you observe? _____________________________________________________________',size=10)
 foot(i,3);c.save()
 doc=pdf.PdfDocument(str(D/(k+'.pdf')));doc[0].render(scale=3,crop=(36,495,36,137)).to_pil().save(D/(k+'.png'));doc.close()

alts=['From H1, place wheels at 7 and 29, free idlers at 11 and 25, compound pairs at 15 and 21 and the selector at 18.','Facing the incoming game piece, the two roller pairs feed toward the meshed gears through uncrossed chains.','Side view of two parallel screws through a lug and bridge, plus the pivot bracket, two washers, swinging arm and locknut.','From the wheel at H1, the mount is H3, pivot H6 and moving post H7. Band runs to the fixed post above.']
notes=['Follow the A reference for Osprey. The linked high and low studies are fit references. Compare against the R4.19D master before cutting.','Start with a single Cup or Pin. Add a nested Pin in a Cup only after release works every time. Count all four plastic parts in the robot inventory.','Prototype only. The nominal pin gap is just 0.003 in. The CAD chain loops stay rigid as the stages move. The physical chain must travel. Do not copy this eight times until one sample works.','Use the Long pod quantities. The tracking wheel measures travel, while the IMU measures heading. Keep one known gear for these tests.']
def A(url,label):return '<a href="'+url+'">'+esc(label)+'</a>'
def page(file,title,num,description,body):
 code='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'''+title+''' | Robot CAD</title><link rel="stylesheet" href="stations/stations.css"><header><div><nav><a href="index.html">Robot CAD</a><a href="stations.html">Four workstations</a><a href="osprey-cad.html">CAD directory</a></nav><p class="tag">OSPREY &nbsp; / &nbsp; R4.19D &nbsp; / &nbsp; '''+num+'''</p><h1>'''+title+'</h1><p>'+description+'</p></div></header><main>'+body+'<footer><p>Use these as starting ideas. Make a choice, test it and explain your own changes. Credit sources. Only students write their engineering notebook.</p><nav>'+A(policy,'Student ownership')+A(safety,'VEX safety')+A(guide,'Game manual')+A(master,'R4.19D robot')+'</nav></footer></main></html>'
 (D.parent/file).write_text(code,encoding='utf8')
(D/'stations.css').write_text('''*{box-sizing:border-box}body{margin:0;color:#112f43;background:#f7f8f4;font:17px/1.56 system-ui}main,header>div{max-width:980px;padding:30px 5%;margin:auto}header{color:white;background:#112f43}a{color:#00685f;font-weight:700;text-underline-offset:4px}nav{display:flex;flex-wrap:wrap;gap:10px 24px}header a,.tag{color:#88e6d2}.tag,small{font-weight:800;letter-spacing:.12em;font-size:13px}.tag{margin:44px 0 10px}h1{font-size:clamp(33px,5vw,56px);line-height:1.08;letter-spacing:-.04em;margin:0}h2{margin:36px 0 10px;line-height:1.2}header p{max-width:700px}img{width:100%;height:auto;display:block;margin:18px 0}aside{padding:16px 20px;border-left:5px solid #bf5226;background:#fff2e7;margin:22px 0}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(330px,100%),1fr));gap:22px;margin:26px 0}article{padding:20px;background:white;border:1px solid #c5d8d5;border-radius:10px}article h2{margin:8px 0;font-size:22px}article p{font-size:16px}small,li::marker{color:#00685f}label{display:block;padding:9px;border-bottom:1px solid #cedbdc}input{accent-color:#00685f;width:18px;height:18px;vertical-align:middle;margin-right:12px}li{padding:9px 0 9px 6px}li::marker{font-weight:bold}li p{margin:5px 0}footer{margin-top:40px;padding:20px 0;border-top:2px solid #a1c8c0;font-size:15px}@media print{nav,footer{display:none}header,header a,.tag{color:black}li,article{break-inside:avoid}}''')
station_tabs=[os+x for x in ['b9c86edc506cc33283e12f98','ad2edb46899b43b35dec2d17','d8e379ce1f969ae94fe51a9c','f21e19ecae92c92fda7bdb64']]
ws=['WS01 - V31 drivetrain','WS02 - Ratchet claw and guides','WS03 - Cascade and scoring stop','WS04 - EZ-Template and odometry']
wsnotes=['Open either gear ratio. Both models contain 170 top-level instances.','The claw and tapered guides are in separate documents. Each has a WS02 folder. The chain video is a demonstration.','The lift and stop have five top-level instances. The seven-instance bench fixture is a work in progress.','The longitudinal pod contains 43 top-level instances. The lateral pod contains 62.']
def cadnav(i):return ''.join(A(u,l) for l,u in models[i])+A(station_tabs[i],'Station PDF in Onshape')
cards=''
for i,k in enumerate(keys):
 s='stations/'+k;t=test[i];url='station-'+k+'.html';b='<nav>'+A(s+'.pdf','Print guide and test sheet')+A('#build','Build')+A('#test','Test')+'</nav><aside>'+notes[i]+'</aside>'
 b+='<h2>Onshape folder &middot; '+ws[i]+'</h2><p>'+wsnotes[i]+'</p><nav>'+cadnav(i)+A(master,'R4.19D robot')+'</nav><p>Use the first model for your bench check. Compare the earlier studies with R4.19D before cutting. The numbered station tab contains the printable guide. Make changes in your team workspace.</p>'
 b+='<a href="'+s+'.png"><img alt="'+alts[i]+'" src="'+s+'.png"></a><nav>'+A(refs[i],details[i])+A(s+'-parts.csv','Pick list CSV')+(A(lists[i],'Detailed inventory')if i!=2 else A('upper-shaft.html','Upper shaft reference'))+'</nav>'
 if i==3:b+='<p>'+A(ez,'EZ-Template starter')+' · '+A(ez+'docs/general_autonomous','Drive commands and rpm settings')+' · '+A('https://spartandesignrobotics.org/spartandrive-odometry','One-pod explanation')+'</p>'
 b+='<h2>Pick your parts</h2><p>'+tools[i]+' Checkmarks reset when you reload. Save your results on the worksheet.</p>'+''.join('<label><input type="checkbox">'+esc(a)+' × '+esc(z)+'</label>'for a,z in rows(i))
 b+='<h2 id="build">Build and check</h2><aside>'+safe+'</aside><ol>'+''.join('<li><strong>'+esc(a)+'</strong><p>'+esc(z)+'</p></li>' for a,z in (r.split('|')for r in steps[i].splitlines()))+'</ol>'
 b+='<h2 id="test">Run the test</h2><p>'+t[0]+'</p><p>'+t[1]+'</p><p><b>'+t[-1]+'</b></p><nav>'+A(s+'-test.csv','Ten-trial CSV')+A(s+'.pdf#page=3','Print worksheet')+A('stations.html','Back to stations')+'</nav>'
 page(url,names[i],'STATION 0'+str(i+1),aim[i],b)
 cards+='<article><small>'+ws[i]+'</small><h2>'+A(url,names[i])+'</h2><img src="'+s+'.png" alt="'+alts[i]+'"><p>'+aim[i]+'</p><nav>'+A(s+'.pdf','PDF')+cadnav(i)+A(s+'-test.csv','Test sheet')+'</nav></article>'
page('stations.html','Four student workstations','BUILD LAB','Open the named model links for native CAD. In Onshape, search the tab manager for WS01, WS02, WS03 or WS04 in the linked document. Switch builder and checker after step five. Bring a measurement and one decision to the team review.','<nav>'+A('meet-osprey.html','Watch Meet Osprey')+A('stations/Osprey-stations.pdf','Print the 12-page pack')+A('stations/Osprey-start.pdf','One-page CAD map')+A(master,'Full robot')+'</nav><aside>'+safe+'</aside><section>'+cards+'</section><h2>Put the robot together in stages</h2><p>Stations 1 and 4 share one drive. Station 4 can prepare the port map and the tracking pod while station 1 checks the gears. Station 2 measures the load for station 3. Keep the lift off the chassis until the attachment and stop pass review.</p><p>Use the test targets as practice goals. This robot is still a prototype. Check actual parts, motor power, plastic inventory, cable routing and the starting cube before competition.</p>')
w=PdfWriter()
for k in keys:w.append(str(D/(k+'.pdf')))
w.write(str(D/'Osprey-stations.pdf'))
c=Canvas(str(D/'Osprey-start.pdf'),pagesize=(612,792));c.setTitle('Osprey | Student CAD map')
rect(0,675,612,117,navy);txt(36,753,'SPARTAN DESIGN    /    OVERRIDE    /    R4.19D',12,True,'#80E2CE');txt(36,702,'Osprey   /   Start at your station',27,True,'#FFFFFF')
link(36,646,'Open the R4.19D master',master);link(231,646,'Student build hub',base+'stations.html');link(414,646,'Print all four guides',base+'stations/Osprey-stations.pdf')
para(613,'Open a model link below. Find its WS01, WS02, WS03 or WS04 folder in the Onshape tab manager. The claw and guides have separate WS02 folders. Check fit against the master.')
for i,k in enumerate(keys):
 y=526-108*i;rect(36,y-53,540,94,ice)
 txt(49,y+16,'WS0'+str(i+1)+'   /   '+names[i],15,True,navy);para(y-4,aim[i],500,49,10)
 for n,(label,url) in enumerate(models[i]+[('Guide and tests',base+'station-'+k+'.html')]):link(49+n*130,y-36,label,url)
txt(36,116,'Team review',14,True,teal);para(94,'Show what you tested and name one change you would make. The lift and stop need physical checks before production. Leave shared masters intact. Use your team workspace for design changes.')
txt(36,36,base+'stations.html',10,True);c.showPage();c.save()

directory=D.parent/'osprey-cad.html'
source=directory.read_text(encoding='utf8')
begin=source.index('<h2>Student tabs in Onshape</h2>') if '<h2>Student tabs in Onshape</h2>' in source else source.index('<h2>Native workstation assemblies</h2>')
end=source.index('<h2>Earlier subsystem references</h2>')
directory.write_text(source[:begin]+'<h2>Native workstation assemblies</h2><p>Open the model first. Use Alt+T in Onshape to search for the folder in that document. The R4.19D master stays in Start Here.</p>'+''.join('<h3>'+ws[i]+'</h3><nav>'+cadnav(i)+'</nav><p>'+wsnotes[i]+'</p>' for i in range(4))+source[end:],encoding='utf8')
