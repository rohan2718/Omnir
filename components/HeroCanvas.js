import { useEffect, useRef } from 'react';

export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let animFrame;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      // Fallback: CSS animation
      return;
    }

    // Simple WebGL gradient mesh animation
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const vsSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;

      float noise(vec2 p) {
        return sin(p.x * 1.2 + u_time * 0.3) * cos(p.y * 0.8 + u_time * 0.2) * 0.5 + 0.5;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution;
        
        float n1 = noise(uv * 3.0 + vec2(u_time * 0.1));
        float n2 = noise(uv * 5.0 - vec2(u_time * 0.07, u_time * 0.09));
        float n3 = noise(uv * 2.0 + vec2(u_time * 0.05));
        
        float combined = (n1 * 0.5 + n2 * 0.3 + n3 * 0.2);
        
        vec3 color1 = vec3(0.969, 0.957, 0.945); // Ivory
        vec3 color2 = vec3(0.937, 0.918, 0.894); // Warm linen  
        vec3 color3 = vec3(0.788, 0.655, 0.420); // Gold accent
        
        vec3 col = mix(color1, color2, combined);
        col = mix(col, color3, max(0.0, combined - 0.65) * 0.15);
        
        gl_FragColor = vec4(col, 1.0);
      }
    `;

    const compileShader = (src, type) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, compileShader(vsSource, gl.VERTEX_SHADER));
    gl.attachShader(program, compileShader(fsSource, gl.FRAGMENT_SHADER));
    gl.linkProgram(program);
    gl.useProgram(program);

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize);
    resize();

    let start = Date.now();
    const render = () => {
      const t = (Date.now() - start) * 0.001;
      gl.uniform1f(timeLoc, t);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      animFrame = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas"
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
