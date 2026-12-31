// A depth-tested parametric mesh. Three position buffers let the GPU blend
// topologies while preserving the material coordinates along every ridge.
const vertex = `#version 300 es
precision highp float;
layout(location=0) in vec3 knot;
layout(location=1) in vec3 orbit;
layout(location=2) in vec3 wave;
layout(location=3) in vec2 uv;
uniform vec3 weights;
uniform vec4 controls;
uniform vec3 pointer;
uniform vec3 impulse;
uniform float clock;
out vec3 viewPosition;
out vec2 surface;
mat2 rotate2(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 float t=uv.x*6.283185;
 vec3 p=knot*weights.x+orbit*weights.y+wave*weights.z;
 p.y+=.48*weights.z*cos(3.*t+clock*2.+uv.y*4.);
 p.z+=.18*sin(3.*t+clock*1.2);
 p.xz=rotate2(controls.x*.97+.32*cos(clock*.38))*p.xz;
 p.yz=rotate2(.42*sin(clock*.62+.9)-controls.y*.91)*p.yz;
 p.xy=rotate2(-.36+.21*sin(clock*.56)+controls.x*.5+controls.z*.98)*p.xy;
 float persp=1.-p.z*.065;
 float scale=(62.+1.8*sin(clock*1.3)+controls.w*2.)*(1.-.17*controls.z);
 vec2 screen=vec2(300.,274.)+p.xy*scale/persp;
 vec2 delta=screen-pointer.xy;
 float lens=pointer.z*12000./(12000.+dot(delta,delta));
 screen+=lens*(delta*.35+vec2(-delta.y,delta.x)*.24);
 p.z+=.45*lens;
 if(impulse.z<1.45){
  vec2 ray=screen-impulse.xy;
  float d=length(ray),q=(d-impulse.z*440.)/38.;
  float swell=exp(-q*q)*(1.-impulse.z/1.45);
  screen+=ray/(d+1.)*26.*swell;p.z+=swell*.35;
 }
 viewPosition=vec3((screen-vec2(300.,274.))*persp/scale,p.z);
 surface=uv;
 gl_Position=vec4((screen/300.-1.)*vec2(1.,-1.)*persp,-p.z*.125,persp);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 viewPosition;
in vec2 surface;
uniform float clock;
out vec4 color;
void main(){
 vec3 normal=normalize(cross(dFdx(viewPosition),dFdy(viewPosition)));
 vec3 eye=normalize(vec3(0.,0.,15.)-viewPosition);
 if(dot(normal,eye)<0.)normal=-normal;
 vec3 r=reflect(-eye,normal);
 float edge=pow(1.-max(0.,dot(eye,normal)),2.4);
 float light=clamp(.46+dot(normal,normalize(vec3(-.55,-.68,.5)))*.5,0.,1.);
 float key=pow(max(0.,1.-abs(r.y+.52+.32*r.x)),9.);
 float strip=pow(max(0.,1.-abs(r.x-.58+.2*r.y)),15.);
 float depth=smoothstep(-2.5,2.5,viewPosition.z);
 float v=surface.y*72.;
 float line=1.-smoothstep(.045,.055+fwidth(v)*.62,abs(fract(v)-.5));
 line*=1.-smoothstep(.42,1.5,fwidth(v));
 float pulse=pow(.5+.5*cos(18.84956*surface.x+6.28318*surface.y-clock*2.4),9.);
 vec3 base=mix(vec3(.012,.064,.066),vec3(.12,.57,.43),light*light);
 base+=vec3(.5,.85,.77)*(key*.76+strip*.58+edge*.85);
 base+=vec3(.36,.8,.65)*line*(.18+.4*light+.55*pulse);
 base+=vec3(.15,.38,.32)*pulse*.35;
 color=vec4(base*(.54+.58*depth),1.);
}`;
export function makeSurface(canvas, state, surfaces) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [kind, src] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const n = 128,
    m = 288,
    cols = m + 1;
  const shapes = surfaces(n, m),
    uv = [],
    indices = [],
    buffers = [];
  for (let row = 0; row <= n; row++)
    for (let col = 0; col <= m; col++) {
      uv.push(col / m, row / n);
      const i = row * cols + col;
      if (col < m && row < n)
        indices.push(i, i + 1, i + cols, i + 1, i + cols + 1, i + cols);
    }
  const bind = (target, data) => {
    const buf = gl.createBuffer();
    buffers.push(buf);
    gl.bindBuffer(target, buf);
    gl.bufferData(target, data, gl.STATIC_DRAW);
  };
  shapes.forEach((shape, i) => {
    const joined = new Float32Array((n + 1) * cols * 3);
    joined.set(shape);
    // Close both tubes while leaving the wave sheet open.
    joined.set(
      shape.subarray(
        i === 2 ? (n - 1) * cols * 3 : 0,
        i === 2 ? n * cols * 3 : cols * 3,
      ),
      n * cols * 3,
    );
    bind(gl.ARRAY_BUFFER, joined);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 0, 0);
  });
  bind(gl.ARRAY_BUFFER, new Float32Array(uv));
  gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 0, 0);
  bind(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices));
  gl.enable(gl.DEPTH_TEST);
  gl.viewport(0, 0, canvas.width, canvas.height);
  const [clock, controls, pointer, impulse, weights] = [
    "clock",
    "controls",
    "pointer",
    "impulse",
    "weights",
  ].map((name) => gl.getUniformLocation(program, name));
  function render(t, p, w) {
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(clock, t);
    gl.uniform4f(controls, p.x, p.y, p.scroll, p.speed);
    gl.uniform3f(pointer, p.mx, p.my, p.force);
    gl.uniform3f(impulse, state.tx || 0, state.ty || 0, t - state.tap);
    gl.uniform3fv(weights, w);
    gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
  }
  render.dispose = () => {
    buffers.forEach((b) => gl.deleteBuffer(b));
    gl.deleteProgram(program);
  };
  return render;
}
