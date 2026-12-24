'use strict';
// Load versioned runtime assets from this site. All image processing stays in the browser.
const offline=(()=>{
 const cfg={"preprocessing": "rgb224-full-and-inset160", "field_fraction": 0.6, "detail": 80, "model": "PANIT", "sha": "8090d5ecec41", "gate": "provisional", "limits": {"focus_ratio": 0.06, "brightness_min": 45.0, "brightness_max": 220.0, "under": 0.27, "over": 0.22, "framing": 0.23, "patch": 0.0}, "clip": {"model": "Xenova/clip-vit-base-patch32", "revision": "6b7c523703ae26e39be4b03774966f8571c7f523", "prompt": "visual-1.0", "options": {"color": {"pink": "pink or red areas", "brown": "brown or tan areas", "light": "pale or whitish areas", "mixed": "multiple contrasting colors"}, "texture": {"smooth": "a smooth surface", "rough": "a rough uneven surface"}, "scaling": {"flakes": "visible white flakes on the surface", "noFlakes": "a continuous surface without obvious flakes"}, "border": {"sharpEdge": "a patch with a clearly defined edge", "softEdge": "a patch with a diffuse indistinct edge"}, "distribution": {"one": "one localized patch", "many": "multiple scattered patches", "even": "a uniform appearance across the image"}}}, "melVeto": 0.01, "minSupport": [[0.6294, 0.6538], [0.5525, 0.5923]], "plaqueMin": 0.85, "normalMean": 0.925, "normalMin": 0.65};
 const full=true;
 const spec={...cfg,descriptions:full};
 let network=null,clip=null,cvlib=null,words=null;
 const files={
  "cv": [
    "cv-5ad229d266-0.bin"
  ],
  "module": [
    "module-30dd851d9c-0.bin"
  ],
  "runtime": [
    "runtime-71aef04959-0.bin"
  ],
  "cnn": [
    "cnn-8090d5ecec-0.bin"
  ],
  "vision": [
    "vision-583fd1110a-0.bin",
    "vision-583fd1110a-1.bin",
    "vision-583fd1110a-2.bin",
    "vision-583fd1110a-3.bin"
  ],
  "words": [
    "words-b2bd417404-0.bin"
  ]
};
 async function asset(key,progress){
   const parts=files[key];
   let ready=0;
   if(progress)progress('0%');
   const chunks=await Promise.all(parts.map(async name=>{
     const controller=new AbortController();
     const timer=setTimeout(()=>controller.abort(),120000);
     try{
       const response=await fetch(new URL(name,document.baseURI),{
         mode:'same-origin',credentials:'omit',redirect:'error',signal:controller.signal
       });
       if(!response.ok)throw new Error('Failed to load '+name);
       const chunk=await response.arrayBuffer();
       if(progress)progress(Math.floor(++ready*100/parts.length)+'%');
       return chunk;
     }finally{clearTimeout(timer);}
   }));
   const stream=new Blob(chunks).stream();
   const bytes=new Uint8Array(await new Response(stream.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
   if(globalThis.crypto?.subtle){
     const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),x=>x.toString(16).padStart(2,'0')).join('');
     if(hash!=={"module": "30dd851d9c00622940500f71ddd2ff8820c5cb65270816080175b958705385a8", "runtime": "71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4", "cnn": "8090d5ecec415797997a4eabc1184cbd63f45f32dd87f7fdb372b23d6a083813", "cv": "5ad229d2666fce6803a3af4a569121bd6da8d09d5c164dbafb0d7f758460c25e", "words": "b2bd4174040762ce2166b61b7fc9663ddfd4b4ec1383bbdc861875d6e653f922", "vision": "583fd1110a514667812fee7d684952aaf82a99b959760c8d7dca7e0ab9839299"}[key])throw new Error('Invalid resource '+key);
   }
   return bytes;
 }
 async function openCV(){
   const url=URL.createObjectURL(new Blob([await asset('cv')],{type:'text/javascript'}));
   try{
     await new Promise((resolve,reject)=>{
       const script=document.createElement('script');
       script.src=url;script.onload=resolve;script.onerror=reject;
       document.head.appendChild(script);
     });
     cvlib=await window.cv;
     if(!cvlib?.Mat)throw new Error('Cannot initialize OpenCV');
   }finally{URL.revokeObjectURL(url);}
 }
 const params={executionProviders:['wasm'],graphOptimizationLevel:'all',executionMode:'sequential'};
 async function init(){
   const [loader,wasm,cnn]=await Promise.all([asset('module'),asset('runtime'),asset('cnn'),openCV()]);
   ort.env.wasm.numThreads=1;
   ort.env.wasm.proxy=false;
   const binaryUrl=URL.createObjectURL(new Blob([wasm],{type:'application/wasm'}));
   const lib=URL.createObjectURL(new Blob([loader],{type:'text/javascript'}));
   ort.env.wasm.wasmPaths={mjs:lib,wasm:binaryUrl};
   try{network=await ort.InferenceSession.create(cnn,params);}
   finally{URL.revokeObjectURL(lib);URL.revokeObjectURL(binaryUrl);}
   return spec;
 }
 // Python rounds exact halves to the even integer.
 function round(n){const i=Math.floor(n);return (n-i===.5&&i%2===0)?i:Math.round(n);}
 function resize(src,side){
   const cv=cvlib,s=side/Math.max(src.cols,src.rows);
   const target=new cv.Mat();
   try{
     cv.resize(src,target,new cv.Size(Math.max(1,round(src.cols*s)),Math.max(1,round(src.rows*s))),0,0,s<1?cv.INTER_AREA:cv.INTER_LINEAR);
     return target;
   }catch(e){target.delete();throw e;}
 }
 // Crop, normalize and test focus on exactly the region shown by the cyan frame.
 function crop(src){
   const side=Math.max(1,round(Math.min(src.cols,src.rows)*cfg.field_fraction));
   const sub=src.roi(new cvlib.Rect((src.cols-side)>>1,(src.rows-side)>>1,side,side));
   try{return sub.clone();}finally{sub.delete();}
 }
 function relativeFocus(tile){
   const cv=cvlib,gray=new cv.Mat(),w=tile.cols,h=tile.rows;
   try{
     cv.cvtColor(tile,gray,cv.COLOR_RGB2GRAY);
     const a=gray.data;
     let lap=0,sobel=0;
     for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){
       const i=y*w+x;
       const dx=a[i-w+1]+2*a[i+1]+a[i+w+1]-a[i-w-1]-2*a[i-1]-a[i+w-1];
       const dy=a[i+w-1]+2*a[i+w]+a[i+w+1]-a[i-w-1]-2*a[i-w]-a[i-w+1];
       const v=a[i+w]+a[i-w]+a[i+1]+a[i-1]-4*a[i];
       lap+=v*v;sobel+=dx*dx+dy*dy;
     }
     const n=(w-4)*(h-4);
     return Math.fround(Math.fround(lap/n)/Math.max(48,Math.fround(sobel/n)));
   }finally{gray.delete();}
 }
 function pairedViews(src){
   // Match the archived training transform. Use the whole image and a centered inset.
   const cv=cvlib,base=new cv.Mat(),out=new cv.Mat();
   let middle;
   try{
     cv.resize(src,base,new cv.Size(224,224),0,0,cv.INTER_AREA);
     middle=base.roi(new cv.Rect(28,28,168,168));
     const vector=new Float32Array(2*160*160*3);
     [base,middle].forEach((im,i)=>{
       cv.resize(im,out,new cv.Size(160,160),0,0,cv.INTER_AREA);
       vector.set(out.data,i*160*160*3);
     });
     return vector;
   }finally{middle?.delete();base.delete();out.delete();}
 }
 async function branch(pixels){
   const input=new ort.Tensor('float32',pixels,[2,160,160,3]);
   let res;
   try{
     res=await network.run({rgb:input});
     const {scores,support,cams}=res;
     if(scores.data.length!==16||support.data.length!==96||cams.data.length!==400||
       ![scores,support,cams].every(x=>x.data.every(Number.isFinite)))throw new Error('Invalid network output');
     const rows=[0,1,2,3].map(i=>Array.from(scores.data.slice(4*i,4*i+4)));
     const affinity=[0,1,2,3].map(i=>[0,1].map(k=>{
       const j=24*i+12*k;
       return Math.max(...support.data.subarray(j,j+12));
     }));
     return {rows,affinity,probs:rows.map(softmax),cams:cams.data.slice()};
   }finally{input.dispose();if(res)Object.values(res).forEach(x=>x.dispose())}
 }
 function softmax(row){
   const max=Math.max(...row),e=row.map(x=>Math.exp(x-max)),sum=e.reduce((a,b)=>a+b,0);
   return e.map(x=>x/sum);
 }
 function classMaps(a,b,k){
   return [0,1].map(i=>Array.from({length:25},(_,j)=>{
     const start=(4*i+k)*25;
     const left=start+j;
     let v=(a.cams[left]+a.cams[left+200])*.5;
     if(b){
       const right=start+5*Math.floor(j/5)+4-j%5;
       v=(v+(b.cams[right]+b.cams[right+200])*.5)*.5;
     }
     return v;
   }));
 }
 async function compare(src){
   const pixels=pairedViews(src),a=await branch(pixels);
   const no={outcome:'not_detected',map:null};
   if(a.probs.some(row=>row[2]>cfg.melVeto))return no;
   if(a.probs.every((row,i)=>row[1]>=cfg.plaqueMin&&a.affinity[i][1]>=cfg.minSupport[i>>1][1])){
     return {outcome:'psoriasis',map:classMaps(a,null,1)};
   }
   // Avoid a second pass for photos already excluded by either branch.
   if(a.probs.some(row=>row[0]<cfg.normalMin))return no;
   const flipped=new Float32Array(pixels.length);
   for(let y=0;y<320;y++)for(let x=0;x<160;x++){
     const j=(y*160+x)*3,i=(y*160+159-x)*3;
     flipped[i]=pixels[j];flipped[i+1]=pixels[j+1];flipped[i+2]=pixels[j+2];
   }
   const b=await branch(flipped);
   if(b.probs.some(row=>row[2]>cfg.melVeto||row[0]<cfg.normalMin))return no;
   let total=0;
   for(let i=0;i<4;i++){
     if((a.affinity[i][0]+b.affinity[i][0])/2<cfg.minSupport[i>>1][0])return no;
     total+=softmax(a.rows[i].map((v,j)=>(v+b.rows[i][j])*.5))[0];
   }
   if(total/4<cfg.normalMean)return no;
   return {outcome:'healthy_skin',map:classMaps(a,b,0)};
 }
 function measures(src,tile){
   const mat=resize(src,512),cv=cvlib,gray=new cv.Mat();
   try{
     const w=mat.cols,h=mat.rows;
     if(Math.min(w,h)<32)throw new Error('invalid');
     cv.cvtColor(mat,gray,cv.COLOR_RGB2GRAY);
     const g=gray.data,rgb=mat.data;
     const xx=Math.floor(w/6),yy=Math.floor(h/6),x0=round(.8*w),x1=round(.95*w),y0=round(.8*h),y1=round(.95*h);
     const cells=new Float64Array(9),counts=new Int32Array(9),pixels=w*h;
     let sum=0,low=0,high=0,central=0,energy=0,lap=0,squares=0,neutral=0;
     const bucket=(pos,dim)=>pos<Math.ceil(dim/3)?0:pos<Math.ceil(2*dim/3)?1:2;
     for(let y=0;y<h;y++){
       const top=(y?y-1:1)*w,bottom=(y===h-1?h-2:y+1)*w,mid=y*w,cell=3*bucket(y,h);
       for(let x=0;x<w;x++){
         const left=x?x-1:1,right=x===w-1?w-2:x+1,idx=mid+x;
         const a=g[top+left],b=g[top+x],c=g[top+right],d=g[mid+left],p=g[idx],f=g[mid+right],j=g[bottom+left],k=g[bottom+x],l=g[bottom+right];
         const dx=c+2*f+l-a-2*d-j,dy=j+2*k+l-a-2*b-c;
         const e=Math.min(Math.sqrt(dx*dx+dy*dy),100);
         energy+=e;if(x>=xx&&x<w-xx&&y>=yy&&y<h-yy)central+=e;
         const v=b+d+f+k-4*p;
         lap+=v;squares+=v*v;sum+=p;low+=p<20;high+=p>235;
         const block=cell+bucket(x,w);cells[block]+=p;counts[block]++;
         if(x>=x0&&x<x1&&y>=y0&&y<y1){
           const r=rgb[3*idx],gr=rgb[3*idx+1],bl=rgb[3*idx+2],mean=(r+gr+bl)/3;
           neutral+=Math.max(r,gr,bl)-Math.min(r,gr,bl)<20&&mean>=65&&mean<=195;
         }
       }
     }
     const means=cells.map((v,i)=>v/counts[i]),avg=means.reduce((s,v)=>s+v,0)/9;
     const q={focus_ratio:relativeFocus(tile),sharpness:squares/pixels-(lap/pixels)**2,brightness:sum/pixels,under:low/pixels,over:high/pixels,
       uniformity_cv:Math.sqrt(means.reduce((s,v)=>s+(v-avg)**2,0)/9)/Math.max(1,avg),
       framing:central/(energy+1e-5),patch:neutral/((x1-x0)*(y1-y0))};
     for(const k of Object.keys(q))q[k]=Number(q[k].toFixed(6));
     return q;
   }finally{mat.delete();gray.delete();}
 }
 function failures(m){
   const v=cfg.limits;
   const checks={blur:m.focus_ratio<v.focus_ratio,dark:m.brightness<v.brightness_min||m.under>v.under,
     glare:m.brightness>v.brightness_max||m.over>v.over,frame:m.framing<v.framing,patch:m.patch<v.patch};
   return Object.keys(checks).filter(k=>checks[k]);
 }
 function readPixels(img){
   const w=img.naturalWidth,h=img.naturalHeight;
   if(Math.min(w,h)<48||w*h>20000000||Math.min(w,h)/Math.max(w,h)*512<31.5)throw new Error('invalid');
   const canvas=document.createElement('canvas');
   canvas.width=w;canvas.height=h;
   const c=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
   c.fillStyle='white';c.fillRect(0,0,w,h);c.drawImage(img,0,0);
   const mat=new cvlib.Mat(h,w,cvlib.CV_8UC3);
   try{
     const arr=mat.data;
     for(let y=0;y<h;y+=256){
       const part=c.getImageData(0,y,w,Math.min(256,h-y)).data;
       for(let i=0,j=y*w*3;i<part.length;i+=4){arr[j++]=part[i];arr[j++]=part[i+1];arr[j++]=part[i+2];}
     }
     return mat;
   }catch(e){mat.delete();throw e;}
   finally{canvas.width=canvas.height=1;}
 }
 // Reject animated or mislabeled input, so analysis always describes the reviewed frame.
 async function validate(file){
   const bytes=new Uint8Array(await file.arrayBuffer());
   const tag=i=>String.fromCharCode(...bytes.subarray(i,i+4));
   const view=new DataView(bytes.buffer);
   const reject=()=>{throw new Error('invalid');};
   if(file.type==='image/jpeg'){
     if(bytes[0]!==255||bytes[1]!==216||bytes[2]!==255)reject();
   }else if(file.type==='image/png'){
     if(bytes[0]!==137||tag(1)!=='PNG\r')reject();
     for(let i=8;i+8<=bytes.length;i+=12+view.getUint32(i))if(tag(i+4)==='acTL')reject();
   }else if(file.type==='image/webp'){
     if(tag(0)!=='RIFF'||tag(8)!=='WEBP')reject();
     for(let i=12;i+8<=bytes.length;){
       if(tag(i)==='ANIM'||tag(i)==='ANMF')reject();
       const n=view.getUint32(i+4,true);i+=8+n+(n%2);
     }
   }else reject();
 }
 // CLIP gets the original center square resized with a bicubic filter.
 function resampleAxis(n,nDest){
   const scale=n/nDest,filterScale=Math.max(1,scale),radius=2*filterScale;
   return Array.from({length:nDest},(_,i)=>{
     const center=(i+.5)*scale,lo=Math.max(0,Math.floor(center-radius+.5)),hi=Math.min(n,Math.floor(center+radius+.5));
     const w=[];let sum=0;
     for(let j=lo;j<hi;j++){
       const x=Math.abs(j+.5-center)/filterScale;
       const f=x<1?1+x*x*(1.5*x-2.5):x<2?2+x*(-4+x*(2.5-.5*x)):0;
       w.push(f);sum+=f;
     }
     return [lo,w.map(f=>Math.round(4194304*f/sum))];
   });
 }
 function clipTensor(src){
   const w=src.cols,h=src.rows,scale=224/Math.max(w,h),cw=Math.max(1,round(w*scale)),ch=Math.max(1,round(h*scale));
   const dx=round((224-cw)/2),dy=round((224-ch)/2);
   const hx=resampleAxis(w,cw),hy=resampleAxis(h,ch),rows=new Uint8Array(h*cw*3),pix=src.data;
   const clamp=n=>Math.max(0,Math.min(255,Math.floor((n+2097152)/4194304)));
   for(let y=0;y<h;y++)for(let x=0;x<cw;x++){
     const [lo,k]=hx[x];
     for(let c=0;c<3;c++){
       let v=0;
       for(let j=0,pos=(y*w+lo)*3+c;j<k.length;j++,pos+=3)v+=pix[pos]*k[j];
       rows[(y*cw+x)*3+c]=clamp(v);
     }
   }
   const area=224*224,out=new Float32Array(3*area);
   for(let c=0;c<3;c++){
     const mean=[.48145466,.4578275,.40821073][c],sd=[.26862954,.26130258,.27577711][c];
     out.fill(([123,117,104][c]/255-mean)/sd,c*area,(c+1)*area);
     for(let y=0;y<ch;y++){
       const [lo,k]=hy[y];
       for(let x=0;x<cw;x++){
         let v=0;
         for(let j=0,pos=(lo*cw+x)*3+c;j<k.length;j++,pos+=cw*3)v+=rows[pos]*k[j];
         out[c*area+(y+dy)*224+x+dx]=(clamp(v)/255-mean)/sd;
       }
     }
   }
   return out;
 }
 async function describe(input,progress){
   if(!clip){
     words=new Float32Array((await asset('words')).buffer);
     clip=await ort.InferenceSession.create(await asset('vision',progress),params);
   }
   const pixels=new ort.Tensor('float32',input,[1,3,224,224]);
   const outputs=await clip.run({pixel_values:pixels},[clip.outputNames[0]]);
   const embedding=outputs[clip.outputNames[0]],vec=embedding.data;
   const norm=Math.max(1e-9,Math.sqrt(vec.reduce((s,v)=>s+v*v,0)));
   const features={};let off=0;
   for(const [key,entries] of Object.entries(cfg.clip.options)){
     const scores=Object.keys(entries).map(name=>{
       let val=0;
       for(let i=0;i<vec.length;i++)val+=vec[i]*words[off++];
       return {name,score:val/norm};
     }).sort((a,b)=>b.score-a.score);
     features[key]=scores[0].score>=.18&&scores[0].score-scores[1].score>=.008?scores[0].name:'unclear';
   }
   pixels.dispose();embedding.dispose();
   if(off!==words.length)throw new Error('Unexpected encoding');
   const {model,revision,prompt}=cfg.clip;
   return {model,revision,prompt,features};
 }
 async function analyze(img,file,chart,useNotes=false,progress){
   await validate(file);
   await img.decode();
   const src=readPixels(img);
   let visual=null,square=null,tile=null,out;
   try{
     square=crop(src);tile=resize(square,cfg.detail);
     const quality=measures(src,tile),issues=failures(quality);
     if(!chart&&(Math.min(src.cols,src.rows)<96||Math.max(src.cols,src.rows)>2.5*Math.min(src.cols,src.rows)))issues.push('shape');
     out={version:cfg.model,policy:'panit-consensus',preprocessing:cfg.preprocessing,field_fraction:chart?null:cfg.field_fraction,
       task:chart?'quality_only':'research_comparison',quality,issues,gate:'provisional',
       outcome:chart?'chart':'not_detected',reason:null,model:null,description:null,
       notice:'Research patterns only. No result can confirm healthy skin or diagnose or exclude melanoma, psoriasis or any other disease. Seek prompt clinical assessment for a concerning spot.'};
     if(issues.length){out.reason='qualityFail';return out;}
     if(chart){out.reason='chartOnly';return out;}
     const decision=await compare(src);
     out.model=cfg.sha;
     out.outcome=decision.outcome;
     if(!decision.map){out.reason='abstained';return out;}
     out.map=decision.map;
     if(full&&useNotes)try{visual=clipTensor(square);}catch(e){out.description_error='noVlm';}
   }finally{tile?.delete();square?.delete();src.delete();}
   if(visual)try{out.description=await describe(visual,progress);}catch(e){out.description_error='noVlm';}
   return out;
 }
 return {init,analyze,full};
})();
