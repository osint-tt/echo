(function(){"use strict";const _="attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}",x=`precision mediump float;varying vec2 v;uniform sampler2D tex;uniform float T,A,C,R,Y;uniform vec2 S;
vec2 cover(vec2 u){
  if(R>S.x){float k=S.x/R;return vec2(u.x,u.y*k+Y*(1.-k));}
  float k=R/S.x;return vec2((u.x-.5)*k+.5,u.y);
}
void main(){
  vec2 u=v;float t=T;
  float z=1.12+.025*sin(t*.21);
  u=(u-.5)/z+.5;
  vec2 d=vec2(0.);
  d.x+=sin(u.y*5.1+t*.43)*.012+sin(u.y*9.3-t*.31+u.x*3.)*.006;
  d.y+=cos(u.x*4.7-t*.37)*.012+cos(u.x*8.1+t*.27+u.y*2.)*.006;
  d+=vec2(sin((u.y+d.y)*6.3+t*.19),cos((u.x+d.x)*5.7-t*.23))*.007;
  vec3 col=texture2D(tex,cover(u+d*A)).rgb;
  col*=1.+C*.06*sin(t*.5+u.y*3.+u.x*2.);
  gl_FragColor=vec4(col,1.);
}`;let r=null,a=null,i=()=>null,s=!1,f=!1,T=!1,R=Math.random()*100,l=0,c=0;const v=t=>typeof self.requestAnimationFrame=="function"?self.requestAnimationFrame(t):setTimeout(()=>t(performance.now()),16),A=t=>typeof self.cancelAnimationFrame=="function"?self.cancelAnimationFrame(t):clearTimeout(t);function u(){r&&(r.uniform1f(i("T"),R),r.drawArrays(r.TRIANGLE_STRIP,0,4))}function d(t){if(!s)return;const e=Math.min(.1,(t-l)/1e3);l=t,R+=e*2,u(),c=v(d)}function p(t){const e=t&&f&&!T;e!==s&&(s=e,A(c),s&&(l=performance.now(),c=v(d)))}function g(t,e){!r||!a||(a.width=Math.max(1,t),a.height=Math.max(1,e),r.viewport(0,0,a.width,a.height),r.uniform1f(i("R"),a.width/a.height),f&&u())}async function S(t){if(a=t.canvas,a.addEventListener("webglcontextlost",n=>{n.preventDefault(),s=!1,A(c),self.postMessage({type:"lost"})}),T=t.still,r=a.getContext("webgl",{antialias:!1,premultipliedAlpha:!1}),!r)return void self.postMessage({type:"fail"});const e=r,h=(n,E)=>{const m=e.createShader(n);return e.shaderSource(m,E),e.compileShader(m),m},o=e.createProgram();if(e.attachShader(o,h(e.VERTEX_SHADER,_)),e.attachShader(o,h(e.FRAGMENT_SHADER,x)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return void self.postMessage({type:"fail"});e.useProgram(o);const P=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,P),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const y=e.getAttribLocation(o,"p");e.enableVertexAttribArray(y),e.vertexAttribPointer(y,2,e.FLOAT,!1,0,0),i=n=>e.getUniformLocation(o,n),e.uniform1f(i("A"),1.7),e.uniform1f(i("C"),1.9),e.uniform1f(i("Y"),t.anchor);try{const n=await createImageBitmap(await(await fetch(t.url)).blob()),E=e.createTexture();e.bindTexture(e.TEXTURE_2D,E),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGB,e.RGB,e.UNSIGNED_BYTE,n),e.uniform2f(i("S"),n.width/n.height,0),n.close()}catch{return void self.postMessage({type:"fail"})}f=!0,g(t.w,t.h),u(),self.postMessage({type:"ready"}),p(t.run)}self.onmessage=t=>{const e=t.data;e.type==="init"?S(e):e.type==="size"?g(e.w,e.h):e.type==="run"&&p(e.on)}})();
