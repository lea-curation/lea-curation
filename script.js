{
/* ---- SETTINGS: paste affiliate details here once the accounts are approved ---- */
const AMAZON_TAGS={de:'',uk:'',fr:'',it:'',es:''};   // one tracking ID per country
const ETSY_PREFIX='';                                 // affiliate deep link, ending where the encoded Etsy address goes
const GYG_PARTNER='';                                 // GetYourGuide partner ID
// Parts that are not ready yet. Change true to false to hide one from visitors:
const SHOW={letterService:true,   // "For yourself": the letter you write by hand
  reminderEmail:true};            // the example reminder email beside the dates
// The personal letter service. Empty values show as "to be decided" on the page:
const SERVICE={price:{post:'',digital:''},   // full price with tax and postage, such as '€20'
  donate:10,                                 // percent of the letter's price given to charity
  charity:'',                                // the charity's full name
  weekly:5};                                 // letters written per week
// Sending is deliberately not connected. It needs secure storage, a privacy notice and consent first.
/* ------------------------------------------------------------------------------ */
const SHOPS={de:['Germany','amazon.de'],uk:['United Kingdom','amazon.co.uk'],fr:['France','amazon.fr'],it:['Italy','amazon.it'],es:['Spain','amazon.es']};
const WHO={friend:'friend',partner:'love',parent:'mum and dad',colleague:'colleague'},PICK={friend:'a friend',partner:'a partner',parent:'a parent',colleague:'a colleague'};
const OCC={birthday:'Happy birthday',thank_you:'Thank you',housewarming:'Welcome home',wedding:'Congratulations',baby:'What lovely news',loss:'I am thinking of you',holiday:'Happy holidays'};
const FOR={birthday:'a birthday',thank_you:'a thank you',housewarming:'a housewarming',wedding:'a wedding',baby:'a new baby',loss:'a hard time',holiday:'the holidays'};
const MOOD={any:'like them',cozy:'cozy',practical:'practical',creative:'creative',calm:'calm'},MAX=[30,50,75,100,150,9999];
// name | euros | who | occasions | mood | shops (a Amazon, e Etsy, g GetYourGuide) | search words | note | drawing
const GIFTS=`Linen-bound dot grid notebook|24|anyone|any|creative|ae|linen dot grid notebook|Lies flat, takes ink well and looks better with use.|0
Fountain pen starter set|45|friend parent|birthday baby|creative|a|fountain pen starter set|Makes a shopping list feel like a letter.|1
Handmade writing paper and envelopes|34|friend colleague|thank_you wedding loss|calm|ae|handmade cotton writing paper envelopes set|Heavy, soft at the edges, and kind to ink.|32
Leather writing folio|95|partner colleague|birthday holiday|practical|ae|leather writing folio a5|Keeps paper, pen and half-finished letters in one place.|33
Gold nib fountain pen|170|partner parent|birthday wedding|practical|a|fountain pen 14k gold nib|A pen that learns the hand it belongs to.|34
Wax seal kit|32|friend|birthday wedding|creative|ae|wax seal kit|For the friend who still sends real post.|2
Brass letter opener|28|colleague|thank_you|practical|ae|brass letter opener|Turns opening the post into a small ceremony.|36
Personalised stamp|40|partner|birthday housewarming|creative|e|personalised address stamp|Their name and new address, ready for the back of an envelope.|7
Undated weekly planner|28|colleague|holiday birthday|practical|ae|undated weekly planner|Starts whenever they do, so no wasted January.|4
Desk organiser in oak|55|colleague|any|practical|ae|oak desk organiser|A calmer desk, in real wood.|6
Watercolour travel set|38|friend|birthday|creative|a|watercolour travel set|Small enough for a coat pocket and a park bench.|5
Guided journal for reflection|21|friend|any|calm|ae|guided journal reflection|A gentle question a day, with no blank-page fear.|19
Hand-poured soy candle|26|anyone|housewarming thank_you loss|cozy|ae|hand poured soy candle|A new place smells like home by the second evening.|8
Glass bud vase|38|friend colleague|housewarming loss wedding|calm|ae|handblown glass bud vase|One flower is enough. Bring the first one.|37
Ceramic pot with succulent|30|colleague|housewarming loss|calm|ae|ceramic plant pot succulent|Forgives a missed week of watering.|9
Merino throw blanket|95|parent partner|holiday loss baby|cozy|ae|merino throw blanket|The one everybody will quietly borrow.|10
Silk scarf|120|partner parent|birthday holiday thank_you|calm|ae|silk twill scarf|Worn on ordinary days, which is the point.|35
Silk sleep mask|29|partner friend|birthday baby|calm|ae|silk sleep mask|Soft, dark and very hard to give back.|20
Bath salts set|24|parent friend|thank_you baby|calm|ae|bath salts gift set|Permission to lock the bathroom door.|21
Korean tea sampler|22|parent colleague|thank_you loss|calm|ae|korean tea sampler|Several quiet afternoons in one small box.|14
Pour-over coffee kit|48|partner|birthday housewarming|practical|a|pour over coffee kit|Four slow minutes that improve the whole morning.|11
Framed city map print|60|friend|housewarming wedding|creative|e|framed city map print|Pick the city they left, or the one they just chose.|12
Illustrated cookbook|35|parent|housewarming|cozy|a|illustrated cookbook|Made to be read on the sofa, then splashed with sauce.|28
Design history book|50|friend|birthday|creative|a|design history coffee table book|Big, bright and never put away on a shelf.|30
Pottery workshop for two|110|partner friend|birthday wedding|creative|g|pottery workshop|Two wobbly bowls and a very good afternoon.|23`
.split('\n').map((l,id)=>{const [t,eur,who,occ,mood,s,q,w,d]=l.split('|');return{id,t,eur:+eur,who:who.split(' '),occ:occ.split(' '),mood,s,q,w,d:+d}});
// each set is a gift, a pen and paper, by name
const SETS=[['For a friend who keeps letters','Wax for the envelope, and everything that goes inside it.','Wax seal kit','Fountain pen starter set','Handmade writing paper and envelopes'],
['For a first home','A light for the evening and a book for the plans.','Hand-poured soy candle','Fountain pen starter set','Linen-bound dot grid notebook'],
['For someone who needs quiet','Something warm to drink while the day is written down.','Korean tea sampler','Fountain pen starter set','Guided journal for reflection'],
['For the love of your life','Silk for the everyday, and a pen that will outlast the ink.','Silk scarf','Gold nib fountain pen','Handmade writing paper and envelopes']];
const GUIDES={wedding:{t:'For a wedding',l:'Write for the evening after, not for the party.',o:'Weddings are loud. Your card will be read days later, at a kitchen table, when the flowers are fading. Write for that evening.',b:'Use both names, and write them the way you say them out loud.',s:'One thing you have seen between them. Saving the last piece of cake for each other tells more than any line about soulmates.',x:'Advice, jokes about former partners, and anything about children.',who:'friend',n:'I once watched you two share an umbrella that was too small for one. That is how I knew.\nBe good to each other, also on the dull days.\nWith love,',g:'Framed city map print'},
loss:{t:'For a loss',l:'There is no right sentence. Send it anyway.',o:'There is no right sentence, and they know it. Silence often hurts more than an awkward line. If weeks have passed, write now. Late is fine.',b:'Say it plainly, and use the name of the person who died. Many people avoid the name, and it can be good to see it written down.',s:'A memory, however small. If you never met them, say what you know of them through your friend.',x:'“At least”, “everything happens for a reason” and “let me know if you need anything”. Offer one real thing instead, with a day.',who:'friend',n:'I am so sorry about your father. I keep thinking of how he waved until the car was out of sight.\nI will leave dinner at your door on Thursday. No need to answer this.\nWith love,',g:'Handmade writing paper and envelopes'},
baby:{t:'For a new baby',l:'Everyone writes to the baby. Write to the parent.',o:'Everyone will write to the baby. Write to the person who has not slept.',b:'With the parent, by name. The baby comes second, just this once.',s:'What you see them doing well. New parents hear a lot of advice and not much praise.',x:'Sleep jokes, questions about weight, and the story of a harder birth.',who:'friend',n:'She is here, and you did that. I am in awe of you.\nI will come by with soup, hold her while you shower, and leave early.\nWith love,',g:'Bath salts set'},
thank_you:{t:'For a thank you',l:'Begin with the thing, not with the thanks.',o:'A thank you note is not paperwork. It tells someone that what they did arrived.',b:'With the thing itself. The scarf, the lift to the airport, the hour on the phone.',s:'What changed because of it. This is the part they could not know without you.',x:'Apologies for writing late, and promises to pay it back.',who:'friend',n:'I wore the scarf on the train today and thought of you at every stop.\nYou noticed that I was cold in October, and you remembered in December.\nYours,',g:'Brass letter opener'}};

/* Drawings: every shape becomes a pen outline on white, shadows become hatching, and one part is inked green. */
const G1='#262624',T='T',K='K',W='W',P='W',Y='W',B='W',S='W',G='W',O='W',D='W',H='H';
const paint=f=>f==='H'?'fill="url(#hs)" opacity=".5"':f==='T'?`fill="url(#hg)" stroke="#013220" stroke-width="1.2"`:f==='K'?`fill="${G1}"`:`fill="#fdfcf9" stroke="${G1}" stroke-width="1.2" stroke-linejoin="round"`;
const r=(x,y,w,h,f,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" ${paint(f)}/>`,c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" ${paint(f)}/>`,e=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${paint(f)}/>`,p=(d,f)=>`<path d="${d}" ${paint(f)}/>`,
l=(d,s,w)=>{const k=s==='T'?'#013220':G1,a=`fill="none" stroke-linecap="round" stroke-linejoin="round"`;return w>6?`<path d="${d}" ${a} stroke="${k}" stroke-width="${w}"/>`+(s==='T'||s==='K'?'':`<path d="${d}" ${a} stroke="#fdfcf9" stroke-width="${w-2.4}"/>`):`<path d="${d}" ${a} stroke="${k}" stroke-width="${Math.min(w,1.5)}"/>`},g=(a,x,y,...s)=>`<g transform="rotate(${a} ${x} ${y})">${s.join('')}</g>`;
const wine=(x,f,k)=>p(`M${x+13} 28h14v38q13 8 13 26v80h-40v-80q0-18 13-26z`,f)+r(x+13,24,14,22,k,2)+r(x,104,40,38,W)+p(`M${x+28} 72q12 8 12 22v78h-12z`,H);
const sauce=(x,f,y=60)=>r(x+12,y-18,16,22,K,3)+p(`M${x+11} ${y}h18v18q11 5 11 20v74H${x}v-74q0-15 11-20z`,f)+r(x,y+52,40,34,W)+p(`M${x+20} ${y+58}q-9 12 0 20 9-8 0-20z`,T)+r(x+30,y+40,10,72,H);
const oil=(x,y,h,f)=>r(x+11,y-14,14,18,O,2)+p(`M${x+9} ${y}h18v14q9 6 9 18v${h}h-36v-${h}q0-12 9-18z`,f)+r(x,y+44,36,34,W)+r(x+27,y+32,9,h,H)+e(x+18,y+61,7,9,G);
const bag=(x,y,f)=>p(`M${x} ${y}h54l5 ${172-y}h-64z`,f)+r(x,y-10,54,14,K,2)+c(x+27,y+52,16,W)+e(x+27,y+52,7,10,D)+l(`M${x+27} ${y+45}q-5 7 0 14`,W,2)+p(`M${x+42} ${y+4}h12l5 ${168-y}h-13z`,H);
const vase=p('M76 36h48l-6 24q34 16 34 50 0 32-26 44H74q-26-12-26-44 0-34 34-50z',W);
const ART=[
()=>g(-7,100,100,r(54,34,98,134,B,5),r(54,34,16,134,H),r(148,40,5,122,W),r(128,34,7,134,Y),r(84,66,34,24,W,2),l('M90 78h22',K,2)),
()=>r(18,112,62,60,B,8)+r(30,98,38,18,K,3)+r(28,132,42,24,W,2)+r(66,112,14,60,H,4)+g(38,128,100,r(116,14,26,96,T,12),r(116,84,26,9,Y),p('M118 110h22l-3 30-8 24-8-24z',W),l('M129 134v24',K,2.5),r(134,14,8,94,H,6),r(110,28,6,46,Y,3)),
()=>r(22,82,118,86,W,3)+p('M22 84l59 46 59-46',H)+c(81,122,21,T)+c(81,122,14,'W')+l('M75 116v13h11',W,3)+g(16,162,90,p('M150 34q14-14 28 0 4 18-4 30l3 44h-26l3-44q-8-12-4-30z',O),r(146,106,36,16,Y,3),r(165,62,7,44,H,3)),
()=>g(9,100,110,r(52,52,104,120,P,3))+g(-5,100,110,r(48,46,104,120,W,3),p('M100 122q-30-20-22-38 11-14 22 2 11-16 22-2 8 18-22 38z',T),l('M78 140h44',K,3)),
()=>r(38,34,124,138,W,5)+r(38,34,124,30,Y,5)+[54,77,100,123,146].map(x=>l(`M${x} 26v16`,K,5)).join('')+[0,1,2,3,4,5].map(i=>l(`M52 ${82+i*15}h${[78,60,88,50,82,40][i]}`,i==2?T:K,i==2?6:3)).join('')+c(148,157,6,T),
()=>r(24,122,152,48,K,6)+r(32,130,136,32,W,3)+[T,Y,G,B,S,P].map((f,i)=>r(36+i*22,134,18,24,f,3)).join('')+p('M24 118l10-62h132l10 62z','W')+c(70,86,15,B)+c(103,92,12,Y)+c(133,82,14,T)+g(58,150,60,r(146,8,8,76,O,4),r(145,80,10,12,Y),p('M145 92h10q2 14-5 24-7-10-5-24z',K)),
()=>g(-9,70,70,r(62,26,11,92,Y),p('M62 26h11l-5.500-15z',W))+g(6,100,70,r(94,20,11,92,T),p('M94 20h11l-5.500-15z',W))+r(120,44,12,72,P)+r(117,36,18,12,W,3)+r(28,88,144,84,O,5)+r(28,88,144,12,D,4)+r(38,124,58,38,D,3)+r(104,124,58,38,D,3)+c(67,143,4,W)+c(133,143,4,W)+r(152,100,20,72,H),
()=>c(100,46,27,T)+p('M88 68h24l8 40H80z',T)+p('M110 24q20 12 14 34-2 12-10 14l6 36h-12z',H)+r(48,106,104,28,O,4)+r(48,132,104,12,K,2)+r(124,106,28,28,H)+r(52,156,96,18,W,2)+l('M66 165h10M84 165h30M122 165h10',B,5),
()=>p('M100 26q-17 22 0 40 17-18 0-40z',Y)+l('M100 58v18',K,3)+e(100,82,48,10,W)+p('M52 82v78q0 12 12 12h72q12 0 12-12V82q-48 18-96 0z',W)+r(66,110,68,38,B,2)+l('M78 124h44M86 136h28',W,3)+p('M130 91q12-2 18-9v78q0 12-12 12h-10z',H),
()=>[[-62,G],[62,G],[-32,'W'],[32,'W'],[0,'W']].map(([a,f])=>g(a,100,108,p('M100 110q-22-34 0-74 22 40 0 74z',f))).join('')+p('M54 104h92l-10 68H64z',W)+r(48,98,104,16,W,3)+p('M126 114h18l-8 58h-16z',H)+l('M62 134q9-10 18 0t18 0 18 0 18 0',T,5),
()=>[[44,B],[80,W],[116,Y]].map(([y,f],i)=>r(30,y+12,140,42,f,18)+l(`M52 ${y+33}h88`,i==1?B:W,4)).join('')+p('M118 56h34v116l-6-8-6 10-6-10-6 10-6-10-4 8z',W)+l('M118 78h34M118 92h34M118 136h34',B,5),
()=>p('M58 30h84l-24 48h-36z',W)+p('M50 24h100v12H50z',W)+l('M80 40l10 32M100 40v32M120 40l-10 32',S,3)+r(66,76,68,10,T,3)+p('M72 86h56l18 72q2 14-12 14H66q-14 0-12-14z',S)+p('M61 130h78l7 28q2 14-12 14H66q-14 0-12-14z',D)+l('M142 104q30 0 22 28-6 14-20 14',W,7)+c(100,102,3,D),
()=>r(38,24,124,148,K,2)+r(48,34,104,128,W)+p('M48 34h40l-14 30-26 8zM110 34h42v34l-34 6zM48 92l36-8 10 32-46 14zM102 92l50-10v40l-42 8zM48 142l50-14 6 34H48zM114 140l38-6v28h-32z',Y)+l('M48 128q34-34 52-22t52-44',B,9)+c(102,106,8,T),
()=>bag(20,68,T)+bag(126,68,Y)+bag(73,48,W),
()=>p('M44 92h84q8 74-20 80H64q-28-6-20-80z','W')+l('M46 104q-28-2-26 20 4 22 30 22','W',9)+p('M122 118l38-34 10 6-38 58z','W')+e(86,92,42,9,'W')+c(86,78,8,'W')+p('M106 100h22q8 66-20 72h-10q14-24 8-72z',H)+p('M138 142h44q0 30-14 30h-16q-14 0-14-30z',W)+e(160,142,22,5,O)+l('M72 122q14-14 28 0-14 14-28 0z',W,3),
()=>oil(34,68,72,G)+oil(82,44,96,'W')+oil(130,68,72,G),
()=>g(-6,100,100,r(36,44,128,122,B,4),r(44,52,112,106,W,2),[0,1,2].map(y=>[0,1,2].map(x=>r(50+x*35,58+y*33,30,28,['W','W',P,'W','W','W',T,'W','W'][y*3+x],4)+l(`M${56+x*35} ${70+y*33}l18-6`,'K',3)).join('')).join('')),
()=>sauce(28,T)+sauce(80,'W')+sauce(132,G),
()=>wine(50,'W',T)+wine(110,G,B)+c(70,122,10,T)+p('M120 134l10-20 10 20z',B),
()=>p('M100 60Q70 44 22 54v104q48-10 78 6 30-16 78-6V54q-48-10-78 6z',W)+p('M100 60v104q30-16 78-6V54q-48-10-78 6z',P)+l('M36 76q26-4 48 4M36 94q26-4 48 4M36 112q20-3 34 1',K,3)+c(140,102,19,Y)+g(32,150,130,r(144,64,10,82,T,4),p('M144 146h10l-5 16z',K)),
()=>l('M20 84q80-46 160 0',B,9)+p('M28 82q72-30 144 0 14 60-32 62-28 0-40-30-12 30-40 30-46-2-32-62z',P)+p('M150 75q14 3 22 7 14 60-32 62-10 0-18-4 34-12 28-65z',H)+l('M52 106q14 14 28 0M120 106q14 14 28 0',K,4)+l('M58 114l-4 8M74 114l4 8M126 114l-4 8M142 114l4 8',K,3),
()=>r(56,40,88,24,O,4)+p('M52 64h96v96q0 12-12 12H64q-12 0-12-12z',W)+p('M52 104q24-12 48 0t48 0v56q0 12-12 12H64q-12 0-12-12z',P)+r(74,116,52,34,W,2)+l('M86 128h28M92 139h16',T,3)+r(130,64,18,108,H)+g(24,156,60,r(152,28,9,66,O,4),e(156,100,13,17,D)),
()=>r(56,86,122,84,O,8)+c(58,128,43,D)+l('M58 128m-34 0a34 34 0 1 1 34 34 27 27 0 1 1 20-46 18 18 0 1 1-26 22',O,6)+r(92,86,13,84,T)+r(140,86,13,84,T)+[[118,104],[168,112],[124,146],[166,152],[116,126]].map(a=>c(...a,3,D)).join('')+r(100,150,78,20,H,8),
()=>vase+p('M122 62q30 16 30 48 0 32-26 44h-16q42-32 12-92z',H)+l('M52 96q48 14 96 0M50 116q50 14 100 0',B,6)+e(100,158,74,11,K)+r(86,162,28,14,K)+e(100,36,24,6,O),
()=>g(24,120,70,l('M118 82q-34-34-10-66 10-10 20 0 24 32-10 66M118 82V10M118 82q-20-34 0-72 20 38 0 72',K,4),r(112,80,12,34,O,5))+p('M28 104h144q0 66-52 68H80q-52-2-52-68z',B)+p('M140 104h32q0 66-52 68h-14q34-20 34-68z',H)+r(22,96,156,14,W,7),
()=>p('M24 78l76-46 76 46z',W)+r(30,78,140,12,T)+[42,72,116,146].map(x=>r(x,92,14,62,W)+r(x+9,92,5,62,H)).join('')+r(88,108,24,46,T)+r(24,154,152,10,W)+r(16,164,168,10,W)+c(100,60,8,Y),
()=>[[13,B],[-9,T]].map(([a,f])=>g(a,100,104,p('M22 64h156v24a14 14 0 0 0 0 28v24H22v-24a14 14 0 0 0 0-28z',f),l('M142 72v62',W,3).replace('/>',' stroke-dasharray="1 9"/>'),p('M82 72l9 20 22 2-17 14 6 22-20-12-20 12 6-22-17-14 22-2z',W))).join(''),
()=>l('M66 92V64q0-34 34-34t34 34v28',K,13)+r(46,88,108,84,T,10)+r(132,88,22,84,H,8)+c(100,122,12,K)+p('M95 126h10l5 28H90z',K)+g(-24,160,150,l('M150 150h40M178 150v12M188 150v9',W,7),`<circle cx="138" cy="150" r="12" fill="none" stroke="#262624" stroke-width="1.5"/>`),
()=>g(5,100,100,r(46,26,110,144,W,4),r(46,26,15,144,B),c(110,96,31,Y),`<circle cx="110" cy="96" r="23" fill="#fdfcf9" stroke="#262624" stroke-width="1.2"/>`,[0,60,120,180,240,300].map(a=>g(a,110,96,p('M110 93l-8-15q8-7 16 0z',Y))).join(''),p('M120 62q12-24 30-18-4 20-30 18z',G),l('M82 144h56M92 156h36',K,4)),
()=>r(34,142,130,28,T,3)+r(34,142,16,28,H)+r(46,114,122,28,W,3)+r(46,114,16,28,Y)+r(38,86,116,28,B,3)+l('M70 156h50M78 128h56M66 100h44',K,3)+g(-10,100,70,r(60,50,86,28,P,3),r(60,50,14,28,T))+e(150,40,14,9,W),
()=>r(30,30,140,140,W,3)+r(30,30,14,140,H)+r(44,30,63,70,T)+c(138,65,28,B)+p('M44 170v-70h63z',Y)+p('M107 100h63v70q-63 0-63-70z',K)+c(76,65,16,W),
()=>g(-5,100,100,r(44,30,112,142,W,3),r(44,30,112,26,T,3),l('M62 43h50',W,5),[0,1,2,3,4].map(y=>[0,1,2,3,4].map(x=>r(55+x*18,68+y*18,16,16,'11010 01111 11011 10110 01011'.split(' ')[y][x]=='1'?S:K)).join('')).join('')),
()=>g(6,100,90,r(62,26,92,118,W,2))+r(46,30,92,118,W,2)+[0,1,2,3].map(i=>l(`M60 ${52+i*14}h${[60,64,52,30][i]}`,T,2)).join('')+r(28,112,128,60,W,2)+l('M28 113l64 38 64-38',K,2)+c(92,148,8,T),
()=>r(38,32,124,140,W,6)+r(38,32,20,140,H)+l('M66 42h86v120H66z',K,1)+r(120,88,54,22,T,10)+c(132,99,3.5,W),
()=>r(18,140,164,32,W,4)+l('M18 152h164',K,1)+g(58,100,84,r(89,-22,22,92,T,10),r(88,56,24,7,W),r(91,63,18,24,W,3),p('M91 88h18l-2 26-7 26-7-26z',W),l('M100 112v26',K,1.5),c(100,110,2.4,K)),
()=>p('M66 34q34 22 68 0 12 26 2 48-10 14-36 14T64 82Q54 60 66 34z',W)+p('M84 94l-26 78 34-6 14-70z',W)+p('M104 96l12 76 32-10-28-72z',T)+l('M72 48q28 18 56 0M68 66q32 18 64 0M78 118l24 4M70 142l26 4',K,1.5)+e(100,95,16,9,W),
()=>r(26,82,124,84,W,2)+l('M26 83l62 46 62-46',K,2)+g(48,120,80,p('M114 -2q6-12 12 0l3 92h-18z',W),l('M120 6v78',K,1),r(111,90,18,8,W,2),r(112,98,16,48,T,7)),
()=>l('M101 104Q94 70 104 44',T,3)+p('M98 82q-26-2-32-22 26-2 32 22z',T)+[0,72,144,216,288].map(a=>g(a,104,40,p('M104 38q-13-12 0-26 13 14 0 26z',W))).join('')+c(104,40,5,K)+p('M89 100h24l-3 22q28 8 28 30 0 20-37 20t-37-20q0-22 28-30z',W)+p('M66 146q35 10 70 0 2 24-35 24t-35-24z',H)
].map(f=>`<svg viewBox="0 0 200 186" aria-hidden="true"><g><path d="M14 173h172" stroke="#262624" stroke-width="1.2" stroke-linecap="round"/>${f()}</g></svg>`);

const $=i=>document.getElementById(i),KEY='leaspacio-letter-2';
const opts=(id,o)=>$(id).innerHTML=o.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
opts('who',Object.entries(WHO));opts('occ',Object.entries(OCC));opts('mood',Object.entries(MOOD));opts('max',MAX.map(m=>[m,m>999?'any amount':'€'+m]));opts('shop',Object.entries(SHOPS).map(([k,v])=>[k,v[0]]));
let st={who:'friend',occ:'birthday',max:50,mood:'creative',shop:'de',note:'',open:0,gift:-1,dates:[],all:false,hand:{w:0,s:[]}};
const LINES={birthday:['Another year of you, which is good news for the rest of us.','I started this card three times. The short version is that I am glad you were born.','Happy birthday. Today you choose the cake and I agree with it.'],
thank_you:['You did a kind thing and probably forgot it by lunch. I did not.','Thank you. It made a hard week noticeably lighter.','I wanted to say this on paper, so it stays said.'],
housewarming:['New walls, same you. I like this place already.','May the kettle be the first thing you unpack.','Here is something small for a shelf that is still empty.'],
holiday:['The year went quickly. You were one of the good parts.','No resolutions here, only a proper thank you for this year.','I hope the days are slow and the table is full.']};

const SIGN={friend:'Yours,',partner:'With all my love,',parent:'With love,',colleague:'Warmly,'};
const CLOSE={friend:'See you soon, and bring your stories.',partner:'I love you, also on ordinary days.',parent:'Thank you, also for the things I noticed late.',colleague:'It is good to work next to you.'};
Object.assign(LINES,{wedding:['I have never seen you laugh the way you laugh together.','You two make the ordinary look easy.','I am so happy that you found each other, and that I get to watch.'],
baby:['The world got a little bigger this week.','You did it. I am in awe of you.','I cannot wait to meet the smallest person I know.'],
loss:['I am so sorry. There is no good sentence for this, so I am sending a plain one.','I keep thinking of you, and of the stories you told me.','I do not know what to say, so I am here instead.']});
const END={wedding:'Be good to each other, also on the dull days.',baby:'I will come by with soup, and leave early.',loss:'No need to answer this.'};
const opening=()=>`${LINES[st.occ][st.open%3]} ${END[st.occ]||CLOSE[st.who]}\n${END[st.occ]?(st.who==='colleague'?'Warmly,':'With love,'):SIGN[st.who]}`;
const hit=(x,k)=>x[k].includes(st[k]);
const score=x=>(hit(x,'who')?3:x.who[0]==='anyone'?1:0)+(hit(x,'occ')?2.5:x.occ[0]==='any'?1:0)+(x.mood===st.mood?2:0)+(x.id<12?1:0); // stationery leads
const picks=()=>GIFTS.filter(x=>x.eur<=st.max&&(st.occ!=='loss'||hit(x,'occ'))).sort((a,b)=>score(b)-score(a)||a.eur-b.eur); // for a loss, only the quiet gifts
const why=x=>{const y=[];if(hit(x,'who'))y.push('for '+PICK[st.who]);if(hit(x,'occ'))y.push('for '+FOR[st.occ]);if(x.mood===st.mood)y.push('because it feels '+x.mood);return y.length?'Chosen '+y.join(' and ').replace(/ and (?=.* and )/,', ')+'.':'A wider idea.'};
const url={a:q=>`https://www.${SHOPS[st.shop][1]}/s?k=${encodeURIComponent(q)}${AMAZON_TAGS[st.shop]?'&tag='+AMAZON_TAGS[st.shop]:''}`,
 e:q=>{const u='https://www.etsy.com/search?q='+encodeURIComponent(q);return ETSY_PREFIX?ETSY_PREFIX+encodeURIComponent(u):u},
 g:q=>`https://www.getyourguide.com/s/?q=${encodeURIComponent(q)}${GYG_PARTNER?'&partner_id='+GYG_PARTNER:''}`};
const NAME={a:'Amazon',e:'Etsy',g:'GetYourGuide'};

const arrow='<i aria-hidden="true">\u21b3</i>';
function grow(){const m=$('msg');m.style.height='0';m.style.height=m.scrollHeight+'px'}
const again=(n,k)=>{n.classList.remove(k);void n.offsetWidth;n.classList.add(k)};
function gift(){const all=picks(),x=all.find(y=>y.id===st.gift)||all[0];st.gift=x.id;
  $('gift').innerHTML=`<div class="come">${ART[x.d]}<h2>${x.t}</h2><p>${x.w}</p><p class="soft">About €${x.eur}. ${why(x)}</p><div class="go">${[...x.s].map(s=>`<a target="_blank" rel="sponsored noopener" href="${url[s](x.q)}">${arrow}<u>Find it on ${NAME[s]}</u></a>`).join('')}${all.length>1?'<button type="button" id="next"><u>Show another gift</u></button>':''}</div></div>`;
  $('rows').innerHTML=all.filter(y=>y!==x).slice(0,6).map(y=>`<li><button type="button" data-g="${y.id}">${ART[y.d]}<span><b>${y.t}</b><span class="soft">${why(y)}</span></span><span>about €${y.eur}</span></button></li>`).join('')}
function draw(){for(const i of['who','occ','max','mood','shop'])$(i).value=st[i];if(!st.note)$('msg').value=opening();gift();grow()}
const aff=Object.values(AMAZON_TAGS).some(Boolean)||ETSY_PREFIX||GYG_PARTNER;
$('disc').textContent=aff?`Advertising: some shop links are affiliate links, so leaspacio earns a commission if you buy.${Object.values(AMAZON_TAGS).some(Boolean)?' As an Amazon Associate I earn from qualifying purchases.':''}`:'Preview version. Shop links are ordinary links and earn no commission yet.';
if(aff)$('want').before($('disc'));
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}};
for(const i of['who','occ','max','mood','shop'])$(i).addEventListener('change',ev=>{st[i]=i==='max'?+ev.target.value:ev.target.value;if(i!=='shop')st.gift=-1;else sets();draw();if((i==='who'||i==='occ')&&!st.note)again($('msg'),'wet');keep()});
$('msg').addEventListener('input',()=>{st.note=$('msg').value;grow();keep()});
$('again').onclick=()=>{st.open++;st.note='';$('msg').value=opening();grow();again($('msg'),'wet');keep()};
const words=()=>`Dear ${WHO[st.who]},\n${OCC[st.occ]}.${st.all?'':'\n'+$('msg').value}`;
$('copy').onclick=()=>navigator.clipboard.writeText(words()).then(()=>$('said').textContent='Copied',()=>$('said').textContent='Your browser blocked copying');
/* sets */
const by=n=>GIFTS.find(x=>x.t===n);
function sets(){$('setl').innerHTML=SETS.map(([t,w,...n])=>{const it=n.map(by);return`<div class="set"><h3>${t}</h3><p>${w} About €${it.reduce((a,x)=>a+x.eur,0)} together.</p><div class="trio">${it.map(x=>`<a target="_blank" rel="sponsored noopener" href="${url[x.s[0]](x.q)}">${ART[x.d]}<u>${x.t}</u><span>About €${x.eur}. Opens ${NAME[x.s[0]]}.</span></a>`).join('')}</div></div>`}).join('')}
/* guides */
$('guidel').innerHTML=Object.entries(GUIDES).map(([k,v])=>`<li><a href="#write-${k.replace('_','-')}"><span class="hand">${v.t}</span><span>${v.l}</span>${arrow}</a></li>`).join('');
function guide(k){const v=GUIDES[k],x=by(v.g);$('guide').innerHTML=`<div><a class="back" href="#guides">All letter guides</a><h1 class="hand">${v.t}</h1><p class="open">${v.o}</p><h3>How to begin</h3><p>${v.b}</p><h3>What to say</h3><p>${v.s}</p><h3>What to leave out</h3><p>${v.x}</p></div>
<div><div class="page"><p class="hand">Dear ${WHO[v.who]},\n${v.n}</p></div><div class="row"><button type="button" class="btn" data-use="${k}">Start from this letter</button></div><h3>Something to put beside it</h3><p>${x.t}. ${x.w} About €${x.eur}.</p><div class="go">${[...x.s].map(s=>`<a target="_blank" rel="sponsored noopener" href="${url[s](x.q)}">${arrow}<u>Find it on ${NAME[s]}</u></a>`).join('')}</div></div>`}
/* the pen. st.hand.s holds the strokes in page pixels, st.hand.w the width they were written at */
const own1=$('own'),oc=$('ownc'),ox=oc.getContext('2d'),pen=$('pen'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ow=0,oh=0,now=null,demo=[],shown=0,raf=0;
const rule=()=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--P'));
const place=(x,y)=>pen.style.transform=`translate(${x}px,${y}px) rotate(50deg) scale(${ow<520?.62:1})`;
/* one stroke, smoothed through the midpoints; the line swells a little on the way down, as in the lettering */
function piece(q,z,i,P,s){const a=z[Math.max(0,i-2)],b=z[i-1],c=z[i],m=i>1?[(a[0]+b[0])/2,(a[1]+b[1])/2]:b,n=[(b[0]+c[0])/2,(b[1]+c[1])/2],dy=(c[1]-b[1])/(Math.hypot(c[0]-b[0],c[1]-b[1])||1);
  s.f+=(P*(.038+.03*Math.max(0,dy))-s.f)*.25;q.lineWidth=s.f;q.beginPath();q.moveTo(...m);q.quadraticCurveTo(...b,...n);q.stroke();return n}
function stroke(q,z,P){q.lineCap=q.lineJoin='round';const s={f:P*.045};if(z.length===1){q.beginPath();q.arc(...z[0],P*.034,0,7);q.fill();return}
  let n;for(let i=1;i<z.length;i++)n=piece(q,z,i,P,s);q.beginPath();q.moveTo(...n);q.lineTo(...z.at(-1));q.stroke()}
function loops(){const P=rule(),x0=parseFloat(getComputedStyle($('ruled')).paddingLeft),base=P*(Math.ceil((P*2.4-lineAt())/P))+lineAt(),u=P*.2,z=[];let x=x0;
  for(const a of[1,.46,.46,1,.46,.46,1])for(let k=0;k<48;k++){const t=k/48*2*Math.PI,y=P*1.55*a*(1-Math.cos(t))/2;z.push([x+u*2*k/48+Math.sin(t)*u*(a<1?.72:.8)+y*.42,base-y]);if(k===47)x+=u*2}
  for(let k=0;k<=24;k++)z.push([x+k/24*u*2.4,base-Math.sin(k/15)*P*.3*k/24]);return z}
/* the first ruled line below the top of the blank part */
const lineAt=()=>{const P=rule(),f=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--f')),o=f*.25+3-P*.5-(own1.getBoundingClientRect().top-$('ruled').getBoundingClientRect().top);return((o%P)+P)%P};
const low=()=>st.hand.s.reduce((m,z)=>z.reduce((n,p)=>Math.max(n,p[1]),m),0);
function handBox(){if(!st.hand.s.length)return null;const xs=st.hand.s.flat().map(p=>p[0]);return{P:st.hand.P||rule(),line:st.hand.line??0,left:Math.min(...xs),right:Math.max(...xs),bottom:low()}}
function inkall(upto=demo.length){const d=Math.min(devicePixelRatio||1,2);ox.setTransform(d,0,0,d,0,0);ox.clearRect(0,0,ow,oh);ox.strokeStyle=ox.fillStyle='#013220';const P=rule();if(upto>1)stroke(ox,demo.slice(0,upto),P);for(const z of st.hand.s)stroke(ox,z,P);if(now?.z)stroke(ox,now.z,P)}
function room(){const P=rule(),b=P*(st.all?8.5:4.5);own1.style.minHeight=st.hand.s.length?Math.max(b,Math.min(low()+P*1.8,P*12),low()+P*.5)+'px':b+'px'}
function fit(){const W=own1.clientWidth;if(!W)return;if(st.hand.s.length&&st.hand.w&&Math.abs(st.hand.w-W)>1){const k=W/st.hand.w;st.hand.s=st.hand.s.map(z=>z.map(p=>[p[0]*k,p[1]*k]));st.hand.line*=k}st.hand.w=W;
  if(st.hand.s.length&&st.hand.line>=0){let d=lineAt()-st.hand.line;if(Math.abs(d)>1){if(st.hand.s.flat().some(p=>p[1]+d<0))d+=rule();st.hand.s=st.hand.s.map(z=>z.map(p=>[p[0],p[1]+d]))}}st.hand.line=lineAt();st.hand.P=rule();room();
  const h=own1.clientHeight,d=Math.min(devicePixelRatio||1,2);if(W===ow&&h===oh)return;ow=W;oh=h;oc.width=W*d;oc.height=h*d;
  if(demo.length)demo=loops();inkall(raf?shown:demo.length);if(!now)rest()}
function rest(){const z=st.hand.s.at(-1)||demo.slice(0,raf?shown||1:demo.length);const p=z.at(-1);p?place(...p):place(ow*.42,Math.min(oh-10,rule()*2.4))}
function bar(){const n=st.hand.s.length>0;$('undo').hidden=$('clear').hidden=!n;$('allhand').textContent=st.all?'Bring the typed note back':'Write it all by hand';$('allhand').setAttribute('aria-pressed',st.all);
  $('penhint').textContent=st.all?'Drag the pen across the lines and write.':'Drag the pen to sign it, or add your own lines.'}
function mode(){$('msg').hidden=$('again').hidden=st.all;$('wordhint').textContent=st.all?'Change an underlined word if you like.':'Change an underlined word, or write over the note.';bar()}
function stop(){met=true;if(raf)cancelAnimationFrame(raf);raf=0;demo=[]}
let met=false;function penstart(){fit();if(met||st.hand.s.length||!ow)return;met=true;demo=loops();if(calm){inkall();rest();return}
  shown=1;const s={f:rule()*.045};inkall(0);const go=()=>{const to=Math.min(demo.length,shown+4);for(let i=shown;i<to;i++)piece(ox,demo,i,rule(),s);shown=to;place(...demo[to-1]);raf=to<demo.length?requestAnimationFrame(go):0};raf=requestAnimationFrame(go)}
const at=ev=>{const b=own1.getBoundingClientRect();return[Math.round((ev.clientX-b.left)*10)/10,Math.round((ev.clientY-b.top)*10)/10]};
own1.addEventListener('pointerdown',ev=>{if(ev.button)return;if(!ev.isPrimary){if(now){now=null;inkall();rest()}return}ev.preventDefault();document.activeElement?.blur?.();if(demo.length)stop();now={id:ev.pointerId,z:[at(ev)],s:{f:rule()*.045}};inkall();place(...now.z[0]);own1.setPointerCapture(ev.pointerId)});
own1.addEventListener('pointermove',ev=>{if(!now||ev.pointerId!==now.id)return;for(const e of ev.getCoalescedEvents?.().length?ev.getCoalescedEvents():[ev]){const p=at(e),l=now.z.at(-1);if(Math.hypot(p[0]-l[0],p[1]-l[1])<1.6)continue;now.z.push(p);piece(ox,now.z,now.z.length-1,rule(),now.s)}place(...now.z.at(-1))});
own1.addEventListener('pointerup',ev=>{if(!now||ev.pointerId!==now.id)return;st.hand.s.push(now.z);now=null;st.hand.w=ow;st.hand.P=rule();st.hand.line=lineAt();fit();inkall();bar();keep()});
own1.addEventListener('pointercancel',()=>{if(now){now=null;inkall();rest()}});
$('undo').onclick=()=>{st.hand.s.pop();fit();inkall();rest();bar();keep();if(!st.hand.s.length)$('allhand').focus()};
$('clear').onclick=()=>{st.hand.s=[];stop();fit();inkall();rest();bar();keep();$('allhand').focus()};
$('allhand').onclick=()=>{st.all=!st.all;mode();if(st.all)stop();else grow();fit();inkall();rest();keep()};
new ResizeObserver(fit).observe(own1);
/* the finished letter, drawn as an A5 page */
let ink=1;
async function sheet(){try{await document.fonts.load('40px Hand','Dear')}catch{}
  const c=$('sheet'),q=c.getContext('2d'),X=130,Wd=c.width-X*2,H=handBox();let f=74,L,P;
  do{f-=2;P=Math.round(f*1.55);q.font=`${f}px Hand, Newsreader, serif`;L=[];for(const para of words().split('\n')){let a='';for(const w of para.split(' ')){const t=a?a+' '+w:w;if(a&&q.measureText(t).width>Wd){L.push(a);a=w}else a=t}L.push(a)}}while(f>26&&(L.length*P+(H?(H.bottom-H.line)/H.P*P:0)>c.height-330||H&&(H.right-H.left)/H.P*P>Wd));
  q.fillStyle='#fff';q.fillRect(0,0,c.width,c.height);q.strokeStyle='#d9d9d2';q.lineWidth=1.5;for(let y=190;y<c.height-110;y+=P){q.beginPath();q.moveTo(X,y+7);q.lineTo(c.width-X,y+7);q.stroke()}
  q.fillStyle=ink?'#013220':'#c3cbc7';L.forEach((t,i)=>q.fillText(t,X,190+i*P));c.setAttribute('aria-label',words()+(H?'\nAnd your own handwriting.':''));
  if(H){const k=P/H.P;q.save();q.translate(X-H.left*k,197+L.length*P-H.line*k);q.scale(k,k);q.strokeStyle=q.fillStyle;for(const z of st.hand.s)stroke(q,z,H.P);q.restore()}
  document.querySelectorAll('[data-ink]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ink===ink))}
$('save').hidden=$('print').hidden=false;
$('print').onclick=()=>print();
$('save').onclick=()=>$('sheet').toBlob(async b=>{try{{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='my-letter.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}$('said').textContent='Saved'}catch{$('said').textContent='The picture was not saved'}},'image/png');
/* dates: kept in this browser only */
const DAY=864e5,fmt=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'long'});
const next=iso=>{const[,m,d]=iso.split('-').map(Number),n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());let x=new Date(t.getFullYear(),m-1,d);if(x<t)x=new Date(t.getFullYear()+1,m-1,d);return[x,Math.round((x-t)/DAY)]};
function dates(){const a=st.dates.map((d,i)=>({...d,i,w:next(d.d)})).sort((x,y)=>x.w[1]-y.w[1]);$('dl').replaceChildren(...a.map(d=>{const li=document.createElement('li'),n=document.createElement('span'),t=document.createElement('span'),b=document.createElement('button'),wr=new Date(d.w[0]);wr.setDate(wr.getDate()-14);n.className='hand';n.textContent=d.n;t.className='soft';t.textContent=`${fmt(d.w[0])}. ${d.w[1]===0?'That is today.':d.w[1]<=14?`Only ${d.w[1]} ${d.w[1]===1?'day':'days'} left, so write now.`:`Write on ${fmt(wr)}.`}`;b.type='button';b.className='t';b.textContent='Remove';b.dataset.d=d.i;b.setAttribute('aria-label','Remove '+d.n);li.append(n,t,b);return li}));
  if(!a.length){const li=document.createElement('li');li.className='soft';li.textContent='No days yet. They stay in this browser and are not sent anywhere.';$('dl').append(li)}$('mn').textContent=a[0]?a[0].n+(/s$/.test(a[0].n)?"' day":"'s day"):'a day that matters'}
$('df').addEventListener('submit',ev=>{ev.preventDefault();const n=$('dn').value.trim(),d=$('dd').value;if(!n||!d)return;st.dates.push({n,d});$('df').reset();dates();keep();$('dn').focus()});
/* a letter for the visitor: preview only, nothing is sent or stored */
const WISH=['Encourage me','Calm me down','Make me smile','Remind me who I am','Surprise me'],SELF=['Guided journal for reflection','Korean tea sampler','Bath salts set','Hand-poured soy candle','Silk sleep mask','Linen-bound dot grid notebook','Fountain pen starter set','Silk scarf'];
$('yw').innerHTML=WISH.map((t,i)=>`<label><input type="checkbox" id="w${i}" value="${t}"><span>${t}</span></label>`).join('');
$('ygift').innerHTML='<option value="">Suggest one for me</option>'+SELF.map(n=>`<option value="${n}">${n}, about €${by(n).eur}</option>`).join('');
const cost=w=>SERVICE.price[w]||'price to be decided',way=()=>$('d2').checked?'digital':'post',
  share=`I give ${SERVICE.donate}% of the price of every letter to ${SERVICE.charity||'charity'}.`+(SERVICE.charity?'':' The charity will be named here before requests open.');
$('svc').textContent=`${share} I write up to ${SERVICE.weekly} letters a week, so that each one gets the time it needs.`;$('selfc').textContent=`A paid letter. ${SERVICE.donate}% of its price goes to ${SERVICE.charity||'charity'}.`;
const waynote=()=>$('ydn').textContent={post:'I send the paper letter to your address.',digital:'I write it on paper, then email you a picture of it.'}[way()]+` ${cost(way())[0].toUpperCase()+cost(way()).slice(1)}.`;waynote();$('d1').onchange=$('d2').onchange=waynote;
const giftnote=()=>{const n=$('ygift').value;$('ygn').textContent='You buy the gift yourself in the shop, and I send the letter. '+(n?by(n).w:'I suggest something small that fits what you tell me.')};giftnote();
$('ygift').onchange=giftnote;for(const k of['k1','k2'])$(k).onchange=()=>$('yg').hidden=!$('k2').checked;
$('yf').addEventListener('input',()=>$('yr').hidden=true);
const dot=t=>/[.!?]$/.test(t)?t:t+'.';
$('yf').addEventListener('submit',ev=>{ev.preventDefault();const v=i=>$(i).value.trim(),n=v('yn');if(!n){$('yn').focus();return}
  const w=[...document.querySelectorAll('#yw input:checked')].map(x=>x.value.toLowerCase()),g=$('k2').checked,a=['Dear Lea,',`Please call me ${dot(n)}`,g?(v('ygift')?`I would like a letter and a gift: ${v('ygift').toLowerCase().replace('korean','Korean')}.`:'I would like a letter and a gift. Please suggest one for me.'):'I would like just a letter.',way()==='post'?'Please send it by post.':'Please send it as a picture.'];
  if(v('yl'))a.push(`I like ${dot(v('yl'))}`);if(w.length)a.push(`Please ${w.length>1?w.slice(0,-1).join(', ')+' and '+w.at(-1):w[0]}.`);if(v('yt'))a.push(dot(v('yt')));
  $('ym').textContent=a.join('\n');
  $('ysum').replaceChildren(...[[way()==='post'?'A letter by post':'A digital letter',cost(way())],...(g?[[v('ygift')||'A gift I suggest to you',v('ygift')?'':'you buy it in the shop',by(v('ygift'))]]:[]),[`${SERVICE.donate}% of the letter price`,'I give it to '+(SERVICE.charity||'charity')]].map(([p,q,x])=>{const li=document.createElement('li');li.append(...[p,q].map(t=>{const e=document.createElement('span');e.textContent=t;return e}));if(x){const l=document.createElement('a');l.target='_blank';l.rel='sponsored noopener';l.href=url[x.s[0]](x.q);l.textContent=`Find it on ${NAME[x.s[0]]}`;li.lastChild.append(l)}return li}));$('yr').hidden=false;$('yr').focus({preventScroll:true});$('yr').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})});
if(!SHOW.letterService){$('self').hidden=true;document.querySelector('header a[href="#for-you"]').hidden=true}
if(!SHOW.reminderEmail)document.querySelector('.mail').hidden=true;
/* views */
function view(){const h=location.hash.slice(1),k=h.startsWith('write-')?h.slice(6).replace('-','_'):'';const g=!!GUIDES[k],e=h==='keep',y=SHOW.letterService&&h==='for-you';$('home').hidden=g||e||y;$('youv').hidden=!y;$('guide').hidden=!g;$('keepv').hidden=!e;if(g)guide(k);if(e){$('said').textContent='';sheet()}if(g||e||y)scrollTo(0,0);else{grow();penstart();if(h)document.getElementById(h)?.scrollIntoView()}}
addEventListener('hashchange',view);
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.ink){ink=+b.dataset.ink;sheet()}
  if(b.dataset.d){st.dates.splice(+b.dataset.d,1);dates();keep()}
  if(b.dataset.use){const v=GUIDES[b.dataset.use];st.occ=b.dataset.use;st.who=v.who;st.note=v.n;$('msg').value=v.n;st.max=Math.max(st.max,50);st.gift=-1;draw();keep();location.hash='letter'}
  if(b.id==='next'){const all=picks(),i=all.findIndex(x=>x.id===st.gift);st.gift=all[(i+1)%all.length].id;gift();keep();$('next').focus({preventScroll:true})}
  if(b.dataset.g){st.gift=+b.dataset.g;gift();keep();$('right').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});$('next').focus({preventScroll:true})}});
const AZ='abcdefghijklmnopqrstuvwxyz',cells=s=>[...s].map(x=>`<span>${x}</span>`).join('');$('up').innerHTML=cells(AZ.toUpperCase());$('lo').innerHTML=cells(AZ);
const start=d=>{let o={};try{o=JSON.parse(localStorage.getItem(KEY))||{}}catch{}const m={...st,...o,...(d||{})};
  if(WHO[m.who])st.who=m.who;if(OCC[m.occ])st.occ=m.occ;if(MOOD[m.mood])st.mood=m.mood;if(SHOPS[m.shop])st.shop=m.shop;if(MAX.includes(+m.max))st.max=+m.max;
  if(typeof m.note==='string'){st.note=m.note;$('msg').value=m.note}if(m.open>0)st.open=m.open|0;if(GIFTS[m.gift])st.gift=m.gift;st.all=m.all===true;const okp=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite);if(m.hand?.w>0&&Array.isArray(m.hand.s))st.hand={w:m.hand.w,P:+m.hand.P||undefined,line:+m.hand.line||0,s:m.hand.s.filter(z=>Array.isArray(z)&&z.length&&z.every(okp))};if(Array.isArray(m.dates))st.dates=m.dates.filter(x=>x&&typeof x.n==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.d));mode();draw();sets();dates();view()};
start();
document.fonts?.ready.then(grow);addEventListener('resize',grow);
}
