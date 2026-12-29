"use strict";
const Rules=(()=>{
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const courses=['ノーマル','むずかしい','日替わり'];
  const skinNames=['スカイ','トレイン','すいか','流れ星','レインボー','黄金の王冠'];
  const sectors=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
  const rings=[.10,.20,.52,.645,.88,1];
  const multipliers=[1,1,1,1,1,1,1,2,3,5];
  function newSave(old){
    const db={names:['けんちゃん','パパ','ママ'],course:0,skin:0,fx:.8,music:.5,games:0,bulls:0,ranks:[],retiredBest:0,inherited:[]};
    if(old){
      const best=c=>Math.max(0,...old.ranks.filter(p=>c==null||p.course===c).map(p=>p.score));
      db.inherited=[true,old.games>=1,old.bulls>=10,Math.max(old.retiredBest||0,best())>=1000,old.games>=20,best(1)>=1100];
      for(const k of ['names','course','skin','fx','music'])if(old[k]!=null)db[k]=old[k]
    }
    return db
  }
  function goals(db){
    const hard=Math.max(0,...db.ranks.filter(r=>r.course===1).map(r=>r.score));
    return [['最初のダーツ',1,1],['ゲーム完走',db.games,1],['ど真ん中',db.bulls,10],['ベスト得点',db.retiredBest,500],['ゲーム完走',db.games,20],['むずかしい',hard,600]];
  }
  function unlocked(db){return goals(db).map(([,v,need],i)=>!!db.inherited[i]||v>=need)}
  const pad=n=>('0'+n).slice(-2);
  function dateKey(now=new Date()){return ''+now.getFullYear()+pad(now.getMonth()+1)+pad(now.getDate())}
  function board(db,course,day){
    return db.ranks.filter(r=>r.course===course && (course!==2 || r.day===day))
    .sort((a,b)=>b.score-a.score||b.bulls-a.bulls||a.at-b.at).slice(0,20);
  }
  function saveRound(db,run){
    const before=unlocked(db);
    const old=board(db,run.course,run.day);
    const data=run.players.map((p,i)=>({
      name:p.name,score:p.score,bulls:p.shots.filter(q=>q.base===50).length,shots:p.shots,
      course:run.course,day:run.day,at:Date.now()+i
    }));
    db.bulls+=data.reduce((total,p)=>total+p.bulls,0);
    db.games+=data.length;
    db.ranks.push(...data);
    // Keep the daily high score even when it leaves today's board.
    for(const r of db.ranks)if(r.course===2&&r.day!==run.day)db.pastDaily=Math.max(db.pastDaily||0,r.score);
    db.retiredBest=Math.max(db.retiredBest||0,...db.ranks.map(r=>r.score));
    db.ranks=[...board(db,0),...board(db,1),...board(db,2,run.day)];
    const ranks=board(db,run.course,run.day);
    return {data,records:data.map(p=>({rank:ranks.indexOf(p)+1,record:p.score>(old[0]?.score||0)&&p.score===ranks[0].score})),awards:unlocked(db).map((yes,i)=>yes&&!before[i]?i:-1).filter(i=>i>=0)}
  }
  function match(names,course,day=dateKey()){
    return {course,day,players:names.map((name,i)=>({name,i,shots:[],score:0})),i:0}
  }
  function hit(x,y){
    const zone=rings.findIndex(r=>Math.hypot(x,y)<=r);
    const i=(Math.floor(Math.atan2(x,-y)*10/Math.PI+.5)+20)%20;
    return {base:zone<0?0:zone===0?50:zone===1?25:sectors[i],ring:zone===3?3:zone===5?2:1}
  }
  function score(p,{x,y}){
    const n=p.shots.length;
    if(n>=10||!Number.isFinite(x)||!Number.isFinite(y))throw Error("Invalid throw");
    const {base,ring}=hit(x,y),factor=multipliers[n];
    const shot={base,ring,factor,total:base*ring*factor,x,y};
    p.shots.push(shot);p.score+=shot.total;
    return shot
  }
  function advance(run){
    if(run.players.every(p=>p.shots.length===10))return 'finish';
    run.i=(run.i+1)%run.players.length;
    return run.players.length===1?'continue':'swap'
  }
  function makeScene(index,course,day,w,h){
    const narrow=w/h<1.04;
    const r=Math.min(h*(narrow?.227:.279),w*(narrow?.365:.228));
    const cx=w/2,cy=h*(narrow?.458:.387);
    const seed=(Math.imul(Number(day)+index*211,2654435761)>>>0)/4294967296;
    const speed=course===1?2.32+.064*index:course===2?1.42+seed*1.37:1.27+.04*index;
    const offset=course===2?seed*Math.PI*2:index*1.09;
    function height(time){return -1.075*Math.cos(speed*time+offset)}
    return {w,h,r,cx,cy,floor:h*.88,index,height,duration:.41,course}
  }
  function aim(dx,dy,s){
    if(-dy<clamp(s.h*.044,22,48))return null;
    return 1.63*dx/Math.hypot(dx,dy)
  }
  return {courses,skinNames,sectors,rings,multipliers,goals,unlocked,newSave,dateKey,board,saveRound,match,hit,score,advance,makeScene,aim,clamp}
})();
if(typeof module!=='undefined')module.exports=Rules;
