'use strict';
const Records=(()=>{
  // Keep dart unlocks and lifetime counters independent of the leaderboard.
  function remove(db,record,isBall){
    if(!db.ranks.includes(record))throw Error('Missing record');
    const ranks=db.ranks.filter(r=>r!==record);
    const next={...db,ranks};
    if(!isBall)next.inherited=Rules.unlocked(db);
    if(record.score===db.retiredBest)next.retiredBest=Math.max(db.pastDaily||0,...ranks.map(r=>r.score));
    return next;
  }
  function pack(db,legacy){
    function rows(data){
      return data.ranks.map(r=>[r.name,r.course,r.day,r.at,r.shots.map(s=>s.factor?[s.base,s.ring]:[s.base,s.bonus])])
    }
    return 'K3-'+JSON.stringify([db.names,db.course,db.skin,db.games,db.bulls,db.retiredBest,Rules.unlocked(db),rows(db),legacy?rows(legacy):[],db.pastDaily||0])
  }
  function check(valid){if(!valid)throw Error('Invalid data')}
  function number(n,max){check(Number.isSafeInteger(n)&&n>=0&&n<=max);return n}
  function name(s){check(typeof s==='string'&&s.length>0&&s.length<=8);return s}
  function unpack(value){
    const str=value.trim();
    check(str.startsWith('K3-')&&str.length<=50000);
    const [names,course,skin,games,bulls,best,unlocks,records,old,past]=JSON.parse(str.slice(3));
    check(Array.isArray(names)&&names.length===3&&Array.isArray(unlocks)&&unlocks.length===6);
    function rows(list,ball){
      check(Array.isArray(list)&&list.length<=60);
      return list.map(([who,c,day,at,values])=>{
        check(typeof day==='string'&&/^\d{8}$/.test(day)&&Array.isArray(values)&&values.length===10);
        number(at,1e14);number(c,2);
        const shots=values.map(([base,k],i)=>{
          if(ball){
            number(base,100);number(k,50);
            return {base,bonus:k,total:base*((i+1)%5?1:2)+k}
          }
          number(base,50);number(k,3);
          check(k>=1&&(base<=20||((base===25||base===50)&&k===1)));
          const factor=Rules.multipliers[i];
          return {base,ring:k,factor,total:base*k*factor}
        });
        return {name:name(who),course:c,day,at,shots,score:shots.reduce((v,s)=>v+s.total,0),bulls:shots.filter(s=>s.base===(ball?100:50)).length}
      })
    }
    return {names:names.map(name),course:number(course,2),skin:number(skin,5),games:number(games,1e8),bulls:number(bulls,1e9),
      retiredBest:number(best,1020),pastDaily:number(past,1020),inherited:unlocks.map(b=>b===true),ranks:rows(records,false),oldRows:rows(old,true)}
  }
  function merge(db,source){
    check(!db.migrated&&(source.games||source.oldRows.length));
    const data={...db,ranks:[...db.ranks,...source.ranks],migrated:true};
    if(!db.games)for(const k of ['names','course','skin'])data[k]=source[k];
    data.games+=source.games;data.bulls+=source.bulls;
    data.inherited=Rules.unlocked(db).map((ready,i)=>ready||source.inherited[i]);
    data.retiredBest=Math.max(db.retiredBest||0,source.retiredBest);
    data.pastDaily=Math.max(db.pastDaily||0,source.pastDaily);
    const day=Rules.dateKey();
    for(const r of data.ranks)if(r.course===2&&r.day!==day)data.pastDaily=Math.max(data.pastDaily,r.score);
    data.ranks=[...Rules.board(data,0),...Rules.board(data,1),...Rules.board(data,2,day)];
    if(source.oldRows.length)data.ballArchive={names:source.names,ranks:source.oldRows};
    return data
  }
  return {remove,pack,unpack,merge}
})();
