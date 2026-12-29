"use strict";
const Painter=(()=>{
  const tau=Math.PI*2, {clamp}=Rules;
  function stops(g,cols){cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));return g}
  function linear(c,y1,y2,...colors){return stops(c.createLinearGradient(0,y1,0,y2),colors)}
  function oval(c,x,y,r,t,color){
    c.beginPath();c.ellipse(x,y,Math.abs(r),Math.abs(t),0,0,tau);if(color){c.fillStyle=color;c.fill()}
  }
  function star(c,x,y,r,color,angle=0,n=5){
    c.beginPath();
    for(let i=0;i<n*2;i++){
      const a=angle+i*Math.PI/n,rr=r*(i%2?.49:1);
      c.lineTo(x+Math.sin(a)*rr,y-Math.cos(a)*rr)
    }
    c.closePath();c.fillStyle=color;c.fill();
  }
  function line(c,x1,y1,x2,y2,width,color){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()
  }
  function circle(c,x,y,r,color){oval(c,x,y,r,r,color)}
  function rim(c,r,width,color){circle(c,0,0,r);c.lineWidth=width;c.strokeStyle=color;c.stroke()}
  function path(c,points,fill,stroke,width=1){
    c.beginPath();for(let [x,y] of points)c.lineTo(x,y);
    if(fill){c.closePath();c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
  }
  const textures=[];
  function face(gold){
    if(textures[+gold])return textures[+gold];
    const a=document.createElement('canvas');a.width=a.height=1250;
    const c=a.getContext('2d');c.translate(625,625);
    const R=500,step=tau/20,led=gold?'#ffdc51':'#3df7ff';
    circle(c,0,0,620,linear(c,-620,620,'#b6dfff','#2b4a88','#081539','#5378ae'));
    circle(c,0,0,613,'#02091c');rim(c,603,5,led);
    c.save();c.shadowColor=gold?'#ffbc00':'#038cff';c.shadowBlur=22;
    rim(c,603,6,led);c.restore();
    circle(c,0,0,594,linear(c,-600,600,'#1c2f59','#071128','#0a1230','#152349'));
    rim(c,590,3,'#425596');
    const rr=Rules.rings.map(r=>r*R);
    function sector(r1,r2,mid,color){
      c.beginPath();c.arc(0,0,r2,mid-step/2,mid+step/2);
      c.arc(0,0,r1,mid+step/2,mid-step/2,true);c.closePath();c.fillStyle=color;c.fill()
    }
    const dark=linear(c,-500,500,'#1e2945','#101730','#121930');
    const white=linear(c,-500,500,'#fff9e5','#ffedc9','#fff9df');
    const red=linear(c,-500,500,'#ff4164','#f5204b','#fc2940');
    const mint=linear(c,-500,500,'#10e1a4','#00ba86','#02d9a3');
    for(let i=0;i<20;i++){
      const mid=-Math.PI/2+i*step;
      sector(rr[1],R,mid,i%2?white:dark);
      sector(rr[2],rr[3],mid,i%2?mint:red);
      sector(rr[4],R,mid,i%2?mint:red);
      c.textAlign='center';c.textBaseline='middle';c.font='bold 62px Arial, sans-serif';c.fillStyle='#fff';
      c.fillText(Rules.sectors[i],Math.cos(mid)*545,Math.sin(mid)*545+3);
      const a1=mid+step/2,x=Math.cos(a1),y=Math.sin(a1);
      line(c,x*594,y*594,x*610,y*610,7,'#031239');
      circle(c,x*572,y*572,3.5,'#7391c0')
    }
    circle(c,0,0,rr[1],mint);circle(c,0,0,rr[0],red);
    c.save();circle(c,0,0,R);c.clip();c.fillStyle='#00072628';
    for(let y=-500;y<=500;y+=11)for(let x=-500;x<500;x+=12)c.fillRect(x+(y%2?6:0),y,4,4);
    c.restore();
    for(const radius of rr){rim(c,radius,6,'#061028a8');rim(c,radius,2.7,'#edfaff')}
    for(let j=0;j<20;j++){
      const a1=-Math.PI/2+(j+.5)*step,x=Math.cos(a1),y=Math.sin(a1);
      line(c,x*rr[1],y*rr[1],x*R,y*R,5,'#04143699');
      line(c,x*rr[1],y*rr[1],x*R,y*R,2.2,'#f3f7ff')
    }
    rim(c,rr[0]-6,2.5,'#ff8787');
    return textures[+gold]=a
  }
  const styles=[
    ['#e1feff','#2de5ff','#0069ed','#06238e'],
    ['#ffffff','#d2e4ed','#fcba00','#243f63'],
    ['#eaff9a','#63f762','#00a24a','#075231'],
    ['#fff','#ef66ff','#9037fa','#33058d'],
    ['#ffea56','#ff3057','#7e22ea','#0bccff'],
    ['#fffddf','#fff252','#ffab00','#9d4100']
  ];
  // Project the dart body and its three vanes independently as it spins.
  function dart(c,id,x,y,L,angle,depth,roll=0){
    const col=styles[id],sn=Math.sin(angle),cs=Math.cos(angle),sl=Math.sqrt(1-depth*depth);
    const proj=(u,v=0,z=0)=>{
      const a=u*sl+z*depth,scale=L/(1-.23*(u*depth-z*sl));
      return [x+scale*(v*cs-a*sn),y+scale*(a*cs+v*sn)]
    };
    function pin(a,b,r1,r2,colors){
      const A=proj(a,-r1),B=proj(a,r1),D=proj(b,-r2),E=proj(b,r2);
      const g=stops(c.createLinearGradient(...(r1>=r2?A:D),...(r1>=r2?B:E)),colors);
      path(c,[A,B,E,D],g,'#07143788',Math.max(.46,L*.0035))
    }
    const steel=['#486086','#e6faff','#ffffff','#9abed2','#3b5684','#f8faff'];
    pin(0,.255,.002,.017,steel);pin(.235,.294,.018,.044,steel);pin(.29,.538,.044,.04,steel);
    for(let i=0;i<9;i++){
      const v=.305+i*.025;pin(v,v+.01,.043,.043,i%3?['#0b2042','#47617b','#0b2042']:col)
    }
    pin(.535,.59,.041,.021,steel);pin(.59,.93,.022,.014,col);pin(.61,.636,.025,.024,steel);
    const vanes=[roll,roll+tau/3,roll+2*tau/3].sort((a,b)=>Math.sin(a)-Math.sin(b));
    for(const phi of vanes){
      const point=(u,v)=>proj(u,v*Math.cos(phi),v*Math.sin(phi));
      const grad=stops(c.createLinearGradient(...point(.72,0),...point(1,.155)),col);
      const pts=[[.67,0],[.785,.133],[.937,.157],[1,.132],[.95,0]].map(p=>point(...p));
      path(c,pts,grad,col[0],L*.007);
      path(c,[point(.72,0),point(.9,.125),point(.84,.10)],'#ffffff90');
      path(c,[point(.91,0),point(.983,.112),point(.95,0)],'#03103c4f');
      if(id===1)path(c,[point(.81,.02),point(.85,.122),point(.9,.126),point(.86,.02)],'#ffca08');
      if(id===2)path(c,[point(.84,.014),point(.89,.14),point(.92,.14),point(.87,.01)],'#07522a');
      if(id>=3)star(c,...point(.867,.07),L*.038,'#fffaa7',angle)
    }
  }
  const skins=[];
  function skin(id){
    if(skins[id])return skins[id];
    const a=document.createElement('canvas');a.width=a.height=220;
    const c=a.getContext('2d');c.shadowColor=styles[id][2];c.shadowBlur=9;
    dart(c,id,20,193,245,Math.PI*1.25,.06,.42);
    return skins[id]=a
  }
  function board(c,s){
    const {r}=s,gold=s.index>=7,R=r*1.25;
    c.save();c.translate(r*1.5,r*1.5);
    const halo=c.createRadialGradient(0,0,r,0,0,r*1.5);
    halo.addColorStop(0,gold?'#ffa107e6':'#008bffef');halo.addColorStop(1,'#06094300');
    circle(c,0,0,r*1.5,halo);
    circle(c,0,.022*r,1.238*r,'#02071a');
    c.drawImage(face(gold),-R,-R,2*R,2*R);c.restore()
  }
  function cursor(c,s,x,y,engaged){
    const r=s.r,X=s.cx+r*x,Y=s.cy+r*y,w=Rules.hit(x,y);
    const mark=engaged&&s.course!==1&&(w.ring>1||w.base>=25);
    const color=mark?'#ffeb4d':'#57fbff';
    c.save();c.translate(X,Y);c.lineJoin='round';c.lineCap='round';
    const left=s.cx-r*1.27-X,right=s.cx+r*1.27-X;
    line(c,left,0,right,0,r*.021,'#0915349c');line(c,left,0,right,0,r*.008,color);
    if(engaged){c.setLineDash([r*.02,r*.03]);line(c,0,r*-.18,0,r*.22,.009*r,'#ffffffcc');c.setLineDash([])}
    for(const edge of [left,right]){
      const dx=edge<0?-r*.09:r*.09;
      path(c,[[edge,0],[edge+dx,-r*.053],[edge+dx,r*.053]],color,'#0b1437',1.7)
    }
    const R=Math.max(12,r*.074);
    c.shadowBlur=R*.56;c.shadowColor=color;
    for(const [width,clr] of [[R*.32,'#020b23'],[R*.157,mark?'#ffeb4d':'#fff']]){
      rim(c,R,width,clr);
      for(let j=0;j<4;j++){line(c,R*.7,0,R*1.34,0,width,clr);c.rotate(Math.PI/2)}
      c.shadowBlur=0
    }
    circle(c,0,0,R*.26,'#07102c');circle(c,0,0,R*.146,color);c.restore()
  }
  function pad(c,s,id,x,time){
    const L=Math.min(s.h*.18,s.w*.25);
    c.save();c.translate(s.cx,s.floor);
    const g=c.createRadialGradient(0,0,0,0,0,L*.7);
    g.addColorStop(0,'#058bff9c');g.addColorStop(1,'#0039d900');circle(c,0,0,L*.7,g);
    c.lineJoin='round';c.lineCap='round';
    for(const d of [-1,1])for(let j=0;j<3;j++){
      const u=L*(.31+j*.12)*d,v=.012*L*Math.sin(time*4.6-j*.36);
      c.globalAlpha=.9-j*.22;
      path(c,[[u-.077*L,v+.053*L],[u,v-.035*L],[u+.077*L,v+.053*L]],null,styles[id][1],.031*L)
    }
    c.globalAlpha=1;c.rotate(Math.asin(x/1.63));dart(c,id,0,-L*.55,L,0,.1,.37);c.restore()
  }
  function sparks(c,x,y,R,age,shot){
    c.save();c.translate(x,y);c.globalAlpha=clamp(1-age*1.12,0,1);
    const big=shot.ring>1||shot.base>=25;
    rim(c,R*(.04+.82*age),R*.022,big?'#ffde4b':'#fff');
    for(let i=0;i<(big?54:22);i++){
      const a=i*2.4,len=(1-Math.exp(-age*5))*(.15+.038*(i%18))*R;
      const px=len*Math.cos(a),py=len*Math.sin(a)+R*age*(age-.46);
      const color=['#fff','#30ebff','#ffef69','#ff426a','#de7cff'][i%5];
      if(i%4===0)star(c,px,py,.043*R,color,a+age*6,4);
      else line(c,px,py,px+.06*R*Math.cos(a),py+.06*R*Math.sin(a),.015*R,color)
    }
    c.restore()
  }
  function render(c,f,id){
    const {s,mode,time,age,dest}=f,{r,cx,cy}=s;
    c.clearRect(0,0,s.w,s.h);
    if(mode==='ready'||mode==='aim'){
      const x=f.aimX??0;
      cursor(c,s,x,s.height(time),f.aimX!=null);pad(c,s,id,x,time);return
    }
    const tx=cx+dest.x*r,ty=cy+dest.y*r;
    const angle=Math.asin(dest.x/1.63),finalAngle=dest.x>=0?-.94:.94;
    if(mode==='flight'){
      const t=Math.min(1,age/s.duration);
      function trajectory(k){
        const z=1+1.86*k;
        return [cx+(tx-cx)*k*2.86/z,cy+((s.floor-.09*s.h-cy)*(1-k)+(ty-cy)*2.86*k-.63*s.h*k*(1-k))/z]
      }
      const [x,y]=trajectory(t);
      c.save();c.lineCap='round';
      for(let i=10;i>=1;i--){
        c.globalAlpha=(11-i)*.079;
        line(c,...trajectory(Math.max(0,t-i*.024)),...trajectory(Math.max(0,t-(i-1)*.024)),(11-i)*.009*r,styles[id][1])
      }
      c.restore();dart(c,id,x,y,r*(.67-.19*t),angle*(1-t)+t*finalAngle,.1+.54*t,.37+tau*t)
    }else{
      const wobble=Math.sin(age*55)*.19*Math.exp(-age*11);
      dart(c,id,tx,ty,.48*r,finalAngle+wobble,.64,.37);circle(c,tx,ty,.019*r,'white');
      if(f.shot.base)sparks(c,tx,ty,r,age,f.shot)
    }
  }
  return {render,skin,face,board}
})();
