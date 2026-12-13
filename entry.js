// One Image: The Cat Is Innocent bounty entry; writes output/entry.png, entry.png and $MAKEFUN_OUTPUT_DIR/entry.png.
'use strict';
// RGB raster drawing and a PNG encoder using Node built-ins only.
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const W=1024,H=1024,buf=Buffer.alloc(W*H*3),K=[55,43,37],O=[239,139,49],B=[61,176,228],C=[249,231,194],F=[224,184,133],S=[190,91,35];
function put(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=W||y>=H)return;let i=(y*W+x)*3;buf[i]=c[0];buf[i+1]=c[1];buf[i+2]=c[2];}
function disk(cx,cy,r,c){for(let y=Math.max(0,Math.floor(cy-r));y<=Math.min(H-1,Math.ceil(cy+r));y++)for(let x=Math.max(0,Math.floor(cx-r));x<=Math.min(W-1,Math.ceil(cx+r));x++)if((x-cx)**2+(y-cy)**2<=r*r)put(x,y,c);}
function line(p,c,w=8){for(let j=1;j<p.length;j++){let [x,y]=p[j-1],[a,b]=p[j],n=Math.ceil(Math.hypot(a-x,b-y));for(let k=0;k<=n;k++){let t=k/Math.max(1,n);disk(x+(a-x)*t,y+(b-y)*t,w/2,c);}}}
function rect(x0,y0,x1,y1,c){for(let y=Math.max(0,y0|0);y<Math.min(H,y1|0);y++)for(let x=Math.max(0,x0|0);x<Math.min(W,x1|0);x++)put(x,y,c);}
function ellipse(cx,cy,rx,ry,fill,stroke=K,sw=10){for(let y=Math.max(0,Math.floor(cy-ry-sw));y<=Math.min(H-1,Math.ceil(cy+ry+sw));y++)for(let x=Math.max(0,Math.floor(cx-rx-sw));x<=Math.min(W-1,Math.ceil(cx+rx+sw));x++){let q=((x-cx)/rx)**2+((y-cy)/ry)**2;if(fill&&q<=1)put(x,y,fill);if(stroke&&q<=1&&q>=Math.max(0,1-sw/Math.min(rx,ry)))put(x,y,stroke);}}
function polygon(p,c,outline=K,w=8){let lo=Math.max(0,Math.floor(Math.min(...p.map(v=>v[1])))),hi=Math.min(H-1,Math.ceil(Math.max(...p.map(v=>v[1]))));for(let y=lo;y<=hi;y++){let xs=[];for(let i=0,j=p.length-1;i<p.length;j=i++){let a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y))xs.push((b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]);}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)for(let x=Math.ceil(xs[i]);x<=Math.floor(xs[i+1]);x++)put(x,y,c);}if(outline)line(p.concat([p[0]]),outline,w);}
function rr(x0,y0,x1,y1,r,c){rect(x0+r,y0,x1-r,y1,c);rect(x0,y0+r,x1,y1-r,c);for(let [x,y] of [[x0+r,y0+r],[x1-r,y0+r],[x0+r,y1-r],[x1-r,y1-r]])disk(x,y,r,c);line([[x0+r,y0],[x1-r,y0],[x1,y0+r],[x1,y1-r],[x1-r,y1],[x0+r,y1],[x0,y1-r],[x0,y0+r],[x0+r,y0]],K,12);}
// Background and floor.
rect(0,0,W,682,C);rect(0,682,W,H,F);line([[0,682],[1023,682]],K,8);
// Cat's curled tail, body, head, ears and face.
ellipse(315,685,136,154,O);ellipse(304,711,92,94,F,null,0);ellipse(385,628,194,225,O,K,15);ellipse(389,283,168,173,O,K,15);
polygon([[234,230],[222,103],[340,175]],O);polygon([[447,175],[550,102],[539,236]],O);
line([[275,292],[300,310],[326,292]],K,11);line([[421,292],[447,310],[474,292]],K,11);polygon([[365,325],[384,325],[375,340]],[242,133,148],K,4);line([[375,340],[375,354],[357,365]],K,7);line([[375,354],[393,365]],K,7);
for(let p of [[[258,341],[330,350]],[[252,366],[326,365]],[[419,350],[493,341]],[[423,365],[500,366]]])line(p,K,6);
for(let p of [[[296,177],[322,207],[344,214]],[[373,159],[377,197],[377,218]],[[454,177],[430,207],[408,214]],[[235,480],[287,506],[319,510]],[[527,486],[475,510],[447,513]]])line(p,S,16);
rr(263,643,369,817,48,O);rr(381,643,490,817,48,O);ellipse(315,801,66,38,B,K,9);ellipse(436,801,66,38,O,K,9);ellipse(394,79,108,31,null,[255,186,38],15);
// Tipped glass bowl, rim and water.
ellipse(815,662,115,115,[190,231,239],K,13);ellipse(712,662,37,80,[222,246,243],K,12);line([[757,587],[785,609],[813,639]],[255,255,255],12);
polygon([[683,723],[728,707],[779,727],[813,748],[773,774],[720,786],[662,779],[609,793],[551,780],[518,753],[540,733],[590,742],[634,720]],B,null);line([[540,753],[594,760],[650,744]],[143,225,246],8);
// Upright accusing goldfish, unharmed.
ellipse(770,733,54,32,[248,153,47],K,9);polygon([[724,730],[680,696],[682,755]],[248,153,47]);ellipse(788,721,10,10,[255,255,255],K,4);ellipse(790,722,4,5,K,K,1);line([[806,739],[823,735]],K,5);
// Wet prints shrink along the arc toward the bowl, ending at the blue paw.
function paw(cx,cy,s,flip){ellipse(cx,cy,20*s,15*s,B,null,0);for(let [dx,dy] of [[-23,-23],[-8,-32],[10,-32],[25,-22]])ellipse(cx+(flip?-dx:dx)*s,cy+dy*s,8*s,8*s,B,null,0);}
for(let p of [[750,800,1.08,0],[700,835,1.0,1],[640,860,.92,0],[575,884,.88,1],[510,900,.84,0],[452,892,.80,1],[402,874,.76,0]])paw(...p);
function crc(b){let c=0xffffffff;for(const x of b){c^=x;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^0xffffffff)>>>0;}
function chunk(t,d){let tb=Buffer.from(t),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(d.length);c.writeUInt32BE(crc(Buffer.concat([tb,d])));return Buffer.concat([n,tb,d,c]);}
function png(){let raw=Buffer.alloc(H*(W*3+1));for(let y=0;y<H;y++){let o=y*(W*3+1);raw[o]=0;buf.copy(raw,o+1,y*W*3,(y+1)*W*3);}let ih=Buffer.alloc(13);ih.writeUInt32BE(W,0);ih.writeUInt32BE(H,4);ih[8]=8;ih[9]=2;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
function valid(file){try{let b=fs.readFileSync(file);return b.length>=24&&b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))&&b.toString('ascii',12,16)==='IHDR'&&b.readUInt32BE(16)===W&&b.readUInt32BE(20)===H;}catch{return false;}}
function writeOrVerify(file,data){try{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,data);}catch(err){if(valid(file))return;throw new Error(`failed to write or verify ${file}`,{cause:err});}}
let image=png(),grader=process.env.MAKEFUN_OUTPUT_DIR||'/output';for(const f of ['output/entry.png','entry.png',path.join(grader,'entry.png')])writeOrVerify(f,image);console.log('1024x1024');
