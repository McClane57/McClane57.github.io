// Asynchronous distributed optimisation on a mountain, really run: Algorithm 2.1 (DAve-PG, without the proximal term) of
// Grishchenko, Iutzeler, Malick, Amini, "Distributed learning with sparse communications by identification", arXiv 1812.03871.
// Six workers (the riders) each know only their own function f_i. A worker takes the shared point x, computes x - step * grad f_i(x) and rides there
// from its previous point, at its own pace. The moment it arrives, the shared point moves by a sixth of that ride; nobody waits for anybody.
// So the shared point is always the mean of the riders' last reports. The snow is exactly the mean of the six functions: one long slope with a hollow per rider.
export const M=6, BOTTOM=[-4,-34.5];
const LAND=[[-10.6,-34.5],[2.6,-44],[-7.8,-30.8],[-1,-30.2],[-9.6,-44],[2,-31.5]]; // the hollow of each worker, metres (x, z)
const PACE=[.75,1.5,2.6,1.05,1.9,3.5], LINK=.4, STEP=30, DEEP=.75, WIDE=1.9, S=.5, ROUND=20, BOWL=.0045; // seconds per step, seconds for a message, then the shape of the mountain
const mean=k=>LAND.reduce((s,a)=>s+a[k],0)/M, pull=LAND.map(a=>[(mean(0)-a[0])/STEP,(mean(1)-a[1])/STEP]); // each worker pulls towards its own hollow; over all workers this cancels out
const well=(a,x,z)=>-DEEP*Math.exp(-((x-a[0])**2+(z-a[1])**2)/(2*WIDE*WIDE));
const slope=(x,z)=>S*(Math.hypot(z-BOTTOM[1],ROUND)-ROUND)+BOWL*(x-BOTTOM[0])**2;
export const height=(x,z)=>slope(x,z)+LAND.reduce((s,a)=>s+well(a,x,z),0);
function grad(i,x,z){ const a=LAND[i], w=M*well(a,x,z)/(WIDE*WIDE);
  return [2*BOWL*(x-BOTTOM[0])+pull[i][0]-w*(x-a[0]), S*(z-BOTTOM[1])/Math.hypot(z-BOTTOM[1],ROUND)+pull[i][1]-w*(z-a[1])]; }
export function run(T,start=[3,-100]){
  let q=11; const u=()=>(q=(q*16807)%2147483647)/2147483647;
  const own=LAND.map(()=>start.slice()), rides=LAND.map(()=>[]), shared=[{t:0,p:start.slice(),i:-1}]; let x=start.slice();
  const next=LAND.map((_,i)=>{ const g=grad(i,...x); return {i,t0:0,t1:PACE[i]*(.7+.3*u()),to:[x[0]-STEP*g[0],x[1]-STEP*g[1]]}; });
  for(;;){ const w=next.reduce((a,b)=>b.t1<a.t1?b:a); if(w.t1>T) break; const {i}=w, o=own[i];
    rides[i].push({t0:w.t0,t1:w.t1,a:o.slice(),b:w.to.slice()});
    x=[x[0]+(w.to[0]-o[0])/M,x[1]+(w.to[1]-o[1])/M]; own[i]=w.to; shared.push({t:w.t1+LINK/2,p:x.slice(),i});
    const g=grad(i,...x); w.t0=w.t1+LINK; w.t1=w.t0+PACE[i]*(.85+.3*u()); w.to=[x[0]-STEP*g[0],x[1]-STEP*g[1]]; }
  return {rides,shared,link:LINK};
}
