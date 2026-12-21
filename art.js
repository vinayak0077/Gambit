// name, light/dark board, ivory/onyx, accent pair, light edge for black, UI accent
export const themes=[
 ['Deep Space','#61569b','#25234d','#f5f5ff','#191932','#6deaff','#cf96ff','#e0caff','#ae96ff'],
 ['Desert Empire','#dcab69','#915038','#fff1c4','#392532','#17bea8','#ffc64b','#ffdd95','#ffbd69'],
 ['Jungle Ruins','#71a16a','#204a39','#fff8d6','#162f29','#89d242','#ffd165','#cee89a','#9bdd79'],
 ['Cartoon Club','#ffbd83','#c86168','#fff4d9','#34234a','#f87b5f','#50e5df','#ffe9b0','#ff9586'],
 ['Coral Reef','#4aa9b8','#18546e','#e7fffa','#092c48','#ff8076','#50f1df','#97ffef','#65ded5'],
 ['Molten Keep','#9e5744','#39272c','#fff3dd','#241923','#f35426','#ff942e','#ffbc77','#ff9464'],
 ['Ice Palace','#95c9df','#44679a','#f2ffff','#162b59','#5bb7fc','#8ffaff','#caf9ff','#8adfff'],
 ['Sakura Court','#de9eb7','#77455f','#fff7ed','#392241','#ff739c','#ffc8a2','#ffe1ec','#ffa9cb'],
 ['Pixel Quest','#8586bc','#373961','#fcf4c9','#20193f','#48cd96','#ff75a7','#cfd3ff','#a5f4ba'],
 ['Gothic Night','#727784','#2a2d39','#eee8db','#191723','#b21b48','#ff5275','#e0d4c1','#ff93ae']
]
const cache=new Map()
export function tile(i,d,n){
 const variant=(n*13+Math.floor(n/8)*7+n*n*3)%11,key=[i,d,variant].join('-')
 if(cache.has(key))return cache.get(key)
 let seed=(variant+31*i+51)*51971
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('')
 const p=(a,c,o=1)=>'<path d="'+a+'" fill="'+c+'" opacity="'+o+'"/>'
 const dot=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>'
 const line=(a,c,w=1,o=.5)=>'<path d="'+a+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>'
 const group=(a,x,y,r=0,z=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+z+')">'+a+'</g>'
 const white='#fff',ink='#080c20',x=15+rand()*65,y=22+rand()*50
 let pic=''
 switch(i){
 case 0:
 pic=repeat(22,()=>dot(rand()*100,rand()*100,.4+rand()*1.1,rand()<.35?'#aca5ff':white,.2+rand()*.48))
 +group(p('M0 -8L1 -1L6 0L1 1L0 8L-1 1L-6 0L-1 -1Z',white,.69),x,y,0,.45+rand()*.56)
 if(variant===3||variant===8)pic+=group(dot(0,0,12,'#e1b9ff',.31)+line('M-11 -3C-52 0 5 15 23 3Q27 -1 11 -3','#d8cbff',2,.63),x,y,-24)
 if(variant===1)pic+=line('M14 72L27 45L50 57L74 26','#d0ceff',1,.35)+[[14,72],[27,45],[50,57],[74,26]].map(([x,y])=>dot(x,y,1.7,white,.7)).join('')
 if(variant===5)pic+=line('M20 65L78 24','#bdcaff',1.4,.37)+dot(20,65,2,white,.8)
 break
 case 1:
 pic=dot(x,40,13,'#ffde86',.38)+p('M0 62Q32 32 72 57L100 49V100H0Z','#ffce7b',.38)+p('M0 74Q66 74 100 48V100H0Z','#592f2a',.23)+p('M0 65Q35 69 100 96V100H0Z','#ffcf76',.39)
 if(variant%3===0)pic+=group(p('M-26 0L1 -36L26 0Z','#4a2430',.42)+p('M-26 0L1 -36L-2 0Z','#ffdb95',.54),51,66)
 pic+=repeat(16,()=>dot(rand()*100,rand()*100,1,ink,.12));break
 case 2:
 pic=repeat(3,j=>group(p('M0 0Q-27 -9 -19 -35L-6 -24L-21 -42Q-16 -59 0 -72Q20 -60 21 -43L7 -31L22 -37Q25 -10 0 0','#0b3326',.39)+line('M0 0V-66M0 -12L14 -23M0 -29L-13 -40M0 -46L10 -54','#bfed79',1.7,.28),j===0?0:100,j===1?0:100,(j===0?42:j===1?-136:-41)+rand()*42-20,.65+rand()*.48))
 +repeat(8,()=>dot(rand()*100,rand()*100,1.6,'#dfed83',.47));break
 case 3:
 pic=repeat(100,j=>dot(j%10*10+5,Math.floor(j/10)*10+5,1.6,'#5f1e50',.2))
 +group(p(variant%2?'M0 -22L7 -7L23 -6L11 5L14 22L0 14L-15 21L-11 5L-23 -7L-7 -8Z':'M-26 5Q-37 -12 -15 -12Q-2 -40 14 -12Q36 -12 26 6Z','#ffedd3',.44),x,y,rand()*40-20);break
 case 4:
 pic=repeat(4,j=>line('M-5 '+(j*26+8)+'q16 -11 30 0t30 0t30 0t30 0','#9dfdff',3,.21))
 +repeat(4,()=>group('<circle r="5" fill="none" stroke="#c3ffff" stroke-width="1.5" opacity=".46"/>',rand()*100,rand()*100,0,rand()+.4))
 +group(line('M0 10Q-10 -9 0 -30T0 -65 M0 10Q30 -6 19 -44 M0 10Q-27 -6 -20 -35','#032c4d',7,.27),x,107,12,.7);break
 case 5:
 pic=group(line('M-20 19L30 11L52 39L44 58L71 84L68 120M52 39L76 32L80 20L111 8','#260f19',7,.52)+line('M-20 19L30 11L52 39L44 58L71 84L68 120M52 39L76 32L80 20L111 8','#ff8629',2.2,.8),0,0,rand()*35-20)+repeat(10,()=>dot(rand()*100,rand()*100,rand()*2,'#ffae54',.62));break
 case 6:
 pic=p('M0 0L65 19L0 92ZM100 7L50 84L100 70Z',white,.14)+p('M0 92L65 19L50 84L15 100Z','#18357e',.13)+group(repeat(6,j=>group(line('M0 0V-27M-8 -20L0 -13L8 -20',white,2.4,.48),0,0,j*60)),x,y,12,.65+rand()*.6);break
 case 7:
 pic=group(line('M-20 110L13 63L16 41L50 13M13 63L43 57L59 43','#4a1937',3,.47)+[[16,42],[46,17],[43,57],[61,43]].map(([x,y])=>group(repeat(5,j=>group(dot(0,-6,4,'#ffe4ee',.7),0,0,j*72))+dot(0,0,2,'#ffc35e'),x,y)).join(''),0,0,rand()*18-7)
 +repeat(5,()=>group(p('M0 0Q-8 -6 0 -12Q8 -6 0 0','#ffdde6',.56),rand()*100,rand()*100,rand()*180));break
 case 8:
 pic=repeat(16,()=>group(p('M0 0H12V6H6V12H0Z',rand()<.5?white:ink,.14),Math.floor(rand()*16)*6,Math.floor(rand()*16)*6))+group(p('M0 0H7V7H14V0H21V7H28V20H21V27H14V34H7V27H0V20H-7V7H0Z','#ffb8ce',.4),x,y);break
 case 9:
 pic=group(repeat(8,j=>group(line('M0 0Q-22 -25 0 -42Q22 -25 0 0','#e1c6bf',2,.27),0,0,j*45))+'<circle r="44" fill="none" stroke="#dfcdcc" opacity=".24" stroke-width="2"/>',50,50,22.5)
 +p('M0 0H22L0 22ZM100 100H78L100 78ZM0 100V78L22 100ZM100 0H78L100 22Z',ink,.21)
 }
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">'+pic+'</svg>'
 const url='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")'
 const bg=url+','+(i===0?'radial-gradient(ellipse at '+x+'% '+y+'%,#bf68ff38,transparent 66%),':'')+'linear-gradient(145deg,#ffffff0e,#10062324),'+themes[i][d?2:1]
 cache.set(key,bg);return bg
}
const memo=new Map()
export function piece(t,c,i=0){
 const key=i+c+t
 if(memo.has(key))return memo.get(key)
 const white=c==='w',palette=themes[i],F=palette[white?3:4],A=palette[white?5:6],D=white?'#19152b':palette[7],S=white?'#17152b':'#141124'
 const P=(a,f=F,stroke=D,width=2.4)=>'<path d="'+a+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
 const L=(a,color=D,w=2.2)=>P(a,'none',color,w)
 const fill=(a,f)=>P(a,f,'none')
 const O=(x,y,r,f=F,b=D,w=2.3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+b+'" stroke-width="'+w+'"/>'
 const gem=(x,y,r=4)=>P('M'+x+' '+(y-r)+'l'+r+' '+r+' -'+r+' '+r+' -'+r+' -'+r+'Z',A,D,1.6)
 const eye=(x,y)=>O(x,y,2.3,white?D:A,'none')
 const star=(x,y,z)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+fill('M0 -7L2 -2L7 0L2 2L0 7L-2 2L-7 0L-2 -2Z',A)+'</g>'
 const base=[
 'M16 48H48L55 55L52 59H12L9 55Z',
 'M16 48H48V52H54L56 59H8L10 52H16Z',
 'M16 47Q11 55 6 57Q15 61 22 57Q32 63 42 57Q49 61 58 57Q52 55 48 47Z',
 'M17 47H47C61 47 60 60 48 60H16C4 60 4 47 17 47Z',
 'M15 47Q32 43 49 47Q49 56 57 56Q48 62 39 57Q31 62 23 57Q15 61 7 56Q16 54 15 47Z',
 'M16 47H48L55 51L58 59H6L9 51Z',
 'M15 48H49L56 55L47 60H17L8 55Z',
 'M17 46H47L56 54L50 56V59H14V56L8 54Z',
 'M16 46H48V51H55V59H9V51H16Z',
 'M17 48H47L52 53H56V59H8V53H12Z'][i]
 let body=P(['M23 27H41L44 39L51 50H13L20 39Z','M21 22H43L50 50H14Z','M24 24H40Q37 39 50 50H14Q27 41 24 24Z','M21 29H43Q55 51 44 52H20Q8 51 21 29Z','M19 27H45Q36 41 50 50H14Q28 42 19 27Z','M19 25H45L43 36L51 50H13L21 36Z','M18 28H46L41 36L48 50H16L23 36Z','M22 26H42L51 50H13Z','M20 24H44V42H49V51H15V42H20Z','M20 27H44Q39 41 49 50H15Q25 41 20 27Z'][i])
 const coat=[
 L('M19 47L24 39M45 47L40 39',A,3)+gem(32,41),
 P('M19 32L32 45L45 32L44 39L32 49L20 39Z',A,D,1.5),
 P('M32 47Q15 46 17 34Q30 34 32 47Q33 34 47 34Q49 45 32 47Z',A,D,1.6),
 eye(26,39)+eye(38,39)+L('M29 42Q32 46 35 42',D,1.7),
 L('M20 42Q26 37 32 42T44 42',A,4)+O(32,43,3,A,D,1),
 L('M20 36L28 40L26 46M43 34L36 39L39 46',A,2.8),
 P('M23 36L32 47L41 36L32 31Z',A,D,1.5),
 P('M20 33L36 48H28L18 39ZM44 33L30 47L26 43L42 30Z',A,D,1.4),
 fill('M24 37H30V43H24ZM35 37H41V43H35Z',white?D:A),
 P('M26 49V41L32 35L38 41V49Z',S,D,1.5)+L('M32 40V47',A)
 ][i]
 body+=coat
 let top=''
 if(t==='p'){
 const suit=P('M22 32L42 32L47 50H17Z')+P('M26 39H38V45H26Z',A,D,1.6)
 top=[
 suit+P('M14 23H50V34H14Z',A)+O(32,25,16)+P('M20 25Q20 18 31 18H35Q45 18 44 27Q44 35 33 35H30Q19 35 20 25Z','#242442',D,1.5)+L('M24 26Q24 21 32 22',A,3)+star(39,29,.54),
 body+P('M17 30Q12 15 32 9Q52 15 47 30L42 35H22Z')+P('M17 24Q33 22 45 15L48 22Q32 29 18 29Z',A)+gem(32,24),
 body+O(32,25,12)+P('M16 25Q14 12 29 14L34 6L37 14Q49 13 48 25Q34 21 16 25Z',A)+L('M27 28L29 30M37 28L35 30'),
 P('M18 47Q12 37 19 30H45Q52 38 46 47Z')+O(32,26,17)+eye(26,26)+eye(38,26)+L('M29 30Q32 35 35 30')+L('M19 31H23M41 31H45',A,3)+P('M32 42L22 37V47ZM32 42L42 37V47Z',A),
 body+P('M16 32Q6 24 18 19Q16 12 26 14Q32 5 38 14Q48 12 46 19Q58 24 48 32L36 38H28Z')+L('M23 21L30 34M41 21L34 34M32 16V33',A,3)+O(32,34,5),
 body+P('M32 7Q30 21 42 23L43 16Q55 37 32 38Q9 36 23 17L24 25Z')+P('M32 36Q22 34 32 22Q42 32 32 36Z',A,D,1.5),
 body+P('M32 6L46 21L40 34H24L18 21Z')+P('M32 7L37 21L32 34L27 21Z',A,D,1.3),
 body+O(32,25,13)+P('M10 25L32 9L54 25Q32 29 10 25Z')+L('M16 25H48',A,2)+eye(27,31)+eye(37,31),
 body+P('M21 33V28H17V16H22V11H42V16H47V28H43V33Z')+fill('M23 19H28V26H23ZM36 19H41V26H36Z',white?D:A),
 body+P('M18 26Q18 14 32 10Q46 14 46 26L41 36H23Z')+P('M18 22L32 26L46 22V29L32 33L18 29Z',S)+L('M25 27L29 28M39 27L35 28',A)
 ][i]
 }
 if(t==='r'){
 top=body+[
 P('M14 34L10 27V11H20V18H27V9H37V18H44V11H54V27L50 34Z')+P('M14 22H50V28H14Z',S,D,1.5)+L('M19 25H24M30 25H34M40 25H45',A,2.7),
 P('M10 12H19V17H26V10H38V17H45V12H54L49 32H15Z')+L('M14 23H50M18 29H46',A,3)+gem(32,25,6),
 P('M13 33L11 11H21V18H27V10H37V18H43V11H53L51 33Z')+P('M10 22Q21 17 25 24Q29 15 38 22Q50 18 54 24L48 28L46 39L41 26L24 28L17 34Z',A,D,1.7),
 P('M14 31Q8 29 9 12Q9 6 20 10V18H26V10H38V18H44V10Q55 6 55 12L53 31Z')+L('M14 29H50',A,5),
 P('M16 32Q3 27 11 11L18 14L19 23L28 25L27 9H37L36 25L45 23L46 14L53 11Q61 27 48 32Z')+O(32,27,5,A),
 P('M13 34L6 7L22 20L26 10H38L42 20L58 7L51 34Z')+L('M12 22L27 29M52 22L37 29',A,3),
 P('M16 33L8 17L14 7L23 20L32 5L41 20L50 7L56 17L48 33Z')+L('M14 13L20 29M50 13L44 29M32 12V29',A,3),
 P('M17 33V16H47V33Z')+P('M8 18Q19 19 32 6Q45 19 56 18L48 25H16Z')+P('M7 30Q18 32 25 25H39Q46 32 57 30L48 36H16Z',A),
 P('M10 9H20V18H27V9H37V18H44V9H54V29H48V35H16V29H10Z')+fill('M16 23H48V28H16Z',A),
 P('M12 33V14L17 5L22 14V20H27V10H37V20H42V14L47 5L52 14V33Z')+L('M17 20V28M32 17V28M47 20V28',A,3)
 ][i]
 }
 if(t==='n'){
 const mane=[
 P('M28 13L39 5L38 13L52 11L47 19L57 22L51 30L58 38L47 46Z',A),
 P('M25 11L46 8L55 18L51 44H35Z',A)+L('M38 11L50 22M41 22L50 32'),
 P('M21 16Q23 -2 34 11Q55 -1 50 14Q64 16 51 28Q64 40 46 47Z',A),
 P('M23 18Q26 1 35 9Q52 0 51 16Q64 19 53 29Q62 44 43 44Z',A),
 P('M25 17L38 3L39 12L52 6L50 16L59 16Q53 24 53 42L42 50Z',A),
 P('M19 20L33 3L34 12L55 4L47 18L60 16L50 37Z',A),
 P('M22 17L34 3L36 16L49 6L46 19L58 14L51 41Z',A),
 P('M24 15Q34 2 52 6L44 13L56 14L50 38H37Z',A),
 P('M24 12H45V18H52V28H57V45H41Z',A),
 P('M27 18L39 4L40 13L56 10L50 24L58 28L49 47Z',A)
 ][i]
 const horse=['M12 50L21 40L31 34L31 29L17 36L7 28L20 14L20 6L31 13Q53 16 51 50Z','M15 50Q14 38 30 32L17 36L7 29L20 14L22 5L31 13Q47 18 50 50Z','M14 50Q12 40 29 31L17 38Q4 37 8 25L20 13Q18 6 25 6L32 13Q51 16 50 50Z','M13 50Q12 39 30 31L17 38Q2 37 8 24L20 14Q16 0 30 12Q51 12 51 50Z','M14 50Q9 40 31 30L13 36Q6 35 9 27L21 16L20 8L31 14Q56 14 48 50Z','M12 50L29 30L15 36L6 27L21 14L20 5L32 14L46 17L53 50Z','M12 50L30 29L16 36L7 27L21 12L23 4L32 15L43 20L51 50Z','M14 50Q10 42 30 31L15 37L7 28L20 15L20 5L30 13Q51 18 50 50Z','M13 50V41H21V35H29V29H21V34H10V29H6V22H12V17H19V6H26V12H39V18H45V25H50V50Z','M13 50L31 29L16 36L7 28L20 13L21 5L32 14L45 18L51 50Z'][i]
 top=mane+P(horse)+[
 P('M13 22L19 16L34 19L26 26H12Z',S,D,1.5)+L('M18 22L27 21',A,2.7)+O(40,32,6,A)+L('M26 45H42'),
 L('M28 15L39 39L32 48',A,4)+gem(31,21)+eye(22,21)+L('M13 24L21 33'),
 eye(23,21)+P('M36 23Q52 27 40 42Q27 35 36 23Z',A)+L('M35 26L41 40'),
 O(23,21,5,'white')+O(21,22,2,S,S)+P('M9 26Q16 24 19 34Q6 40 9 26Z',A)+L('M31 38L48 33',A,5),
 eye(23,21)+L('M33 21Q49 25 38 41Q31 47 29 40Q30 35 35 38',A,3)+P('M15 22L5 11L12 26Z',A),
 L('M15 24L28 19L24 24Z',A,3)+P('M30 46L39 25L53 34L43 35L49 43Z',A),
 gem(23,21)+L('M31 16L40 32L30 46L47 42',A,3),
 eye(22,21)+P('M13 17L20 10L39 14L35 20Z',A)+O(39,31,5,A)+L('M24 42L47 39',A,3),
 fill('M20 18H26V24H20ZM34 29H40V35H34ZM28 35H34V41H28Z',white?D:A),
 P('M13 22L20 13L36 17L31 24Z',S)+L('M19 20H27',A,2.7)+L('M39 25L44 42L26 45')
 ][i]
 }
 if(t==='b'){
 const cap=['M32 5Q9 23 23 35H41Q55 23 32 5Z','M32 4L48 25L41 34H23L16 25Z','M32 5Q6 11 22 34H42Q53 17 32 5Z','M32 6C6 12 11 35 23 35H41C54 35 58 13 32 6Z','M32 5Q23 15 16 18Q11 28 22 35H42Q53 28 48 18Z','M32 3L37 18L46 11L49 26L41 34H23L14 25L20 14L24 21Z','M32 3L47 19L42 35H22L17 19Z','M32 5Q18 13 18 24L24 35H40Q55 17 32 5Z','M27 6H37V12H43V18H48V30H42V35H22V30H16V18H21V12H27Z','M32 4Q11 16 20 34H44Q53 16 32 4Z'][i]
 top=body+P(cap)+[
 L('M18 20Q-2 44 40 29Q63 20 44 19',A,3),
 L('M22 27H42M25 31H39',A),
 L('M22 18L32 28L26 13M32 28L42 24',A,2.8),
 O(32,8,5,A)+L('M18 30H46',A,4),
 O(26,24,4,A)+O(37,28,3,A),
 L('M22 25L32 32L44 23',A,3),
 L('M32 6L29 24L41 32L23 29Z',A),
 L('M15 27Q32 20 49 27L42 31H22Z',A,3),
 fill('M18 27H46V32H18Z',A),
 P('M25 31Q21 21 32 14Q43 21 39 31Z',A)
 ][i]+L('M41 13L32 23',D,3.5)
 }
 if(t==='q'||t==='k'){
 const king=t==='k'
 const crown=[
 'M11 18L24 26L32 12L40 26L53 18L44 35H20Z',
 'M10 14L23 21L32 10L41 21L54 14L46 35H18Z',
 'M18 35Q4 24 10 12Q22 14 25 25Q19 17 32 7Q45 17 39 25Q42 14 54 12Q60 24 46 35Z',
 'M17 34L9 12L24 23L32 9L40 23L55 12L47 34Z',
 'M17 35Q8 29 9 12Q23 17 25 27Q24 15 32 8Q40 15 39 27Q41 17 55 12Q56 29 47 35Z',
 'M19 35L6 8L22 21L25 14L32 5L39 14L42 21L58 8L45 35Z',
 'M19 35L9 20L12 9L24 23L32 5L40 23L52 9L55 20L45 35Z',
 'M20 35L9 15L21 21L24 13L32 8L40 13L43 21L55 15L44 35Z',
 'M16 35V29H10V11H17V18H24V23H28V9H36V23H40V18H47V11H54V29H48V35Z',
 'M18 35L9 10L23 25L26 14L32 7L38 14L41 25L55 10L46 35Z'][i]
 const helm=[
 'M20 35L12 24L21 17L32 22L43 17L52 24L44 35Z',
 'M18 35L12 17L32 21L52 17L46 35Z',
 'M20 35Q4 17 16 15L32 22L48 15Q60 17 44 35Z',
 'M20 35C1 25 13 6 32 21C51 6 63 25 44 35Z',
 'M20 35Q3 29 13 17Q24 13 32 23Q40 13 51 17Q61 29 44 35Z',
 'M18 35L10 16L25 22L32 17L39 22L54 16L46 35Z',
 'M20 35L11 22L19 14L32 22L45 14L53 22L44 35Z',
 'M14 35L19 22L32 16L45 22L50 35Z',
 'M19 35V29H13V17H25V22H39V17H51V29H45V35Z',
 'M19 35L12 27L16 15L32 22L48 15L52 27L45 35Z'][i]
 top=body+(king?P('M29 21V13H23V8H29V3H35V8H41V13H35V21Z',white?F:A)+P(helm):P(crown))
 top+=L('M20 33H44',D,3)+[
 king?L('M15 25Q3 36 33 30Q62 23 49 21',A,3)+star(32,27,.9):O(11,17,3,A)+O(53,17,3,A)+O(32,12,4,A)+gem(32,28),
 L('M17 24H47M19 29H45',A,2.5)+gem(32,26,6),
 L('M16 23Q19 32 32 29Q45 32 48 23',A,3)+O(32,27,4,A),
 O(32,27,4,A)+(king?'':O(10,12,4,A)+O(32,9,4,A)+O(54,12,4,A)),
 O(32,27,5,A)+O(21,27,3,A)+O(43,27,3,A),
 L('M17 23L26 30L32 24L38 30L47 23',A,3),
 gem(32,26,6)+L('M18 22L24 30M46 22L40 30',A),
 P('M10 27Q23 28 32 19Q41 28 54 27L47 33H17Z',A)+O(32,27,3),
 fill('M20 26H26V31H20ZM29 26H35V31H29ZM38 26H44V31H38Z',A),
 P('M20 24L32 28L44 24L41 31H23Z',S)+gem(32,28)
 ][i]
 }
 const foot=P(base)+[L('M17 54H47',A,3),L('M14 54H50',A,2.6)+gem(32,54),L('M17 54Q24 49 32 56Q40 49 47 54',A,3),L('M17 55H26',A,3),L('M16 54Q24 49 32 54T48 54',A,2.5),L('M12 56L24 52L31 57L41 52L53 56',A,2.7),P('M15 53L32 58L49 53Z',A,D,1),L('M17 54H47',A,3),fill('M15 53H49V56H15Z',A),gem(32,54)+L('M15 54H24M40 54H49',A)][i]
 let svg='<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="'+(i===8?'miter':'round')+'" stroke-linecap="round"'+(t==='p'?' transform="translate(4.5 8.4) scale(.86)"':'')+'>'+top+foot+'</g></svg>'
 memo.set(key,svg);return svg
}
export function empty(i){
 return '<div class="empty"><div class="emblem">'+piece('n','w',i)+piece('p','b',i)+'</div>Make a move to get started</div>'
}
