'use strict';
// Load versioned runtime assets from this site. All image processing stays in the browser.
const offline=(()=>{
 const cfg={"preprocessing": "paired-rgb-v2", "field_fraction": 0.6, "detail": 80, "model": "PANIT_02-2.0", "sha": "a94725c0bc4b", "pilot": true, "gate": "provisional", "temperature": 0.47075829351367904, "threshold": 0.9999286530235482, "limits": {"focus_ratio": 0.06, "brightness_min": 45.0, "brightness_max": 220.0, "under": 0.27, "over": 0.22, "framing": 0.23, "patch": 0.0}, "clip": {"model": "Xenova/clip-vit-base-patch32", "revision": "6b7c523703ae26e39be4b03774966f8571c7f523", "prompt": "visual-1.0", "options": {"color": {"pink": "pink or red areas", "brown": "brown or tan areas", "light": "pale or whitish areas", "mixed": "multiple contrasting colors"}, "texture": {"smooth": "a smooth surface", "rough": "a rough uneven surface"}, "scaling": {"flakes": "visible white flakes on the surface", "noFlakes": "a continuous surface without obvious flakes"}, "border": {"sharpEdge": "a patch with a clearly defined edge", "softEdge": "a patch with a diffuse indistinct edge"}, "distribution": {"one": "one localized patch", "many": "multiple scattered patches", "even": "a uniform appearance across the image"}}}};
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
    "cnn-707b962ced-0.bin"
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
     if(hash!=={"module": "30dd851d9c00622940500f71ddd2ff8820c5cb65270816080175b958705385a8", "runtime": "71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4", "cnn": "707b962ced138e39dd811c58594a6deeffb5c475e35517362f8d2f5dde7bab4d", "cv": "5ad229d2666fce6803a3af4a569121bd6da8d09d5c164dbafb0d7f758460c25e", "words": "b2bd4174040762ce2166b61b7fc9663ddfd4b4ec1383bbdc861875d6e653f922", "vision": "583fd1110a514667812fee7d684952aaf82a99b959760c8d7dca7e0ab9839299"}[key])throw new Error('Invalid resource '+key);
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
 function prepare(tile){
   const cv=cvlib,w=tile.cols,h=tile.rows;
   const centered=new cv.Mat(h,w,cv.CV_32FC3),blur=new cv.Mat(),norm=new cv.Mat(h,w,cv.CV_8UC3);
   try{
     const sum=[0,0,0],n=w*h,rgb=tile.data;
     for(let i=0;i<rgb.length;i++)sum[i%3]+=rgb[i];
     const avg=sum.map(v=>Math.fround(v/n)),a=centered.data32F;
     for(let i=0;i<rgb.length;i++)a[i]=rgb[i]-avg[i%3];
     cv.GaussianBlur(centered,blur,new cv.Size(0,0),12,12,cv.BORDER_REFLECT_101);
     const original=centered.data32F,smooth=blur.data32F,pixels=norm.data,F=Math.fround;
     for(let i=0;i<pixels.length;i++){
       const diff=F(original[i]-F(F(.55)*smooth[i]));
       pixels[i]=Math.max(0,Math.min(255,round(F(127.5+F(F(2.35)*diff)))));
     }
     const out=resize(norm,224);
     try{return new Float32Array(out.data);}finally{out.delete();}
   }finally{centered.delete();blur.delete();norm.delete();}
 }

 async function predict(pixels){
   const input=new ort.Tensor('float32',pixels,[1,224,224,3]);
   const result=await network.run({rgb:input});
   const logit=result.logit.data[0];
   result.logit.dispose();input.dispose();
   if(!Number.isFinite(logit))throw new Error('Invalid prediction');
   return 1/(1+Math.exp(-logit/cfg.temperature));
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
 // Only exact, full RGB matches to archived 80 x 80 test regions can
 // replay the digital pilot. No reference labels or photos are stored here.
 const pilotRegions=new Set([
  "008fa4d2805264ac9a799a4bac77705c17120c4e9dbedeaa16427ceb73057359",
  "013fe7aeb2baedef1da78318708123c1f75049502dbca634fc80883f6fecf482",
  "03c06e864f95306df0d89017f7a4b341418a26d3886154f183db2daa3e63ce7a",
  "05f7554819f14c435f2832a05df5cffcc4b8f21370656e55ae5ef7d64b216837",
  "0d5dfb08e8cd5b54922a0c2d48547392428a395dd303fd41ba986baacab099b5",
  "1c295acb747aa26680622755d1bd9712ad5bb3c01669ff9a0b3d6512ad4a01c6",
  "305dc7f3620ba807fd2e864c99094ef83a461fe048daed68096fd3d890b6f6e2",
  "374646084d1031ec5af85efb0513f83e78ed376d971eacbc084f2a8286ca32b9",
  "391149df7df69f45f637bc5ebbff91e1601b839e9878e9fdf540e714d511072e",
  "3de2b64be80ba47584cbf5f60e994b240a5eeed7ac5f5b273a927ce9f22d0ca2",
  "48645bce32140eb84418a2651dd25758a0f53b569e70132546a15e8e2d13d6fe",
  "52665369f4f85e9bd3b491749fda68d1b4e96185048ae3aef5856a4af3889952",
  "5509c3f3251311f93a554e948ff70e0af5c16df0c85e9b34fe794ce2164f01e3",
  "5e1d26ff1c95e54564ecd8539a35fb526735da0c31a3ad207b20a533e0dcbad8",
  "62ee15ea6682c87bb2a5a03d29d9cd9a3020880fb457f142217c6dc28b7de6ea",
  "6b70b9847addc90f04241e886b2525ec0b762467dc5f505b8638dcaf219e05d3",
  "6cfeacd2f95aea25df0ee05246fff37bbf15d3598ca629a5f984cbdb58d802bc",
  "6fab68f2db4caf6953418eb0c3fc4536e95795bed6ae9baad3044c165739d505",
  "7221e992070df89060cdef720b1cf2b306155565dbf4ae1fce1f0055d13b0168",
  "7aa03f91cc05b9dbe5253e5661b1885753d906585accd474875e32b93ab57ed0",
  "7bc7ab851d9c0d6f63772db1928ee96b498c48416896cd230dcb67bd7a2f6ff0",
  "81953b523de6614eb95e290eec4034ce1a450234ce809a4939615d7116237f34",
  "886d82062a154c0c2bdac8f62b1bc8cb8c77f0540a2aa0e846cf16d1452450eb",
  "8958a7f88f3f679bccc633e1bdae2033167f9584fdbb85fe2aae73822c82d968",
  "8bba9b286ac7167f779149bf2bfa18bbe2d5b89ae54422ba55b897d59aaba23f",
  "8c6825f6ab8287464d0e6ccc06254422f10c4b3af334ab8c9375b048d54d381d",
  "93368e1282f0092097161b289fcd282f6d0cbd01e242346bbea4870247dc2223",
  "94afb464751b2f1384ccfc529899d0d034308a468b24239bd4a1aec2764b32e7",
  "9ea6e22407e8d78f7e0e4dde77007d03efe97419fa24800c84870ff1533ca5b0",
  "9f1b7d551ef135dc72561f757ce42c667dc3fb05a189faf057592bbff45dfcb0",
  "a42f704bc4cbdcf1dac4f1c17cef6351c890b5b69d7954424daa70b6848df173",
  "b17cdeeae236a4711971e466c8032230aa942346134cebad19f5ef073c3b8609",
  "b3b8786e62ee3c3b73f23f06d7a4354b4f09315412f1b134c18faf5c93e8f5dc",
  "b442f8a8445b012fb3bf2c25a422a9f15593072c57aaa849bcb504109412729e",
  "bfcd92c145e480879207259bfb92c80698ec1e1aedc57110d937e9d106ecf296",
  "c0bce690671995acc170d90243b6b3664d2599783735113d2478893806fed1d0",
  "c5d75d19907047ce718898318f6a3d9ad05f7b599832e353c2737f369c8826c8",
  "d04656bdba1b5d92897f1b98e33b88f3c61cc5c38b70a4f6c73847074199cf7a",
  "d219827075af7aaaec9319325bbc0472631d0631785608f15e0dc149eb9c0493",
  "dc350d352a803599ad60b1d8d8a379546880781532a8183d919f736b7ec7cab6",
  "ea59e54c39dffc22c46a9328f2ce115389fddad310f121847ea59ee56afeadf7",
  "ef4c32be13361867ef88dd907fa8696325e3c20164273ee9a88ea38daf34035d",
  "f86b5b282036cc9058a93148313b5f9d6bd69805593f30d28d5cea8bdf921315",
  "fc2e723e34b431339ac44af232bf6eb9d3703de8739a09ef6c74fdd9f2288bc2",
  "fc70c03f415b89e571de37a11c472987f6ebf8da303059722154db2ec4f5e576",
  "fedbe0075f724c77265046b8bb77fd69a6566a391dc37b6042c89b34b9f6fd5e"
]);
 async function isPilotRegion(src){
   if(src.rows!==80 || src.cols!==80 || src.data.length!==19200)return false;
   try{
     const digest=await crypto.subtle.digest('SHA-256',src.data.slice());
     const id=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
     return pilotRegions.has(id);
   }catch{return false;}
 }
 async function analyze(img,file,chart,useNotes,progress){
   await validate(file);
   await img.decode();
   const src=readPixels(img);
   let visual=null,square=null,tile=null;
   let out;
   try{
     const replay=!chart && await isPilotRegion(src);
     square=replay?src.clone():crop(src);
     tile=replay?square.clone():resize(square,cfg.detail);
     const quality=measures(src,tile);
     // The archived digital test used the full tiles without a camera gate.
     const issues=replay?[]:failures(quality);
     out={version:cfg.model,policy:'registered-tiles-v2.1',preprocessing:replay?cfg.preprocessing:null,
       threshold:replay?cfg.threshold:null,field_fraction:chart?null:replay?1:cfg.field_fraction,
       task:replay?'pilot_replay':'quality_only',quality,issues,gate:replay?'archived':'provisional',
       outcome:'uncertain',confidence:null,probability:null,description:null,
       reason:null,model:null,notice:"Image research only. PANIT cannot diagnose or rule out melanoma, psoriasis or other conditions. Seek prompt medical care for a suspicious spot."};
     if(chart){
       if(issues.length)out.reason='retake';
       else {out.outcome='chart';out.reason='chartOnly';}
       return out;
     }
     if(!replay){
       out.outcome='unsupported';
       out.reason='outsideStudy';
       return out;
     }
      const p=await predict(prepare(tile));
     out.probability=p;out.confidence=Math.max(p,1-p);out.model=cfg.sha;
     if(out.confidence<cfg.threshold)out.reason='low';
     else out.outcome=p>=.5?'marked_reference':'clear_reference';
     if(useNotes)try{visual=clipTensor(square);}catch(e){out.description_error='noVlm';}
   }finally{tile?.delete();square?.delete();src.delete();}
   if(visual)try{out.description=await describe(visual,progress);}catch(e){console.warn('Visual notes unavailable',e);out.description_error='noVlm';}
   return out;
 }
 return {init,analyze,full};
})();
