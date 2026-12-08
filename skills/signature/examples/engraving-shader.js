// Worked example of an engraved curved form. Study the method and adapt the shape to your product.
// Markup it expects: <div class=engraving><svg viewBox='0 0 480 600'> .sky and .band groups </svg><img still><canvas></div>
// The engraving. The lace frame is drawn as SVG curves; the curved form is one small fragment shader
// (a bent, tapered tube, shaded, then cut into engraver's lines that swell in shadow).
// The light follows the pointer with a little mass. Fine pointers only; still under Reduce Motion.
(function(){
  var note = document.querySelector('.engraving');
  if (!note) return;
  var NS = 'http://www.w3.org/2000/svg', TAU = Math.PI * 2;
  function path(d, parent){ var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); parent.appendChild(p); }

  // Sky: fine wavy rules behind the form
  var sky = note.querySelector('.sky'), y, x, d;
  for (y = 52; y < 552; y += 5){
    d = '';
    for (x = 44; x <= 436; x += 8) d += (x === 44 ? 'M' : 'L') + x + ' ' + (y + 1.6 * Math.sin(x / 21 + y / 34)).toFixed(1);
    path(d, sky);
  }
  // Lace: phase-shifted waves around an oval, the way a guilloche lathe lays them down
  function lace(parent, cx, cy, rx, ry, waves){
    waves.forEach(function(w){
      for (var j = 0; j < w[1]; j++){
        d = '';
        for (var i = 0; i <= 1440; i++){
          var a = i / 1440 * TAU, m = w[2] * Math.sin(w[0] * a + j * TAU / w[1]);
          d += (i ? 'L' : 'M') + (cx + (rx + m) * Math.cos(a)).toFixed(1) + ' ' + (cy + (ry + m) * Math.sin(a)).toFixed(1);
        }
        path(d + 'Z', parent);
      }
    });
  }
  lace(note.querySelector('.band'), 240, 300, 207, 267, [[44, 6, 13], [22, 4, 13]]);
  // The same lace closes the studio note as a seal
  var seal = document.querySelector('.seal .band');
  if (seal) lace(seal, 100, 100, 77, 77, [[26, 6, 15], [13, 4, 15]]);

  var cv = note.querySelector('canvas');
  var gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  if (!gl) return;
  gl.getExtension('OES_standard_derivatives');
  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var FS = [
    '#extension GL_OES_standard_derivatives : enable',
    'precision highp float;',
    'uniform vec2 uRes; uniform vec3 uL; uniform float uInk; uniform float uYaw; uniform float uWide;',
    'const float A = 0.80;',
    'float map(vec3 p, out float u, out float phi){',
    '  vec2 q = vec2(p.x, p.y - 0.86);',
    '  float t = clamp(atan(q.x, -q.y), -A, A * 1.2);',
    '  vec2 n = vec2(sin(t), -cos(t));',
    '  vec3 d = vec3(q - n, p.z);',
    '  phi = atan(p.z, dot(d.xy, n));',
    '  u = t / A;',
    '  float body = 0.215 * pow(max(0.0, 1.0 - pow(abs(u), 2.4) * (u > 0.0 ? 0.80 : 0.90)), 0.6);',
    '  float stem = 0.045 + 0.014 * smoothstep(1.1, 1.2, u);',
    '  float r = mix(body, stem, smoothstep(0.9, 1.05, u));',
    '  r *= 1.0 + 0.04 * cos(5.0 * phi + 0.5) * (1.0 - smoothstep(0.8, 1.0, abs(u)));',
    '  return length(d) - r;',
    '}',
    'mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }',
    'mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }',
    'mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }',
    'float line(float v, float w){',
    '  float f = abs(fract(v) - 0.5) * 2.0, a = fwidth(v) * 2.0;',
    '  return (1.0 - smoothstep(w - a, w + a, f)) * smoothstep(0.03, 0.12, w);',
    '}',
    'void main(){',
    '  float px = 1.6 / uRes.y;',
    '  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) * px + vec2(0.05, 0.0);',
    '  mat3 M = rz(-0.45) * rx(0.42) * ry(uYaw);',
    '  vec3 ro = M * vec3(uv, 3.0), rd = M * vec3(0., 0., -1.), L = normalize(M * uL);',
    '  float t = 1.8, u, phi, d, minD = 1.0; bool hit = false; vec3 p;',
    '  for (int i = 0; i < 72; i++){',
    '    p = ro + rd * t; d = map(p, u, phi); minD = min(minD, d);',
    '    if (d < 0.0012){ hit = true; break; }',
    '    t += d * 0.8; if (t > 4.4) break;',
    '  }',
    '  vec3 ink = vec3(0.102, 0.078, 0.027), accent = vec3(1.0, 0.824, 0.247);',
    '  if (!hit){',
    '    float a = (1.0 - smoothstep(0.004, 0.004 + px * 1.5, minD)) * uInk;',
    '    // Cast shadow on the oval: the same cut, laid at a slant, swelling where the form blocks the light',
    '    vec2 b = (gl_FragCoord.xy - 0.5 * uRes) / vec2(uRes.x / uWide, uRes.y);',
    '    float inside = 1.0 - smoothstep(0.94, 1.0, length(b / vec2(0.396, 0.417)));',
    '    float sd = map(M * vec3(uv + uL.xy * (0.3 / uL.z), 0.0), u, phi);',
    '    float sh = (1.0 - smoothstep(-0.06, 0.2, sd)) * inside * uInk;',
    '    a = max(a, line((uv.x + uv.y) / 0.02, sh * 0.62) * 0.8);',
    '    gl_FragColor = vec4(ink * a, a); return;',
    '  }',
    '  float e = 0.002, u2, p2;',
    '  vec3 n = normalize(vec3(',
    '    map(p + vec3(e, 0., 0.), u2, p2) - map(p - vec3(e, 0., 0.), u2, p2),',
    '    map(p + vec3(0., e, 0.), u2, p2) - map(p - vec3(0., e, 0.), u2, p2),',
    '    map(p + vec3(0., 0., e), u2, p2) - map(p - vec3(0., 0., e), u2, p2)));',
    '  float diff = max(dot(n, L), 0.0), rim = pow(1.0 - max(dot(n, -rd), 0.0), 2.0);',
    '  float lum = clamp(0.10 + 1.0 * diff - 0.30 * rim, 0.0, 1.0);',
    '  lum *= 1.0 - 0.85 * smoothstep(-0.90, -0.99, u) - 0.7 * smoothstep(1.15, 1.2, u);',
    '  float spec = pow(max(dot(reflect(-L, n), -rd), 0.0), 18.0);',
    '  float dark = (1.0 - lum) * uInk;',
    '  float wob = 0.06 * sin(u * 11.0 + phi * 3.0) + 0.04 * sin(u * 37.0 - phi * 5.0);',
    '  float i1 = line(phi / 6.2832 * 30.0 + wob * 0.6, clamp((0.12 * uInk + 0.9 * dark + wob) * (1.0 - smoothstep(0.25, 0.7, spec)), 0.0, 0.94));',
    '  float i2 = line(u * A / 0.03 + phi * 2.2, clamp((dark - 0.42) * 1.25, 0.0, 0.7));',
    '  gl_FragColor = vec4(mix(accent, ink, max(i1, i2)), 1.0);',
    '}'
  ].join('\n');
  function sh(type, src){ var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  var U = {}; ['uRes', 'uL', 'uInk', 'uYaw', 'uWide'].forEach(function(k){ U[k] = gl.getUniformLocation(pr, k); });

  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rest = { x: -0.55, y: 0.6 }, cur = { x: rest.x, y: rest.y }, aim = { x: rest.x, y: rest.y };
  var ink = still ? 1 : 0, t0 = 0, raf = 0;
  function draw(){
    var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (!w || !h) return;
    if (cv.width !== w || cv.height !== h){ cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    var z = 0.75, len = Math.sqrt(cur.x * cur.x + cur.y * cur.y + z * z);
    gl.uniform2f(U.uRes, w, h);
    gl.uniform3f(U.uL, cur.x / len, cur.y / len, z / len);
    gl.uniform1f(U.uInk, ink);
    gl.uniform1f(U.uYaw, cur.x * 0.12);
    gl.uniform1f(U.uWide, r.width / note.getBoundingClientRect().width);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    note.classList.add('live');
  }
  function tick(now){
    raf = 0;
    if (ink < 1){ if (!t0) t0 = now; var k = Math.min((now - t0) / 900, 1); ink = 1 - Math.pow(1 - k, 3); }
    cur.x += (aim.x - cur.x) * 0.08; cur.y += (aim.y - cur.y) * 0.08;
    draw();
    if (ink < 1 || Math.abs(aim.x - cur.x) > 0.002 || Math.abs(aim.y - cur.y) > 0.002) raf = requestAnimationFrame(tick);
  }
  function wake(){ if (!raf) raf = requestAnimationFrame(tick); }
  if (still) draw(); else wake();
  addEventListener('resize', function(){ if (still) draw(); else wake(); });
  if (!still && matchMedia('(hover: hover) and (pointer: fine)').matches){
    addEventListener('pointermove', function(e){
      var r = note.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / innerWidth * 2.4, dy = ((r.top + r.height / 2) - e.clientY) / innerHeight * 2.4;
      aim.x = Math.max(-1.2, Math.min(1.2, dx)); aim.y = Math.max(-0.9, Math.min(1.2, dy));
      wake();
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', function(){ aim.x = rest.x; aim.y = rest.y; wake(); });
  }
})();
