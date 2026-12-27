import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

// Original sculptural ribbon: a closed, gently asymmetric form with a curved band.
// No external model, texture, or decoder is used.
function sculpturalRibbon() {
  const segments = 160, across = 20
  const positions: number[] = [], indices:number[] = []
  for (let i=0;i<=segments;i++) {
    const t=i/segments*Math.PI*2
    const radius = 1.07 + .17*Math.sin(t) + .06*Math.cos(3*t)
    const center = new THREE.Vector3(radius*Math.cos(t), radius*Math.sin(t), .24*Math.sin(2*t))
    for(let j=0;j<=across;j++){
      const u=(j/across-.5)*2
      const width=.38 + .08*Math.sin(t*2+.8)
      const twist=.95*Math.sin(t+.3)
      const depth=u*width*Math.sin(twist)+.075*Math.sin(u*Math.PI)
      const spread=u*width*Math.cos(twist)
      positions.push(center.x + spread*Math.cos(t), center.y + spread*Math.sin(t), center.z + depth)
      if(i<segments && j<across){
        const a=i*(across+1)+j,b=a+across+1
        indices.push(a,b,a+1,b,b+1,a+1)
      }
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  return geo
}

function Sculpture() {
  const model=useRef<THREE.Group>(null)
  const scroll=useRef(0)
  const {size}=useThree()
  const geometry=useMemo(sculpturalRibbon,[])
  useEffect(()=>{
    const update=()=>{const total=document.documentElement.scrollHeight-innerHeight;scroll.current=total>0?Math.min(1,scrollY/total):0}
    update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update)
  },[])
  useEffect(()=>()=>geometry.dispose(),[geometry])
  useFrame((_,delta)=>{
    if(!model.current)return
    const p=scroll.current,mobile=size.width<760,k=1-Math.exp(-5*Math.min(.05,delta))
    const scale=mobile ? .48 : .96
    const x=mobile ? 0 : 1.76 - Math.sin(p*Math.PI)*.7
    const y=mobile ? -.78 : .06 + Math.sin(p*Math.PI*2)*.14
    model.current.position.lerp(new THREE.Vector3(x,y,0),k)
    model.current.rotation.x=THREE.MathUtils.lerp(model.current.rotation.x,-.22+p*.8,k)
    model.current.rotation.y=THREE.MathUtils.lerp(model.current.rotation.y,.42+p*Math.PI*1.2,k)
    model.current.rotation.z=THREE.MathUtils.lerp(model.current.rotation.z,-.24-p*.55,k)
    model.current.scale.lerp(new THREE.Vector3(scale,scale,scale),k)
  })
  return <group ref={model} position={[1.5,.06,0]} rotation={[-.22,.42,-.24]}>
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#c7b79f" metalness={.08} roughness={.48} side={THREE.DoubleSide}/>
    </mesh>
  </group>
}

export default function TwisterHeroCanvas() {
  return <div aria-hidden="true" style={{width:'100%',height:'100%',position:'relative',background:'#191916'}}>
    <Canvas camera={{position:[0,0,6.1],fov:39}} dpr={[1,1.4]} gl={{antialias:true,alpha:true,powerPreference:'default'}}>
      <ambientLight intensity={1.25}/>
      <directionalLight position={[3,6,4]} color="#fff4e3" intensity={3.15}/>
      <directionalLight position={[-4,1,-3]} color="#e9e4d9" intensity={1.1}/>
      <Sculpture/>
    </Canvas>
  </div>
}
