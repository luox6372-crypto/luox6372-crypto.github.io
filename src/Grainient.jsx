import { useEffect, useRef } from 'react'
import { Renderer, Program, Mesh, Triangle } from 'ogl'
import './Grainient.css'

const rgb = (hex) => {
  const match = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return match
    ? [parseInt(match[1], 16) / 255, parseInt(match[2], 16) / 255, parseInt(match[3], 16) / 255]
    : [1, 1, 1]
}

const vertex = `#version 300 es
in vec2 position;
void main(){gl_Position=vec4(position,0.0,1.0);}`

const fragment = `#version 300 es
precision highp float;
uniform vec2 iResolution;
uniform float iTime,uTimeSpeed,uColorBalance,uWarpStrength,uWarpFrequency,uWarpSpeed,uWarpAmplitude,uBlendAngle,uBlendSoftness,uRotationAmount,uNoiseScale,uGrainAmount,uGrainScale,uGrainAnimated,uContrast,uGamma,uSaturation,uZoom;
uniform vec2 uCenterOffset;
uniform vec3 uColor1,uColor2,uColor3;
out vec4 fragColor;
#define S(a,b,t) smoothstep(a,b,t)
mat2 Rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
vec2 hash(vec2 p){p=vec2(dot(p,vec2(2127.1,81.17)),dot(p,vec2(1269.5,283.37)));return fract(sin(p)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);float n=mix(mix(dot(-1.0+2.0*hash(i),f),dot(-1.0+2.0*hash(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(-1.0+2.0*hash(i+vec2(0,1)),f-vec2(0,1)),dot(-1.0+2.0*hash(i+vec2(1)),f-vec2(1)),u.x),u.y);return .5+.5*n;}
void main(){
  float t=iTime*uTimeSpeed;
  vec2 uv=gl_FragCoord.xy/iResolution.xy;
  float ratio=iResolution.x/iResolution.y;
  vec2 p=(uv-.5+uCenterOffset)/max(uZoom,.001);
  float degree=noise(vec2(t*.1,p.x*p.y)*uNoiseScale);
  p.y/=ratio;p*=Rot(radians((degree-.5)*uRotationAmount+180.));p.y*=ratio;
  float amp=uWarpAmplitude/max(uWarpStrength,.001);
  float wt=t*uWarpSpeed;
  p.x+=sin(p.y*uWarpFrequency+wt)/amp;
  p.y+=sin(p.x*(uWarpFrequency*1.5)+wt)/(amp*.5);
  float b=uColorBalance,s=max(uBlendSoftness,0.);
  float x=(p*Rot(radians(uBlendAngle))).x;
  float e0=-.3-b-s,e1=.2-b+s,v0=.5-b+s,v1=-.3-b-s;
  vec3 col=mix(mix(uColor3,uColor2,S(e0,e1,x)),mix(uColor2,uColor1,S(e0,e1,x)),S(v0,v1,p.y));
  vec2 guv=uv*max(uGrainScale,.001);
  if(uGrainAnimated>.5)guv+=vec2(iTime*.05);
  float grain=fract(sin(dot(guv,vec2(12.9898,78.233)))*43758.5453);
  col+=(grain-.5)*uGrainAmount;
  col=(col-.5)*uContrast+.5;
  float luma=dot(col,vec3(.2126,.7152,.0722));
  col=mix(vec3(luma),col,uSaturation);
  col=pow(max(col,0.),vec3(1./max(uGamma,.001)));
  fragColor=vec4(clamp(col,0.,1.),1.);
}`

const Grainient = ({
  color1 = '#395a08', color2 = '#000000', color3 = '#12505b',
  timeSpeed = .25, colorBalance = 0, warpStrength = 1, warpFrequency = 5,
  warpSpeed = 2, warpAmplitude = 50, blendAngle = 0, blendSoftness = .05,
  rotationAmount = 500, noiseScale = 2, grainAmount = .1, grainScale = 2,
  grainAnimated = false, contrast = 1.5, gamma = 1, saturation = 1,
  centerX = 0, centerY = 0, zoom = .9, className = '',
}) => {
  const ref = useRef(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return undefined
    const renderer = new Renderer({ webgl: 2, alpha: true, antialias: false, dpr: 1 })
    const gl = renderer.gl
    host.appendChild(gl.canvas)
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        iResolution: { value: new Float32Array([1, 1]) }, iTime: { value: 0 },
        uTimeSpeed: { value: timeSpeed }, uColorBalance: { value: colorBalance },
        uWarpStrength: { value: warpStrength }, uWarpFrequency: { value: warpFrequency },
        uWarpSpeed: { value: warpSpeed }, uWarpAmplitude: { value: warpAmplitude },
        uBlendAngle: { value: blendAngle }, uBlendSoftness: { value: blendSoftness },
        uRotationAmount: { value: rotationAmount }, uNoiseScale: { value: noiseScale },
        uGrainAmount: { value: grainAmount }, uGrainScale: { value: grainScale },
        uGrainAnimated: { value: grainAnimated ? 1 : 0 }, uContrast: { value: contrast },
        uGamma: { value: gamma }, uSaturation: { value: saturation },
        uCenterOffset: { value: new Float32Array([centerX, centerY]) }, uZoom: { value: zoom },
        uColor1: { value: new Float32Array(rgb(color1)) },
        uColor2: { value: new Float32Array(rgb(color2)) },
        uColor3: { value: new Float32Array(rgb(color3)) },
      },
    })
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })
    const resize = () => {
      const { width, height } = host.getBoundingClientRect()
      renderer.setSize(Math.max(1, width), Math.max(1, height))
      program.uniforms.iResolution.value.set([gl.drawingBufferWidth, gl.drawingBufferHeight])
    }
    const observer = new ResizeObserver(resize)
    observer.observe(host)
    resize()
    let frame = 0
    const start = performance.now()
    const draw = (now) => {
      program.uniforms.iTime.value = (now - start) / 1000
      renderer.render({ scene: mesh })
      frame = requestAnimationFrame(draw)
    }
    const startRendering = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const stopRendering = () => {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
    }
    const onVisibilityChange = () => {
      document.hidden ? stopRendering() : startRendering()
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    startRendering()
    return () => {
      stopRendering()
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
      gl.canvas.remove()
    }
  }, [color1, color2, color3, timeSpeed, colorBalance, warpStrength, warpFrequency, warpSpeed, warpAmplitude, blendAngle, blendSoftness, rotationAmount, noiseScale, grainAmount, grainScale, grainAnimated, contrast, gamma, saturation, centerX, centerY, zoom])

  return <div ref={ref} className={`grainient-container ${className}`.trim()} />
}

export default Grainient
