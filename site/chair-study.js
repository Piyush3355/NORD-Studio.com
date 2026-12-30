// Dimensions and component positions follow the oak chair in the Nord showroom.
const faces = [];
const wood = [143, 103, 66], fabric = [153, 166, 134];
function face(vertices, color, layer) { faces.push({vertices,color,layer}); }
function roundedBox(center, size, radius, color, layer, tilt = 0) {
  const half = size.map(v => v / 2);
  const steps = half.map(v => [-v,-v+radius*.55,-v+radius,v-radius,v-radius*.55,v]);
  function vertex(point) {
    const core = point.map((v,i) => Math.max(-half[i]+radius, Math.min(half[i]-radius,v)));
    const delta = point.map((v,i) => v-core[i]);
    const length = Math.hypot(...delta) || 1;
    const [x,y,z] = core.map((v,i) => v+delta[i]*radius/length);
    return [center[0]+x,center[1]+y*Math.cos(tilt)-z*Math.sin(tilt),center[2]+y*Math.sin(tilt)+z*Math.cos(tilt)];
  }
  for(let axis=0;axis<3;axis++) for(const sign of [-1,1]) {
    const u=(axis+1)%3,v=(axis+2)%3;
    for(let i=0;i<5;i++) for(let j=0;j<5;j++) {
      const points=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>{
        const p=[0,0,0];p[axis]=sign*half[axis];p[u]=steps[u][a];p[v]=steps[v][b];return vertex(p);
      });
      face(sign>0?points:points.reverse(),color,layer);
    }
  }
}
function post(x,y,z,height,r1,r2,leanX,leanZ) {
  const ring=(i,t)=>[x+leanX*(t-.5)+Math.cos(i*Math.PI/8)*(t?r2:r1),y+(t-.5)*height,z+leanZ*(t-.5)+Math.sin(i*Math.PI/8)*(t?r2:r1)];
  for(let i=0;i<16;i++)face([ring(i,0),ring(i,1),ring(i+1,1),ring(i+1,0)],wood,0);
}
roundedBox([0,.15,0],[1.72,.22,1.48],.10,wood,0);
roundedBox([0,.31,.02],[1.54,.23,1.29],.11,fabric,1);
roundedBox([0,1.03,-.66],[1.61,.73,.20],.095,fabric,2,-.15);
for(const x of [-.68,.68]){
  for(const z of [-.55,.55])post(x,-.37,z,1,.055,.075,-x*.13,-z*.12);
  post(x,.74,-.55,1.25,.075,.075,0,-.22);
  roundedBox([Math.sign(x)*.86,.65,-.05],[.15,.14,1.25],.055,wood,0);
}
export function drawChair(canvas, progress) {
  const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio||1,1.75);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)}
  const ctx=canvas.getContext('2d');if(!ctx)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const angle=(-48+progress*156)*Math.PI/180, pitch=.22+.13*Math.sin(Math.PI*progress);
  const ca=Math.cos(angle),sa=Math.sin(angle),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const split=Math.sin(progress*Math.PI)**2;
  const scale=Math.min(w*.36,h*.29);
  const shadow=ctx.createRadialGradient(w*.5,h*.80,0,w*.5,h*.80,scale);
  shadow.addColorStop(0,'rgba(39,48,31,.23)');shadow.addColorStop(1,'rgba(39,48,31,0)');
  ctx.save();ctx.translate(0,h*.80);ctx.scale(1,.18);ctx.translate(0,-h*.80);ctx.fillStyle=shadow;ctx.fillRect(0,h*.80-scale,w,scale*2);ctx.restore();
  const projected=[];
  for(const f of faces){
    const pts=f.vertices.map(([x,y,z])=>{
      y+=split*(f.layer===1?.38:f.layer===2?.53:0)-.37;
      const a=x*ca+z*sa,b=z*ca-x*sa;
      return [a,y*cp-b*sp,y*sp+b*cp];
    });
    const [a,b,c]=pts, ab=b.map((v,i)=>v-a[i]),ac=c.map((v,i)=>v-a[i]);
    const nx=ab[1]*ac[2]-ab[2]*ac[1],ny=ab[2]*ac[0]-ab[0]*ac[2],nz=ab[0]*ac[1]-ab[1]*ac[0];
    if(nz*(6-a[2])-nx*a[0]-ny*a[1]<=0)continue;
    const light=.75+.34*(-.42*nx+.75*ny+.51*nz)/(Math.hypot(nx,ny,nz)||1);
    projected.push({z:pts.reduce((s,p)=>s+p[2],0)/4,pts,color:'rgb('+f.color.map(v=>Math.round(v*light)).join(',')+')'});
  }
  projected.sort((a,b)=>a.z-b.z);
  for(const f of projected){
    ctx.beginPath();f.pts.forEach(([x,y,z],i)=>{const k=scale*6/(6-z);ctx[i?'lineTo':'moveTo'](w*.5+x*k,h*.52-y*k)});
    ctx.closePath();ctx.fillStyle=ctx.strokeStyle=f.color;ctx.fill();ctx.lineWidth=.6;ctx.stroke();
  }
}
