"use strict";
// Web Audio buffers are primed on a gesture. The effects are synthesized at impact time.
function soundKit(settings){
  let ctx,bgm,sfx,source,noise,loadStarted=false;
  function wake(){
    try{
      if(!ctx){
        const AudioCtor=window.AudioContext||window.webkitAudioContext;
        if(!AudioCtor)return;
        ctx=new AudioCtor();
        bgm=ctx.createGain();sfx=ctx.createGain();
        const limiter=ctx.createDynamicsCompressor();
        limiter.threshold.value=-12;limiter.ratio.value=4;
        bgm.connect(limiter);sfx.connect(limiter);limiter.connect(ctx.destination);
        noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
        const wave=noise.getChannelData(0);
        for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1;
        volume();
      }
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      if(!loadStarted){
        loadStarted=true;
        fetch('park.mp3').then(r=>r.arrayBuffer()).then(a=>{
          ctx.decodeAudioData(a,buffer=>{
            source=ctx.createBufferSource();source.buffer=buffer;
            source.loop=true;source.loopEnd=Math.min(32,buffer.duration);
            source.connect(bgm);source.start();
          },()=>{loadStarted=false});
        }).catch(()=>{loadStarted=false});
      }
    }catch(e){}
  }
  function volume(duck=false){
    if(!ctx)return;
    sfx.gain.setTargetAtTime(settings.fx*.66,ctx.currentTime,.025);
    bgm.gain.setTargetAtTime(settings.music*(duck?.15:.52),ctx.currentTime,.065);
  }
  function chirp(a,b,d,v=0.3,delay=0,wave='sine',rise=.005){
    if(!ctx||settings.fx===0)return;
    const t=ctx.currentTime+delay,osc=ctx.createOscillator(),g=ctx.createGain();
    osc.type=wave;
    osc.frequency.setValueAtTime(a,t);osc.frequency.exponentialRampToValueAtTime(b,t+d);
    g.gain.setValueAtTime(.0001,t);
    g.gain.exponentialRampToValueAtTime(v,t+rise);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    osc.connect(g);g.connect(sfx);osc.start(t);osc.stop(t+d+.02);
  }
  function air(a,b,d,v=.6,delay=0,rise=.01,q=1){
    if(!ctx||!noise||settings.fx===0)return;
    const n=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter(),t=ctx.currentTime+delay;
    n.buffer=noise;n.loop=true;f.type='bandpass';f.Q.value=q;
    f.frequency.setValueAtTime(a,t);f.frequency.exponentialRampToValueAtTime(b,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+rise);g.gain.exponentialRampToValueAtTime(.0001,t+d);
    n.connect(f);f.connect(g);g.connect(sfx);n.start(t);n.stop(t+d+.02)
  }
  function ping(f,v,delay=0){
    chirp(f,f,.58,v,delay);chirp(f*2.007,f*2,.26,v*.44,delay);
    chirp(f*3.98,f*3.96,.135,v*.16,delay);
  }
  function pop(){chirp(400,930,.112,.28,0,'sine');chirp(920,1020,.14,.1,.035)}
  function select(){chirp(280,680,.09,.18)}
  function launch(){
    air(480,3100,.35,.65,0,.075,.94);air(1300,140,.38,.42,.075,.04);
    chirp(193,44,.24,.37);chirp(475,135,.3,.075,.03);
  }
  function score(shot,lead){
    if(!shot.base){
      air(800,110,.36,.53);chirp(136,43,.19,.45);
      chirp(293,108,.53,.15,.12,'triangle');return
    }
    air(4800,240,.21,.9,0,.003,.73);chirp(215,47,.27,.74,0,'sine',.002);
    chirp(660,265,.13,.3,0,'triangle',.002);
    const f=shot.base===50?880:shot.base===25?740:shot.ring===3?784:shot.ring===2?659.25:392+shot.base*6;
    ping(f,.3,.035);
    if(shot.ring>1||shot.base>=25)ping(f*1.5,.24,.105);
    if(shot.ring===3||shot.base===50){
      ping(f*2,.18,.168);ping(f*3,.12,.231);air(3200,8400,.55,.16,.12,.095,2);
      chirp(83,38,.53,.54,.024);
    }
    if(shot.factor>1)ping(f*1.25,.19,.29);
    if(lead){ping(1174.66,.22,.37);ping(1568,.24,.48);air(740,4600,.68,.21,.26,.2)}
  }
  function gold(){for(let i=0;i<4;i++)ping([587.33,740,880,1174.66][i],.23,.082*i)}
  function finish(win){
    air(1100,5500,1.65,.27,.06,.39,.75);
    const notes=win?[523.25,659.25,784,1046.5,1318.5,1568]:[392,493.88,587.33,784];
    notes.forEach((f,i)=>{ping(f,.28,i*.104);chirp(f/2,f/2,.41,.2,i*.104,'triangle')});
    if(win)for(let i=0;i<18;i++)air(1800,900,.092,.31,.29+Math.random()*1.1,.005,.6);
  }
  function silence(){if(ctx)ctx.suspend().catch(()=>{})}
  return {wake,volume,pop,select,launch,score,gold,finish,silence}
}
