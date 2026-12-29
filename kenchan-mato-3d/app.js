"use strict";
(()=>{
const $=id=>document.getElementById(id), hide=(id,h=true)=>{$(id).hidden=h}, put=(id,v)=>{$(id).textContent=v};
const escapeText=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths={
  person:'<circle cx="24" cy="13.5" r="9.7"/><path d="M5 39Q5 25 19 24.5Q24 27 29 24.5Q43 25 43 39Q43 43 39 43H9Q5 43 5 39Z"/>',
  group:'<circle cx="7.5" cy="16" r="6.5"/><circle cx="40.5" cy="16" r="6.5"/><path d="M-2 34Q-2 22 9 24L14 25Q8 30 8 38H1Q-2 38-2 34M50 34Q50 22 39 24L34 25Q40 30 40 38H47Q50 38 50 34"/><circle cx="24" cy="13" r="8.5"/><path d="M11 39Q11 24 24 24Q37 24 37 39Q37 42 34 42H14Q11 42 11 39"/>',
  volume:'<path d="M4 17Q3 17 3 20V28Q3 31 6 31H12L23 40Q26 42 26 38V10Q26 6 23 8L12 17Z"/><path d="M32 16Q39 24 32 32M38 10Q51 24 38 38" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" fill="none"/>',
  mute:'<path d="M4 17H12L24 7V41L12 31H4Z"/><path d="M31 18L44 31M31 31L44 18" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
  pause:'<rect x="9" y="5" width="11" height="38" rx="3"/><rect x="28" y="5" width="11" height="38" rx="3"/>',
  close:'<path d="M8 8L40 40M8 40L40 8" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  crown:'<path d="M8 36L3 12L15.5 21L24 7L32.5 21L45 12L40 36Z" fill="#ffe139" stroke="#f59004" stroke-linejoin="round" stroke-width="2.5"/><path d="M9 35L6 20L13 27L16 23L24 31L32 23L35 27L43 20L39 35Z" fill="#ffac00"/><rect x="8" y="36" width="32" height="5" rx="2.5" fill="#ffdf22"/><circle cx="3.5" cy="12" r="3.4" fill="#ffe966"/><circle cx="44.5" cy="12" r="3.4" fill="#ffe966"/><circle cx="24" cy="7" r="3.8" fill="#ffe966"/><path d="M24 20L28 26L24 31L20 26" fill="#ee342e"/>',
  trophy:'<g stroke="#b55b02" stroke-width="2.1" stroke-linejoin="round"><path d="M10 9H2Q2 25 16 25M38 9H46Q46 25 32 25" fill="none" stroke="#f4a300" stroke-width="4"/><path fill="#ffad09" d="M21 25L26 25L28 35L34 38H14L20 35Z"/><path d="M9 4H39Q40 29 24 30Q8 29 9 4Z" fill="#ffcc10"/></g><path d="M13 7H18Q16 25 24 27Q13 25 13 7Z" fill="#fff28b"/><path d="M24 9L26 14L32 14L27 18L29 23L24 20L19 23L21 18L16 14L22 14Z" fill="#f68300"/><rect x="11" y="36" width="26" height="8" rx="2" fill="#8b4325"/><rect x="15" y="37" width="18" height="4" rx="1" fill="#ffd743"/>',
  dart:'<circle cx="21" cy="27" r="18" fill="#ff1645" stroke="#8e145c" stroke-width="2"/><circle cx="21" cy="27" r="12" fill="white"/><circle cx="21" cy="27" r="6" fill="#fd1754"/><path d="M21 27L39 9" stroke="#003783" stroke-width="4"/><path d="M32 16L32 9L40 1L41 8L48 8L39 16Z" fill="#099edf" stroke="#0348bb" stroke-linejoin="round" stroke-width="1.4"/>',
  book:'<path d="M2 11L23 6L46 11V42L24 39L2 42Z" stroke="#0746bd" stroke-width="3" stroke-linejoin="round" fill="#0080f1"/><path d="M5 7Q16 3 24 9Q32 3 43 7V36Q32 33 24 39Q16 33 5 36Z" stroke="#147deb" stroke-width="2" fill="#fff"/><path d="M24 9V39M9 15L18 16M9 21L18 22M9 27L18 28M30 16L39 15M30 22L39 21M30 28L39 27" stroke="#59a4e1" stroke-width="2.7" stroke-linecap="round"/>'
};
function svg(id){return '<svg viewBox="0 0 48 48" aria-hidden="true" fill="currentColor">'+iconPaths[id]+'</svg>'}
function ico(id){return '<i>'+svg(id)+'</i>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
const teams=['#45eaff','#ff7994','#56f4b7'],colors=['#087fe8','#e32a62','#008667'];
const key='ken-mato-darts-v2';
const githubURL='https://moracchi.github.io/kenchan-apps-simple/kenchan-mato-3d/';
const oldURL='https://kenchan-mato-3d.sinsypher.chatgpt.site/';
const previous=window.location?.origin===oldURL.slice(0,-1);
let selected,taps=0,tapStart=0,pendingImport;
let db=Rules.newSave(),stored=true,legacy=null,archive=false;
function read(key){
  const value=JSON.parse(localStorage.getItem(key));
  return value&&Array.isArray(value.ranks)&&Array.isArray(value.names)?value:null
}
try{
  legacy=read('ken-mato-3d-v1');
  db=Object.assign(Rules.newSave(legacy),read(key)||{});
  if(db.ballArchive)legacy=db.ballArchive;
}catch{stored=false}
function save(){
  try{localStorage.setItem(key,JSON.stringify(db));stored=true}catch{stored=false}
}
function best(){return Math.max(db.retiredBest||0,...db.ranks.map(r=>r.score))}
const sound=soundKit(db),canvas=$('arena'),ctx=canvas.getContext('2d',{alpha:true});
let run=null,frame=null,dialog='',config=null,report=null,viewCourse=0,dayView,returnPage='',prevDialog,toastClock;
let pointer=null,raf=0,lastTime=0,returnFocus=null;
function current(){return run.players[run.i]}
function musicIcons(){document.querySelectorAll('.snd i').forEach(el=>el.innerHTML=svg(db.music||db.fx?'volume':'mute'))}
function toast(s){
  put('toast',s);hide('toast',false);clearTimeout(toastClock);toastClock=setTimeout(()=>hide('toast'),2350)
}
function decorate(){
  const spots=[[21,18],[79,41],[27,48],[69,10],[32,11],[76,22],[16,37],[62,52],[84,34],[22,56],[30,26],[74,54],[14,27],[24,34],[77,15],[20,46],[80,29],[28,13],[73,45],[68,51]];
  $('sparkles').innerHTML=spots.map(([x,y],i)=>{
    const conf=i>9,k=conf?.73:1.65+(i%4)*.44;
    return '<i class="'+(conf?'confetti':'')+'" style="left:'+x+'%;top:'+y+'%;width:'+k+'vmin;height:'+(conf?k*1.85:k*1.2)+'vmin;animation-delay:-'+(.53*i)+'s;'+(conf?'background:'+['#ffe11a','#ff5665','#82ffe5','#ff991c'][i%4]:'')+'"></i>'
  }).join('')
}
function btn(act,text,cls='blue'){return '<button data-action="'+act+'" class="action '+cls+'">'+text+'</button>'}
function row(...buttons){return '<div class="btnrow">'+buttons.join('')+'</div>'}
function tabs(words,index,cmd){
  return '<div class="tabs">'+words.map((w,i)=>'<button data-action="'+cmd+'" data-index="'+i+'" class="'+(index===i?'on':'')+'" aria-pressed="'+(index===i)+'">'+w+'</button>').join('')+'</div>'
}
function panel(kind,title,body,wide=false,closable=true){
  if(!dialog)returnFocus=document.activeElement;
  dialog=kind;cancelAim();cancelAnimationFrame(raf);sound.volume(!!run&&!report);hide('shade',false);
  $('home').inert=true;$('field').inert=true;
  const el=$('dialog');el.className=wide?'wide':'';
  el.innerHTML='<header><h2 id="dialogTitle">'+title+'</h2>'+(closable?'<button class="close" data-action="close" aria-label="とじる">'+ico('close')+'</button>':'')+'</header><div class="sheet">'+body+'</div>';
  el.querySelector('.sheet').scrollTop=0;
  if(el.querySelector('.close'))el.querySelector('.close').focus({preventScroll:true});
}
function dismiss(){
  dialog='';hide('shade');$('dialog').innerHTML='';$('home').inert=false;$('field').inert=false;
  if(returnFocus&&returnFocus.isConnected)returnFocus.focus({preventScroll:true});
  sound.volume();if(frame&&!report)playLoop()
}
function home(){
  cancelAnimationFrame(raf);run=frame=report=null;dismiss();hide('field');hide('home',false);put('best',best().toLocaleString());musicIcons()
}
function close(){
  if(dialog==='exit'||(dialog==='audio'&&prevDialog==='pause')||(dialog==='help'&&prevDialog==='pause'))return pause();
  if(dialog==='erase')return detail(selected,false);
  if(dialog==='detail'||dialog==='transfer'||dialog==='confirmImport')return leaderboard();
  if(dialog==='postDetail')return results();
  if(dialog==='rank'||dialog==='balls'){if(returnPage==='result')return results()}
  if(dialog==='result')return;
  dismiss()
}
function setup(multi){
  config={count:multi?3:1,names:db.names.slice(),course:db.course};setupForm()
}
function setupForm(){
  const c=config.course,n=config.count;
  const players=config.names.slice(0,n).map((name,i)=>'<label><span class="playerId" style="background:'+colors[i]+'">'+(i+1)+'P</span><input autocomplete="off" inputmode="text" maxlength="8" aria-label="'+(i+1)+'人目の名前" data-name="'+i+'" value="'+escapeText(name)+'" placeholder="なまえ"></label>').join('');
  const courses=['照準はゆっくり。ねらった点数を見ながら投げよう！','照準が高速に！ 得点のヒントなしで挑戦。','照準の速さが毎日変わるよ。ランキングも毎日更新！'];
  panel('setup',n===1?'ひとりで挑戦':'みんなで対戦',
    (n>1?tabs(['2人で','3人で'],n-2,'count'):'')+
    '<span class="subtitle">'+(n>1?'なまえを決めよう ・ 1人10投、1投ずつ交代':'なまえを決めよう')+'</span>'+players+
    '<span class="subtitle">コースをえらぼう</span>'+tabs(Rules.courses,c,'course')+
    '<p class="smallnote">'+courses[c]+'</p>'+row(btn('start','スタート！','yellow')))
}
function newGame(){
  const count=config.count;
  db.names=config.names.map((s,i)=>s.trim().slice(0,8)||['けんちゃん','パパ','ママ'][i]);db.course=config.course;
  save();run=Rules.match(db.names.slice(0,count),config.course);
  report=null;frame=null;dismiss();hide('home');hide('field',false);startShot();sound.gold()
}
function soundPanel(){
  panel('audio','音の設定',['music','fx'].map((k,i)=>'<div class="soundrow"><label for="slider-'+k+'">'+(i?'効果音':'BGM')+'</label><input type="range" min="0" max="100" value="'+Math.round(db[k]*100)+'" id="slider-'+k+'" data-volume="'+k+'"><button data-action="'+k+'">'+(db[k]?'オン':'オフ')+'</button></div>').join('')+row(btn('close','決定')))
}
function pause(){
  panel('pause','ひとやすみ','<p>'+escapeText(current().name)+'　'+(frame.s.index+1)+'投目　'+current().score+' 点</p>'+row(btn('resume','つづける','yellow'))+row(btn('help','あそびかた'),btn('audio','音の設定'))+row('<button class="linkbtn" data-action="exit">ゲームをやめる</button>'))
}
function rules(){
  panel('help',ico('book')+'あそびかた',
    '<div class="guide"><img alt="ダーツの的" src="'+Painter.face(false).toDataURL()+'"><div>'+
    '<p><b>① 角度で左右をねらおう</b><br>画面の下から上にフリック！ 右に投げたいときは右ななめに。</p>'+
    '<p><b>② 指をはなすと高さが決まるよ</b><br>上下する照準を見て、ねらった高さではなそう。指をもどすとキャンセル。</p></div></div>'+
    '<div class="rings"><span class="ring2">外輪 ×2</span><span class="ring3">内輪 ×3</span><span class="ivory">緑の中心 25</span><span class="gold">赤の中心 50</span></div>'+
    '<p>赤と緑の細いリングは、その区画の数字が2倍・3倍！</p>'+
    '<div class="guideLine"><span>8投目 ×2</span><span>9投目 ×3</span><span>10投目 ×5</span></div>'+
    '<p class="note">最後に20のトリプルで 20 × 3 × 5 ＝ 300点！<br>1人10投、1投ずつ交代。満点は1,020点。</p>'+row(btn('close','わかった！','yellow')),true)
}
function balls(){
  const goals=Rules.goals(db),ready=Rules.unlocked(db);
  const cards=Rules.skinNames.map((name,i)=>{
    const [label,now,need]=goals[i];
    const text=ready[i]?(i===db.skin?'使用中':'えらぶ'):(label+'<br>'+now+' / '+need+(i===2?'回':i===3||i===5?'点':'回'));
    return '<button class="skin '+(i===db.skin?'selected':'')+'" data-action="skin" data-index="'+i+'" '+(ready[i]?'':'disabled')+'><img src="'+Painter.skin(i).toDataURL()+'" alt="">'+name+'<'+(ready[i]?'strong':'span')+'>'+text+'</'+(ready[i]?'strong':'span')+'></button>'
  });
  panel('balls',ico('dart')+'ダーツコレクション','<div class="statline"><span>ゲーム完走　'+db.games+'回</span><span>ど真ん中　'+db.bulls+'回</span></div><div class="skins">'+cards.join('')+'</div><p class="smallnote">この端末のみんなで集めよう。どの矢も飛び方は同じだよ。</p>'+row(btn('close','決定')),true)
}
function scoreRow(p,label,act,index,cls='',tail=''){
  const bits='<span class="medal">'+label+'</span><span class="namebox">'+escapeText(p.name)+'</span><strong class="num">'+p.score.toLocaleString()+'</strong><span class="date">'+tail+'</span>';
  return act?'<button class="row '+cls+'" data-action="'+act+'" data-index="'+index+'">'+bits+'</button>':'<div class="row '+cls+'">'+bits+'</div>'
}
function ranked(){
  if(!archive)return Rules.board(db,viewCourse,dayView);
  const day=legacy.ranks.find(r=>r.course===2)?.day||dayView;
  return Rules.board(legacy,viewCourse,day);
}
function leaderboard(){
  const arr=ranked(),day=arr[0]?.day||dayView;
  const list=arr.map((p,i)=>scoreRow(p,(i+1)+'位','detail',i,i===0?'first':'',Number(p.day.slice(4,6))+'/'+Number(p.day.slice(6)))).join('');
  const switcher=legacy?.ranks.length?'<button class="linkbtn" data-action="archive">'+(archive?'ダーツの記録にもどる':'前のボール版の記録を見る')+'</button>':'';
  panel('rank',ico('trophy')+(archive?'ボール版の記録':'ランキング'),tabs(Rules.courses,viewCourse,'viewCourse')+
    '<p class="smallnote">'+(viewCourse===2?day.slice(4,6)+'月'+day.slice(6)+'日 ・ ':'')+'このブラウザの上位20記録</p>'+switcher+
    (list?'<div class="list">'+list+'</div><p class="smallnote">タップで1投ずつの点数を表示。同点なら、ど真ん中の回数順。</p>':'<p class="note">'+(archive?'記録はありません。':'まだ記録がないよ。<br>10投して最初の記録を作ろう！')+'</p>')+row(btn('close','もどる','light'))+
    (!report&&!archive&&!db.migrated?row('<button class="linkbtn transfer" data-action="transfer">'+(previous?'GitHub版へ記録を移す':'前のサイトから記録を引き継ぐ')+'</button>'):''))

}
function formula(s){return !s.base?'ミス':s.base+(s.ring>1?'×'+s.ring:'')+(s.factor>1?'×'+s.factor:'')}
function breakdown(p){
  return '<div class="ballscores">'+p.shots.map((s,i)=>{
    const old=!s.factor;
    const cls=old?(s.base===100?'gold':s.base?'single':'miss'):s.base===50?'gold':s.ring===3?'ring3':s.ring===2?'ring2':s.base===25?'ivory':s.base?'single':'miss';
    const extra=old?(s.bonus?'＋'+s.bonus+' 込み':s.base?'的 '+s.base:'ミス'):formula(s);
    return '<div class="'+cls+(s.factor>1?' bonus':'')+'"><small>'+(i+1)+(old?'球':'投')+'</small><b>'+s.total+'</b><small>'+extra+'</small></div>'
  }).join('')+'</div>'
}
function detail(p,fromResults){
  selected=fromResults?null:p;taps=0;
  const total=p.score.toLocaleString()+'<small> 点</small>';
  const points=fromResults?'<div class="total num">'+total+'</div>':'<button type="button" class="total num scoreTap" data-action="tapScore">'+total+'</button>';
  panel(fromResults?'postDetail':'detail',escapeText(p.name)+'の記録','<small>'+(!p.shots[0].factor?'ボール版 ・ ':'')+Rules.courses[p.course]+'　'+p.day.slice(0,4)+'/'+p.day.slice(4,6)+'/'+p.day.slice(6)+'</small>'+points+'<p>ど真ん中 '+p.bulls+' 回 ・ 命中 '+p.shots.filter(q=>q.base).length+' / 10</p>'+breakdown(p)+row(btn('close','もどる')))
}
function tapScore(){
  if(dialog!=='detail'||!selected)return;
  const now=performance.now();
  if(!taps||now-tapStart>4000){taps=0;tapStart=now}
  if(++taps!==5)return;
  const p=selected;
  panel('erase','この記録を消す？',
    '<div class="eraseInfo">'+(archive?'ボール版 ・ ':'')+Rules.courses[p.course]+'　'+(ranked().indexOf(p)+1)+'位'+
    '<b>'+escapeText(p.name)+'　'+p.score.toLocaleString()+' 点</b>'+p.day.slice(0,4)+'/'+p.day.slice(4,6)+'/'+p.day.slice(6)+'</div>'+
    '<p>この1件だけ消します。元には戻せません。</p><p class="smallnote">集めたダーツや完走回数は残ります。</p>'+
    row(btn('close','やめる'),btn('erase','消す','danger')))
}
function commitLocal(data,ball=false){
  const storageKey=ball?'ken-mato-3d-v1':key;
  try{
    localStorage.setItem(storageKey,JSON.stringify(data));
    if(ball)legacy=data;
    else{
      Object.assign(db,data);
      if(data.ballArchive)legacy=data.ballArchive;
      stored=true;put('best',best().toLocaleString())
    }
    return true
  }catch{toast('保存できませんでした。空き容量を確認してください。');return false}
}
function erase(){
  if(dialog!=='erase'||!selected||!ranked().includes(selected))return;
  const next=Records.remove(archive?legacy:db,selected,archive);
  if(archive&&db.ballArchive){
    if(!commitLocal({...db,ballArchive:next}))return
  }else if(!commitLocal(next,archive))return;
  if(report&&!archive){
    const list=Rules.board(db,run.course,run.day);
    report.data.forEach((r,i)=>{
      report.records[i].rank=list.indexOf(r)+1;
      if(!report.records[i].rank)report.records[i].record=false;
    })
  }
  selected=null;
  if(!legacy?.ranks.length)archive=false;
  leaderboard();toast('記録を1件消しました')
}
function transfer(){
  const area='<textarea id="code" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="50000" aria-label="引き継ぎコード" ';
  if(previous){
    if(!db.games&&!legacy?.ranks.length){toast('このブラウザには移す記録がありません');return}
    panel('transfer','GitHub版へ記録を移す','<p>① 記録をコピーして、② 新しいページを開こう。</p>'+
      '<p class="smallnote">名前と記録を含むので、コードは人に見せないでね。ここにも記録は残ります。</p>'+
      area+'readonly></textarea>'+row(btn('copy','① 記録をコピー','yellow'))+row(btn('move','② GitHub版を開く')));
    $('code').value=Records.pack(db,legacy)
  }else if(!db.migrated){
    panel('transfer','記録の引き継ぎ','<p>前のサイトでコピーしたコードを、下の枠に貼り付けてね。</p>'+
      area+'placeholder="ここを長押ししてペースト"></textarea>'+row(btn('readCode','記録を確認','yellow'))+
      row('<button class="linkbtn transfer" data-action="previous">前のサイトで記録をコピーする</button>'))
  }
}
async function copyCode(){
  const el=$('code');
  try{await navigator.clipboard.writeText(el.value);toast('コピーしました！ ②を押してね')}
  catch{el.focus();el.select();el.setSelectionRange(0,el.value.length);toast('選んだコードを手動でコピーしてください')}
}
function readCode(){
  try{
    const imported=Records.unpack($('code').value);
    pendingImport=Records.merge(db,imported);
    panel('confirmImport','記録を引き継ぐ？','<div class="eraseInfo">ゲーム完走 '+imported.games+' 回<b>ベスト '+imported.retiredBest+' 点</b></div>'+
     '<p>今の記録と合わせて、コースごとに上位20件を残します。日替わりは今日の分だけです。</p><p class="smallnote">引き継ぎはこのブラウザで1回だけです。</p>'+
     row(btn('close','やめる','light'),btn('import','引き継ぐ','yellow')))
  }catch{toast('コードをもう一度確認してね')}
}
function celebrate(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const wrap=document.createElement('div');wrap.className='celebrate';wrap.setAttribute('aria-hidden','true');
  for(let i=0;i<60;i++){
    const e=document.createElement('i');
    e.style.cssText='left:'+Math.random()*100+'%;background:'+['#ffd400','#fb4144','#00ccff','#fbeb5e','#7d57ff','#00dfb0'][i%6]+';animation-delay:'+Math.random()*.9+'s;animation-duration:'+(1.25+Math.random()*.95)+'s;--drift:'+(Math.random()-.5)*28+'vw;';
    wrap.appendChild(e)
  }
  $('game').appendChild(wrap);setTimeout(()=>wrap.remove(),3300);
}
function results(){
  const solo=run.players.length===1, {data,records,awards}=report;
  const sorted=data.map((p,i)=>({...p,i})).sort((a,b)=>b.score-a.score);
  const win=sorted.filter(p=>p.score===sorted[0].score);
  const title=solo?'10投の結果':win.length===1?escapeText(win[0].name)+'の勝ち！':'同点優勝！';
  const list=sorted.map(p=>{
    const rank=sorted.findIndex(q=>q.score===p.score)+1;
    return scoreRow(p,rank+'位','postDetail',p.i,rank===1?'first':'','的中 '+p.shots.filter(s=>s.base).length+'投')
  }).join('');
  const rec=records[sorted[0].i];
  const status=rec.record?'コース新記録！':rec.rank?'ランキング '+rec.rank+' 位':'';
  const summary=solo?'<div class="total num">'+data[0].score.toLocaleString()+'<small> 点</small></div><p class="smallnote">'+escapeText(data[0].name)+'　ど真ん中 '+data[0].bulls+' 回</p>'+breakdown(data[0]):'<div class="list">'+list+'</div><p class="smallnote">タップすると、投げた10投を見られるよ。</p>';
  panel('result',ico('trophy')+title,(status?'<div class="ribbon">'+status+'</div>':'')+'<div class="smallnote">'+Rules.courses[run.course]+'</div>'+summary+
   (awards.length?'<button class="prize" data-action="balls"><img alt="" src="'+Painter.skin(awards[0]).toDataURL()+'">新しいダーツをゲット！'+(awards.length>1?' ×'+awards.length:'')+'</button>':'')+
   (!stored?'<p class="note">記録はこの画面を閉じると消えます。</p>':'')+row(btn('rank','ランキング'),btn('again','もう一度！','yellow'))+row('<button class="linkbtn" data-action="home">タイトルへ</button>'),true,false)
}

function size(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  const ratio=Math.min(2,window.devicePixelRatio||1,Math.sqrt(2850000/(w*h)));
  if(canvas.width!==Math.round(w*ratio))canvas.width=Math.round(w*ratio);
  if(canvas.height!==Math.round(h*ratio))canvas.height=Math.round(h*ratio);
  ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  return {w,h}
}
function updateHud(){
  const p=current(),idx=frame.s.index,factor=Rules.multipliers[idx];
  put('shot',idx+1);put('tag',Rules.courses[run.course]);
  $('dots').innerHTML=Rules.multipliers.map((m,i)=>'<i class="'+(i===idx?'now':i<idx?'done':m>1?'hot':'')+'"></i>').join('');
  const solo=run.players.length===1;
  const bestScore=Rules.board(db,run.course,run.day)[0]?.score||0;
  $('standings').innerHTML=run.players.map(q=>{
    const last=q.shots[q.shots.length-1];
    return '<div class="runner '+(q===p?'active':'')+'" style="--team:'+teams[q.i]+'"><div class="identity"><i>'+(q.i+1)+'P</i><span>'+escapeText(q.name)+'</span></div><strong>'+q.score.toLocaleString()+'</strong><small>点'+(last?'　+'+last.total:'')+'</small></div>'
  }).join('')+(solo?'<div class="soloBest">'+ico('crown')+' ベスト <b>'+bestScore.toLocaleString()+'</b></div>':'');
  $('rate').innerHTML='<div class="rbox '+(factor>1?'hot':'')+'"><div><b>'+(idx===9?'ラストチャンス':factor>1?'逆転チャンス':'今回の倍率')+'</b><strong>×'+factor+'</strong></div>'+
    Rules.multipliers.slice(7).map((m,i)=>'<p class="'+(i+7===idx?'on':'')+'">'+(i+8)+'投目 <em>×'+m+'</em></p>').join('')+'</div>';
  $('turnName').innerHTML='<small>'+(solo?'プレイヤー':(p.i+1)+'P ・ いま投げる人')+'</small><b style="--team:'+teams[p.i]+'">'+escapeText(p.name)+'</b>';
}
function defaultQuick(){
  const idx=frame.s.index,p=current(),limit=Rules.multipliers[idx]*60;
  const diff=Math.max(...run.players.map(q=>q.score))-p.score;
  if(diff>0)return diff<limit?'逆転まで<b>あと '+(diff+1)+' 点</b>':diff===limit?'同点まで<b>あと '+diff+' 点</b>':'トップと<b>'+diff+' 点差</b>';
  return idx>=7?'この1投で<b>最大 '+limit+' 点</b>':'外のリング ×2<br>内のリング ×3'
}
function quick(html){
  if(frame.quick!==html){frame.quick=html;$('quick').innerHTML=html}
}
function hint(){
  const f=frame;
  let words='';
  if(f.mode==='ready')words='上にフリック！<small>角度で左右、タイミングで高さ</small>';
  if(f.mode==='aim')words=f.aimX==null?'上にすべらせよう<small>もどすとキャンセル</small>':'<strong>はなして投げる！</strong><small>照準の高さで決まるよ</small>';
  $('hint').innerHTML=words;
  if(f.mode==='flight'||f.mode==='impact')quick('');
  else if(f.aimX==null||run.course===1)quick(defaultQuick());
}
function renderBoard(s){
  const mat=$('board'),side=Math.min(1500,Math.ceil(s.r*3*canvas.width/s.w));
  const key=[s.w,s.h,s.index>=7,side].join(',');
  if(mat.dataset.layout===key)return;
  mat.dataset.layout=key;
  mat.width=mat.height=side;
  mat.style.width=mat.style.height=s.r*3+'px';
  mat.style.left=s.cx-1.5*s.r+'px';mat.style.top=s.cy-1.5*s.r+'px';
  const c=mat.getContext('2d'),k=side/(3*s.r);
  c.setTransform(k,0,0,k,0,0);
  Painter.board(c,s);
}
function startShot(){
  const {w,h}=size(),idx=current().shots.length;
  const s=Rules.makeScene(idx,run.course,run.day,w,h);
  frame={mode:'ready',s,time:0,age:0,dest:null,aimX:null,shot:null};
  renderBoard(s);updateHud();hide('impact');hint();
  if(idx>=7)sound.gold();else if(run.players.length>1)sound.select();
  Painter.render(ctx,frame,db.skin);playLoop()
}
function impact(){
  const f=frame,p=current();
  f.mode='impact';f.age=0;
  const bestOther=Math.max(0,...run.players.filter(q=>q!==p).map(q=>q.score)),behind=p.score<bestOther;
  const shot=f.shot=Rules.score(p,f.dest);
  const lead=behind&&p.score>bestOther;
  sound.score(shot,lead);updateHud();
  const title=shot.base===50?'ど真ん中！':shot.base===25?'ブル！':shot.ring===3?'トリプル！':shot.ring===2?'ダブル！':shot.base?'ヒット！':'おしい！';
  $('impact').innerHTML=(lead?'<em>逆転！ </em>':'')+title+'<b>+'+shot.total+'</b>'+(shot.base&&(shot.factor>1||shot.ring>1)?'<small>'+formula(shot)+' ＝ '+shot.total+' 点</small>':'');
  hide('impact',false)
}
function next(){
  hide('impact');
  if(Rules.advance(run)!=='finish'){startShot();return}
  report=Rules.saveRound(db,run);save();
  sound.finish(report.records.some(r=>r.record)||run.players.length>1);
  results();celebrate()
}
function playLoop(){
  cancelAnimationFrame(raf);lastTime=performance.now();raf=requestAnimationFrame(tick)
}
function tick(now){
  if(!frame||dialog||document.hidden||report)return;
  const dt=Math.min(.1,Math.max(0,(now-lastTime)/1000));lastTime=now;
  const f=frame;
  f.age+=dt;
  if(f.mode==='ready'||f.mode==='aim'){
    f.time+=dt;
    if(f.aimX!=null&&run.course!==1){
      const shot=Rules.hit(f.aimX,f.s.height(f.time));
      shot.factor=Rules.multipliers[f.s.index];
      quick(shot.base?formula(shot)+'<b>'+shot.base*shot.ring*shot.factor+' 点</b>':'的の外')
    }
  }else if(f.mode==='flight'&&f.age>=f.s.duration){
    impact()
  }else if(f.mode==='impact'&&f.age>=(f.shot.ring>1||f.shot.base>=25||f.shot.factor>1?1.24:.96)){next();return}
  Painter.render(ctx,f,db.skin);raf=requestAnimationFrame(tick)
}
function cancelAim(){
  pointer=null;
  if(frame&&frame.mode==='aim'){
    frame.mode='ready';frame.aimX=null;hint()
  }
}
function aim(e){
  const f=frame,was=f.aimX!=null;
  f.aimX=Rules.aim(e.clientX-pointer.x,e.clientY-pointer.y,f.s);
  if(was!==(f.aimX!=null))hint()
}
canvas.addEventListener('pointerdown',e=>{
  if(!frame||dialog||frame.mode!=='ready'||pointer||e.button!==0)return;
  e.preventDefault();sound.wake();
  if(e.clientY<frame.s.h*.55){put('hint','画面の下から上にフリック！');return}
  if(canvas.setPointerCapture)canvas.setPointerCapture(e.pointerId);
  pointer={x:e.clientX,y:e.clientY,id:e.pointerId};
  frame.mode='aim';frame.aimX=null;hint();sound.select()
});
canvas.addEventListener('pointermove',e=>{if(pointer&&pointer.id===e.pointerId)aim(e)});
canvas.addEventListener('pointerup',e=>{
  if(!pointer||e.pointerId!==pointer.id)return;
  aim(e);pointer=null;
  if(frame.aimX==null){cancelAim();return}
  frame.dest={x:frame.aimX,y:frame.s.height(frame.time)};
  frame.mode='flight';frame.age=0;hint();sound.launch()
});
for(const type of ['pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(pointer&&pointer.id===e.pointerId)cancelAim()});
function resize(){
  if(!frame||report)return;
  if(frame.s.w===canvas.clientWidth&&frame.s.h===canvas.clientHeight)return;
  cancelAim();const {w,h}=size();if(!w||!h)return;
  frame.s=Rules.makeScene(frame.s.index,run.course,run.day,w,h);
  renderBoard(frame.s);Painter.render(ctx,frame,db.skin)
}

// Keep a second tab from restoring deleted records or overwriting an import.
function refreshRecords(){
  try{
    const saved=read(key);
    if(saved&&JSON.stringify(saved)!==JSON.stringify(db)){
      const settings={music:db.music,fx:db.fx,course:db.course,names:db.names,skin:db.skin};
      Object.assign(db,saved,run?settings:{});
      put('best',best().toLocaleString());musicIcons()
    }
    legacy=db.ballArchive||read('ken-mato-3d-v1');
    if(!legacy?.ranks.length)archive=false;
    if(['rank','detail','erase','transfer','confirmImport'].includes(dialog)){
      selected=pendingImport=null;leaderboard();toast('ほかの画面で記録が変わりました')
    }
  }catch{}
}
window.addEventListener('storage',e=>{if(e.key===key||e.key==='ken-mato-3d-v1')refreshRecords()});
window.addEventListener('pageshow',e=>{if(e.persisted)refreshRecords()});
window.addEventListener('resize',resize);
if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    if(run&&!dialog)pause();
    sound.silence()
  }else if(run&&!dialog)playLoop()
});
window.addEventListener('pagehide',()=>{if(run&&!dialog)pause();sound.silence()});
document.addEventListener('input',e=>{
  const el=e.target,field=el.dataset;
  if(field.name!==undefined)config.names[+field.name]=el.value;
  if(field.volume){
    db[field.volume]=+el.value/100;sound.volume(!!run);save();musicIcons();
    el.nextElementSibling.textContent=Number(el.value)?'オン':'オフ';
  }
});
document.addEventListener('change',e=>{if(e.target.dataset.volume==='fx')sound.pop()});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(dialog)close();else if(frame)pause()
  }
});
document.addEventListener('click',e=>{
  let el=e.target.closest('button');
  if(!el||el.disabled){if(e.target===$('shade')&&dialog)close();return}
  const act=el.dataset.action,i=+el.dataset.index;
  sound.wake();
  if(act!=='start'&&act!=='again')sound.pop();
  switch(act){
    case 'tapScore':tapScore();break;
    case 'erase':erase();break;
    case 'transfer':transfer();break;
    case 'copy':copyCode();break;
    case 'move':window.location.assign(githubURL+'#transfer');break;
    case 'previous':window.location.assign(oldURL+'#transfer');break;
    case 'readCode':readCode();break;
    case 'import':
      if(dialog==='confirmImport'&&pendingImport&&!db.migrated&&commitLocal(pendingImport)){
        pendingImport=null;viewCourse=db.course;leaderboard();toast('記録を引き継ぎました！')
      }
      break;
    case 'solo':setup(false);break;
    case 'multi':setup(true);break;
    case 'count':config.count=i+2;setupForm();break;
    case 'course':config.course=i;setupForm();break;
    case 'start':case 'again':newGame();break;
    case 'close':close();break;
    case 'resume':dismiss();break;
    case 'home':home();break;
    case 'pause':pause();break;
    case 'exit':panel('exit','ゲームをやめる？','<p>今回の途中の記録は残らないよ。</p>'+row(btn('home','やめる','danger'),btn('resume','つづける')));break;
    case 'audio':prevDialog=dialog;soundPanel();break;
    case 'music':case 'fx':db[act]=db[act]?0:act==='fx'?.8:.5;save();sound.volume(!!run);musicIcons();soundPanel();if(act==='fx')sound.pop();break;
    case 'help':prevDialog=dialog;rules();break;
    case 'archive':archive=!archive;leaderboard();break;
    case 'rank':archive=false;returnPage=dialog;viewCourse=report?run.course:db.course;dayView=report?run.day:Rules.dateKey();leaderboard();break;
    case 'viewCourse':viewCourse=i;leaderboard();break;
    case 'detail':detail(ranked()[i],false);break;
    case 'postDetail':detail(report.data[i],true);break;
    case 'balls':returnPage=dialog;balls();break;
    case 'skin':if(Rules.unlocked(db)[i]){db.skin=i;save();balls()}break;

  }
});
decorate();home();
if(window.location?.hash==='#transfer'){
  history.replaceState(null,'',window.location.pathname);
  dayView=Rules.dateKey();viewCourse=db.course;
  if(db.migrated)toast('すでに引き継ぎ済みです');else transfer()
}
if(!stored)toast('このブラウザでは、記録は一時保存になります。');
})();
