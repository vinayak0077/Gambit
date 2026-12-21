import {Chess} from './chess.js'
import {piece,themes,empty,tile} from './art.js'
import icons from './icons.js'
const $=s=>document.querySelector(s),id=s=>$('#'+s),icon=k=>icons[k],dialog=$('dialog'),board=id('board')
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i))
id('logo').innerHTML=piece('n','w')
const defaults={cpu:true,human:'w',level:4,theme:0,sound:true,coords:true,legal:true,auto:false,minutes:0,times:{w:0,b:0},moves:[],end:'',flip:false}
let s={...defaults},game=new Chess(),cursor,selected,hint,worker,job,stamp=Date.now(),timer,audio
try{Object.assign(s,JSON.parse(localStorage.gambitV1||'{}'));for(const m of s.moves)game.move(m.san)}catch{game=new Chess();s={...defaults}}
cursor=s.moves.length
function persist(){try{localStorage.gambitV1=JSON.stringify(s)}catch{}}
function notify(msg){clearTimeout(timer);$('output').hidden=false;$('output').textContent=msg;timer=setTimeout(()=>$('output').hidden=true,2600)}
function beep(){
 if(!s.sound||!audio)return
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=game.isCheck()?740:s.moves.at(-1)?.san.includes('x')?320:485
 o.frequency.exponentialRampToValueAtTime(100,t+.085);g.gain.value=.12;g.gain.exponentialRampToValueAtTime(.001,t+.1)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+.11)
}
document.addEventListener('pointerdown',()=>{if(s.sound&&window.AudioContext){audio??=new AudioContext();audio.resume()}})
function modal(title,html){id('title').textContent=title;id('content').innerHTML=html;dialog.showModal()}
id('close').onclick=()=>dialog.close()
const live=()=>cursor===s.moves.length,bot=()=>s.cpu&&game.turn()!==s.human&&!s.end
const names={b:'Black',w:'White'},types={p:'pawn',k:'king',q:'queen',b:'bishop',n:'knight',r:'rook'}
function draw(){
 let pos=game
 if(!live()){pos=new Chess();for(let m of s.moves.slice(0,cursor))pos.move(m.san)}
 let legal=selected&&s.legal?game.moves({square:selected,verbose:true}).map(m=>m.to):[],last=s.moves[cursor-1]
 let [,a,b]=themes[s.theme],html=''
 document.documentElement.style.setProperty('--accent',themes[s.theme][8])
 id('world').textContent=themes[s.theme][0]
 for(let j=0;j<64;j++){
  let n=s.flip?63-j:j,f='abcdefgh'[n%8],r=8-(n>>3),sq=f+r,p=pos.get(sq),dark=(n%8+(n>>3))%2
  let cls=[selected===sq?'chosen':'',legal.includes(sq)?'target':'',last&&[last.from,last.to].includes(sq)?'last':'',hint?.includes(sq)?'hint':'',p?.type==='k'&&p.color===pos.turn()&&pos.isCheck()?'danger':''].join(' ')
  html+='<button data-sq="'+sq+'" aria-label="'+sq+(p?' '+names[p.color]+' '+types[p.type]:'')+'" class="'+cls+'" title="'+(p?names[p.color]+' '+types[p.type]:sq)+'" style="--tile:'+(dark?b:a)+';--other:'+(dark?a:b)+'">'+(s.coords&&j%8===0?'<span class="coord">'+r+'</span>':'')+(s.coords&&j>=56?'<span class="coord file">'+f+'</span>':'')+(p?piece(p.type,p.color,s.theme):'')+'</button>'
 }
 board.innerHTML=html
 Array.from(board.children).forEach((el,j)=>{
  const n=s.flip?63-j:j
  el.style.background=tile(s.theme,(n%8+(n>>3))%2,n)
 })
}
function players(){
 for(let c of ['w','b']){
 let ai=s.cpu&&c!==s.human,active=!s.end&&game.turn()===c
 let title=ai?'Stockfish':s.cpu?'You':names[c],tag=ai?'Level '+s.level:s.cpu?names[c]:'Player '+(c==='w'?1:2)
 if(active&&live())tag=game.isCheck()?'Check':ai&&job==='move'?'Thinking…':tag
 id((c==='w')!==s.flip?'bottom':'top').innerHTML='<span class="avatar '+c+'">'+icon(ai?'bot':'user-round')+'</span>'+title+'<span class="tag">'+tag+'</span>'+(active?'<span class="live"></span>':'')+'<span id="time'+c+'" class="time '+(active?'active':'')+'">'+icon('infinity')+'</span>'
 }
 clocks()
}
function clocks(){if(s.minutes)for(let c of ['w','b']){
 let t=Math.ceil(s.times[c]/1000);id('time'+c).textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
}}
function tick(){
 let now=Date.now(),c=game.turn()
 if(!s.end&&s.minutes&&s.moves.length){
 s.times[c]=Math.max(0,s.times[c]-(now-stamp));clocks()
 if(!s.times[c])finish(names[c==='w'?'b':'w']+' wins on time')
 }
 stamp=now
}
setInterval(tick,200);window.addEventListener('pagehide',persist)
function render(){
 draw();players();persist()
 id('sound').innerHTML=icon(s.sound?'volume-2':'volume-x')
 id('cpu').className=s.cpu?'on':'';id('local').className=s.cpu?'':'on'
 id('difficulty').hidden=!s.cpu;id('pass').hidden=s.cpu
 id('level').value=s.level;id('level').style.setProperty('--pct',(s.level-1)*100/9+'%')
 id('levelName').textContent='Level '+s.level+' · '+['Beginner','Beginner','Easy','Easy','Medium','Medium','Hard','Hard','Expert','Master'][s.level-1]
 const list=id('list')
 let html=s.end?'<button id="result" style="width:100%">'+s.end+'</button>':''
 s.moves.forEach((m,i)=>{if(!(i%2))html+='<div class="row"><span>'+(1+i/2)+'.</span>'
 html+='<button data-index="'+(i+1)+'" class="'+(cursor===i+1?'current':'')+'">'+m.san+'</button>'
 if(i%2||i===s.moves.length-1)html+='</div>'})
 list.innerHTML=html||empty(s.theme)
 if(id('result'))id('result').onclick=showResult
 list.querySelectorAll('[data-index]').forEach(el=>el.onclick=()=>review(+el.dataset.index))
 let cur=list.querySelector('.current')
 if(cur)list.scrollTop=cur.offsetTop-list.clientHeight/2+18
 document.querySelectorAll('.controls button').forEach((btn,i)=>btn.disabled=i<2?!cursor:live())
 id('Undo').disabled=!s.moves.length||(s.cpu&&s.human==='b'&&s.moves.length===1)
 id('Hint').disabled=!!s.end||bot()||!live()||!!job
 id('Resign').disabled=!!s.end||!live()
 id('save').disabled=!s.moves.length&&!s.end
}
function review(i){if(job==="hint")stop();cursor=i;selected=hint=null;render();if(live())computer()}
function stop(){worker?.terminate();worker=null;job=null}
function search(kind){
 stop();job=kind;render()
 let w=worker=new Worker('./stockfish-17.1-lite-single-03e3232.js'),send=str=>w.postMessage(str)
 function fail(){if(worker!==w)return;stop();render();modal('Engine unavailable','Reload the site to retry Stockfish, or start a local game.')}
 w.onerror=fail
 w.onmessage=({data})=>{
 if(worker!==w)return
 if(data==='uciok'){
 send('setoption name Skill Level value '+(kind==='hint'?20:Math.round((s.level-1)*20/9)))
 send('isready')
 }else if(data==='readyok'){
 send('position startpos'+(s.moves.length?' moves '+s.moves.map(m=>m.from+m.to+(m.promotion||'')).join(' '):''))
 send('go depth '+(kind==='hint'?13:[2,3,4,5,6,8,10,12,15,19][s.level-1])+' movetime '+(kind==='hint'?850:250+s.level*110))
 }else if(data.startsWith('bestmove')){
 let u=data.split(' ')[1];stop()
 if(!live()){render();return}
 if(kind==='hint'){hint=[u.slice(0,2),u.slice(2,4)];selected=null;notify('Try '+hint.join(' → ')+(u[4]?' = '+u[4].toUpperCase():''));render()}
 else move(u.slice(0,2),u.slice(2,4),u[4])
 }}
 send('uci')
}
function computer(){if(bot()&&live()&&!job)search('move')}
function showResult(){modal(s.end,'<button class="primary" id="again">Play again</button><button style="width:100%" id="review">Review board</button>');id('again').onclick=()=>start(s.cpu,s.human,s.minutes);id('review').onclick=()=>dialog.close()}
function finish(msg){stop();s.end=msg;selected=hint=null;render();showResult()}
function move(from,to,promotion){
 tick();if(s.end)return
 stop();let m=game.move({from,to,promotion})
 s.moves.push({from,to,promotion,san:m.san,times:{...s.times}});cursor++;selected=hint=null;beep()
 if(!s.cpu&&s.auto)s.flip=game.turn()==='b'
 if(game.isCheckmate())return finish(names[m.color]+' wins by checkmate')
 if(game.isDraw())return finish('Draw · '+(game.isStalemate()?'stalemate':game.isInsufficientMaterial()?'insufficient material':game.isThreefoldRepetition()?'repetition':'50 moves'))
 render();computer()
}
function choose(sq){
 if(s.end||bot()||!live()){if(!live())notify('Return to the latest move to play');return}
 let p=game.get(sq)
 if(p?.color===game.turn()){selected=selected===sq?null:sq;hint=null;draw();return}
 if(selected){
 let m=game.moves({square:selected,verbose:true}).find(m=>m.to===sq)
 if(m?.promotion){
 modal('Promote pawn','<div class="switch">'+[...'qrbn'].map(t=>'<button data-p="'+t+'" title="'+types[t]+'">'+piece(t,game.turn(),s.theme)+'</button>').join('')+'</div>')
 document.querySelectorAll('[data-p]').forEach(el=>el.onclick=()=>{dialog.close();move(selected,sq,el.dataset.p)})
 }else if(m)move(selected,sq)
 else{selected=null;draw()}
 }}
let drag
board.onpointerdown=e=>{
 const sq=e.target.closest('button')?.dataset.sq
 if(!sq||!e.isPrimary||e.button||bot()||s.end||!live())return
 let own=game.get(sq)?.color===game.turn(),prior=selected
 if(own&&sq!==selected)choose(sq)
 drag={sq,own,prior,x:e.clientX,y:e.clientY}
 board.setPointerCapture(e.pointerId)
}
board.onpointermove=e=>{
 if(!drag?.own||!e.isPrimary)return
 if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){
 let el=$('[data-sq="'+drag.sq+'"] svg');if(!el)return
 let g=drag.ghost=el.cloneNode(true);g.classList.add('ghost');g.style.width=g.style.height=el.getBoundingClientRect().width+'px';el.style.opacity=.25;document.body.append(g)
 }
 if(drag.ghost){drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px'}
}
board.onpointerup=e=>{
 if(!drag||!e.isPrimary)return
 let {sq,own,prior,ghost}=drag;drag=null;ghost?.remove()
 let dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-sq]')?.dataset.sq
 if(dest&&(!own||dest!==sq||prior===sq&&!ghost))choose(dest)
 else draw()
}
board.onpointercancel=()=>{drag?.ghost?.remove();drag=null;draw()}
board.onclick=e=>{if(!e.detail)choose(e.target.closest('button').dataset.sq)}
function start(cpu,human,minutes){
 stop();dialog.close();game=new Chess();selected=hint=null;cursor=0;stamp=Date.now()
 s={...s,cpu,human,minutes,flip:cpu&&human==='b',moves:[],end:'',times:{w:minutes*60000,b:minutes*60000}}
 render();computer()
}
function setup(cpu){
 modal('New game','<div class="switch"><button id="m1">'+icon('bot')+'Computer</button><button id="m2">'+icon('users-round')+'Local 1v1</button></div><label id="side">Play as<select id="color"><option value="w">White</option><option value="b">Black</option><option value="r">Random</option></select></label><label>Clock<select id="clock">'+[0,1,3,5,10,15,30].map(t=>'<option value="'+t+'">'+(t?t+' minutes':'Unlimited')+'</option>').join('')+'</select></label>'+(s.moves.length?'Starting a game replaces the current game.':'')+'<button class="primary" id="start">Start game</button>')
 function mode(val){cpu=val;id('side').style.display=cpu?'flex':'none';id('m1').className=cpu?'on':'';id('m2').className=cpu?'':'on'}
 id('clock').value=s.minutes;id('color').value=s.human;mode(cpu)
 id('m1').onclick=()=>mode(true);id('m2').onclick=()=>mode(false)
 id('start').onclick=()=>start(cpu,id('color').value==='r'?(Math.random()<.5?'w':'b'):id('color').value,+id('clock').value)
}
id('new').onclick=()=>setup(s.cpu)
for(let mode of ['local','cpu'])id(mode).onclick=()=>s.moves.length||s.end?setup(mode==='cpu'):start(mode==='cpu','w',s.minutes)
id('level').oninput=e=>{s.level=+e.target.value;render()}
id('level').onchange=()=>{if(bot()){stop();computer()}}
id('sound').onclick=()=>{s.sound=!s.sound;render();beep()}
id('themes').onclick=()=>{
 modal('Choose a world','<div class="gallery">'+themes.map(([name],i)=>'<button aria-pressed="'+(i===s.theme)+'" class="'+(i===s.theme?'on':'')+'"><span class="sample">'+[...'nrpqbkkp'].map((t,j)=>'<span>'+([0,2,5,7].includes(j)?piece(t,j<4?'b':'w',i):'')+'</span>').join('')+'</span><span class="caption">'+name+(i===s.theme?icon('check'):'')+'</span></button>').join('')+'</div><div id="legend"></div>')
 document.querySelectorAll('.sample').forEach((sample,i)=>Array.from(sample.children).forEach((el,j)=>el.style.background=tile(i,(j+(j>>2))%2,j+8)))
 id('legend').innerHTML=Object.keys(types).map(t=>'<span>'+piece(t,'w',s.theme)+types[t]+'</span>').join('')
 document.querySelectorAll('.gallery button').forEach((el,i)=>el.onclick=()=>{s.theme=i;render();dialog.close()})
}
id('settings').onclick=()=>{
 modal('Settings',[['coords','Board coordinates'],['legal','Show legal moves'],['auto','Rotate after each local move']].map(([key,text])=>'<label>'+text+'<input type="checkbox" data-key="'+key+'" '+(s[key]?'checked':'')+'></label>').join('')+'<p>Use ← and → to review moves. Press F to flip the board. Timed games start after the first move.</p><small>Stockfish.js 17.1 Lite · <a href="licenses/Stockfish.txt">GPLv3</a> · <a href="https://github.com/nmrugg/stockfish.js/tree/602fd7e1a571a2be71f242942db90483731f2a1f">Source</a></small>')
 document.querySelectorAll('[data-key]').forEach(el=>el.onchange=()=>{s[el.dataset.key]=el.checked;render()})
}
function undo(){
 stop();selected=hint=null;s.end=''
 do{s.moves.pop();game.undo()}while(s.cpu&&s.moves.length&&game.turn()!==s.human)
 cursor=s.moves.length;s.times={...(s.moves.at(-1)?.times||{w:s.minutes*60000,b:s.minutes*60000})};stamp=Date.now()
 if(!s.cpu&&s.auto)s.flip=game.turn()==='b'
 render();computer()
}
function resign(){
 let c=s.cpu?s.human:game.turn()
 modal('Resign as '+names[c]+'?','<button class="primary" id="yes">Resign game</button>')
 id('yes').onclick=()=>finish(names[c==='w'?'b':'w']+' wins by resignation')
}
function flip(){s.flip=!s.flip;render()}
function btn(parent,key,title,fn){
 let el=document.createElement('button');el.title=title;el.id=title;el.innerHTML=icon(key)+(parent==='actions'?title:'');el.onclick=fn;$('.'+parent).append(el)
}
;[['undo-2','Undo',undo],['lightbulb','Hint',()=>search('hint')],['arrow-down-up','Flip',flip],['flag','Resign',resign]].forEach(a=>btn('actions',...a))
;[['chevrons-left','Beginning',()=>review(0)],['chevron-left','Previous',()=>review(cursor-1)],['chevron-right','Next',()=>review(cursor+1)],['chevrons-right','Latest',()=>review(s.moves.length)]].forEach(a=>btn('controls',...a))
document.onkeydown=e=>{
 if(dialog.open||e.target.tagName==='INPUT')return
 if(e.key==='ArrowLeft')id('Previous').click()
 if(e.key==='ArrowRight')id('Next').click()
 if(e.key==='f')flip()
}
id('save').onclick=()=>{
 let result=!s.end?'*':s.end.startsWith('White')?'1-0':s.end.startsWith('Black')?'0-1':'1/2-1/2'
 game.header('Event','Gambit','White',s.cpu&&s.human==='b'?'Stockfish':'White','Black',s.cpu&&s.human==='w'?'Stockfish':'Black','Result',result)
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([game.pgn()],{type:'application/x-chess-pgn'}));a.download='Gambit.pgn';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
render();computer()
