// The method of the thesis, really run: asynchronous proximal gradient with sparse communications
// (Grishchenko, Iutzeler, Malick, Amini, "Distributed learning with sparse communications by identification").
// Six workers hold their own part of the data and their own pace. Each one takes the latest x, makes a gradient step on its data and
// sends back only some coordinates: the current support of x plus a few random ones. The master updates at once and waits for nobody.
// The l1 term sets most coordinates to exactly zero on the way, so the messages get shorter by themselves.
export const M=6, D=20;
const PACE=[1.15,2.9,1.6,4.3,2.2,3.4], FLY=.6; // seconds for one step of each worker, seconds for a message
export function run(T){
  let q=7; const u=()=>(q=(q*16807)%2147483647)/2147483647, n=()=>Math.sqrt(-2*Math.log(u()))*Math.cos(2*Math.PI*u());
  const truth=Array(D).fill(0); [[2,.95],[7,-.7],[11,1],[16,.6]].forEach(([j,v])=>truth[j]=v);
  const R=120, data=Array.from({length:M},()=>{ const A=Array.from({length:R},()=>Array.from({length:D},n)); return {A,b:A.map(r=>r.reduce((s,a,j)=>s+a*truth[j],0)+.1*n())}; });
  const grad=(i,x)=>{ const g=Array(D).fill(0); data[i].A.forEach((r,k)=>{ const e=r.reduce((s,a,j)=>s+a*x[j],0)-data[i].b[k]; r.forEach((a,j)=>g[j]+=a*e/R); }); return g; };
  const step=.7, lam=.18, soft=v=>Math.sign(v)*Math.max(0,Math.abs(v)-step*lam);
  const x0=Array.from({length:D},(_,j)=>(.45+.5*u())*(u()<.35?-1:1)), own=Array.from({length:M},()=>x0.slice()), bar=x0.slice(); let x=x0.slice();
  // events in the order the master sees them; `states` is x after each of them
  const jobs=[], states=[{t:0,x:x.slice()}], next=Array.from({length:M},(_,i)=>({i,start:0,x:x.slice()}));
  next.forEach(w=>w.done=PACE[w.i]*(.45+.5*u()));
  for(;;){ const w=next.reduce((a,b)=>b.done<a.done?b:a); if(w.done+FLY>T) break;
    const g=grad(w.i,w.x), mask=[]; for(let j=0;j<D;j++) if(w.x[j]||u()<.15) mask.push(j);
    for(const j of mask){ const v=w.x[j]-step*g[j]; bar[j]+=(v-own[w.i][j])/M; own[w.i][j]=v; }
    const t=w.done+FLY; x=bar.map(soft); states.push({t,x:x.slice()}); jobs.push({i:w.i,start:w.start,done:w.done,at:t,back:t+FLY,up:mask,down:x.flatMap((v,j)=>v?[j]:[])});
    w.start=t+FLY; w.x=x.slice(); w.done=w.start+PACE[w.i]*(.85+.3*u()); }
  next.forEach(w=>jobs.push({i:w.i,start:w.start,done:w.done,at:w.done+FLY,back:w.done+2*FLY,up:[],down:[]})); // still computing when the run ends
  return {jobs,states,truth,fly:FLY};
}
