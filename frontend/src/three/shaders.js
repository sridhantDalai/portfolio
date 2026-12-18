export const noise3 = /* glsl */ `
float hash3(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm3(vec3 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise3(p);p*=2.03;a*=.5;}return v;}
`

export const terrainVert = /* glsl */ `
uniform float uTime;
varying float vH;
varying vec3 vWorld;
${noise3}
void main(){
  vec3 p = position;
  float side = smoothstep(5.0, 16.0, abs(p.x));
  float n = fbm3(vec3(p.x*0.07, 0.0, p.z*0.07)) * 1.3;
  float ridge = 1.0 - abs(noise3(vec3(p.x*0.05, 3.1, p.z*0.05))*2.0-1.0);
  float h = (n*0.65 + ridge*0.55) * side * 11.0;
  p.y += h - 0.4;
  vH = h;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`

export const terrainFrag = /* glsl */ `
uniform float uTime;
uniform float uCamZ;
uniform vec3 uLow;
uniform vec3 uHigh;
uniform vec3 uHorizon;
varying float vH;
varying vec3 vWorld;
void main(){
  vec2 g = vWorld.xz / 2.4;
  vec2 grid = abs(fract(g - 0.5) - 0.5) / fwidth(g);
  float line = 1.0 - min(min(grid.x, grid.y), 1.0);
  float d = abs(vWorld.z - uCamZ);
  float fade = 1.0 - smoothstep(25.0, 140.0, d);
  float wave = pow(0.5 + 0.5*sin(vWorld.z*0.12 + uTime*2.2), 6.0);
  vec3 col = mix(uLow, uHigh, clamp(vH/9.0, 0.0, 1.0));
  vec3 base = vec3(0.015, 0.0, 0.05) + col*0.04*clamp(vH/6.0,0.,1.);
  vec3 c = base + col * line * (1.1 + wave*1.6);
  gl_FragColor = vec4(mix(uHorizon, c, fade), 1.0);
}
`

export const skyVert = /* glsl */ `
varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`
export const skyFrag = /* glsl */ `
uniform vec3 uHorizon; uniform vec3 uTop; uniform vec3 uMid;
varying vec3 vDir;
void main(){
  float y = vDir.y;
  vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.18, y));
  c = mix(c, uTop, smoothstep(0.15, 0.7, y));
  gl_FragColor = vec4(c, 1.0);
}
`

export const sunFrag = /* glsl */ `
uniform float uTime;
varying vec2 vUv;
void main(){
  vec2 p = vUv - 0.5;
  float r = length(p);
  if (r > 0.5) discard;
  float y = vUv.y;
  float band = sin(y*70.0 - uTime*2.0);
  float th = mix(1.01, -0.75, smoothstep(0.58, 0.02, y));
  if (y < 0.58 && band > th) discard;
  vec3 col = mix(vec3(1.0,0.1,0.55), vec3(1.0,0.82,0.28), smoothstep(0.05, 0.95, y));
  gl_FragColor = vec4(col*1.05, 1.0);
}
`
export const uvVert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
`
export const glowFrag = /* glsl */ `
uniform vec3 uColor; uniform float uStrength;
varying vec2 vUv;
void main(){
  float r = length(vUv-0.5)*2.0;
  float a = pow(max(1.0-r,0.0), 2.6) * uStrength;
  gl_FragColor = vec4(uColor*a, a);
}
`

export const planetVert = /* glsl */ `
varying vec3 vN; varying vec3 vP; varying vec3 vView;
void main(){
  vP = position;
  vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}
`
export const planetFrag = /* glsl */ `
uniform vec3 uA; uniform vec3 uB; uniform float uTime; uniform float uSeed; uniform float uHover;
varying vec3 vN; varying vec3 vP; varying vec3 vView;
${noise3}
void main(){
  vec3 p = normalize(vP)*2.0 + uSeed;
  float warp = fbm3(p*1.3 + vec3(0.0, uTime*0.08, 0.0));
  float bands = fbm3(vec3(p.x*0.7, p.y*3.2 + warp*2.4, p.z*0.7));
  vec3 col = mix(uA*0.35, uA, smoothstep(0.25,0.55,bands));
  col = mix(col, uB, smoothstep(0.55,0.78,bands));
  float light = max(dot(vN, normalize(vec3(0.5,0.6,0.7))), 0.0)*0.85 + 0.2;
  float fres = pow(1.0 - max(dot(vN, vView), 0.0), 2.4);
  vec3 c = col*light + fres*uB*(1.3 + uHover*1.5) + uHover*col*0.45;
  gl_FragColor = vec4(c, 1.0);
}
`
export const atmoFrag = /* glsl */ `
uniform vec3 uColor; uniform float uHover;
varying vec3 vN; varying vec3 vP; varying vec3 vView;
void main(){
  float i = pow(clamp(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 0.0, 1.0), 3.0) * (1.6 + uHover*2.0);
  gl_FragColor = vec4(uColor*i, i);
}
`

export const portalFrag = /* glsl */ `
uniform vec3 uColor; uniform float uTime; uniform float uHover;
varying vec2 vUv;
void main(){
  vec2 p = (vUv-0.5)*2.0;
  float r = length(p);
  if (r > 1.0) discard;
  float a = atan(p.y, p.x);
  float sw = sin(a*5.0 + r*14.0 - uTime*(3.0+uHover*4.0));
  float sw2 = sin(a*3.0 - r*9.0 + uTime*2.0);
  float v = smoothstep(0.2, 1.0, sw*0.5+0.5) * 0.7 + smoothstep(0.5,1.0,sw2*0.5+0.5)*0.4;
  float core = pow(1.0 - r, 2.5);
  vec3 c = uColor * (v*(0.55 + uHover*0.7)) * smoothstep(1.0, 0.6, r) + vec3(1.0)*core*0.6;
  float alpha = clamp(v*0.9 + core, 0.0, 1.0) * smoothstep(1.0, 0.85, r);
  gl_FragColor = vec4(c, alpha);
}
`
