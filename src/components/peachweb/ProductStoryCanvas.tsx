import { useRef, Component } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import type { MotionValue } from 'framer-motion'
import * as THREE from 'three'

function Surface({ color }: { color: string }) {
  return <meshStandardMaterial color={color} roughness={.72} metalness={.02}/>
}

// Original procedural oak-chair study. Scroll changes the product viewpoint,
// while drag and finish controls let visitors explore it on their own terms.
function Chair({ finish, progress, manualAngle, reduced }: { finish:string; progress:MotionValue<number>; manualAngle:number; reduced:boolean }) {
  const group=useRef<THREE.Group>(null)
  const wood='#95704d'
  useFrame((_,dt)=>{
    if(!group.current)return
    const target=-.38+(reduced?0:progress.get()*1.4)+manualAngle
    group.current.rotation.y=THREE.MathUtils.lerp(group.current.rotation.y,target,1-Math.exp(-5*Math.min(dt,.05)))
  })
  return <group ref={group} position={[0,.1,0]} rotation={[0,-.38,0]}>
    <RoundedBox position={[0,.15,0]} args={[1.72,.22,1.48]} radius={.10} smoothness={5}><Surface color={wood}/></RoundedBox>
    <RoundedBox position={[0,.31,.02]} args={[1.54,.23,1.29]} radius={.12} smoothness={6}><Surface color={finish}/></RoundedBox>
    {[-.68,.68].map(x=>[-.55,.55].map(z=><mesh key={`${x}/${z}`} position={[x,-.37,z]} rotation={[z*.12,0,-x*.13]}><cylinderGeometry args={[.075,.055,1,20]}/><Surface color={wood}/></mesh>))}
    {[-.67,.67].map(x=><mesh key={x} position={[x,.74,-.55]} rotation={[-.22,0,0]}><cylinderGeometry args={[.075,.075,1.25,20]}/><Surface color={wood}/></mesh>)}
    <RoundedBox position={[0,1.03,-.66]} rotation={[-.15,0,0]} args={[1.61,.73,.2]} radius={.12} smoothness={6}><Surface color={finish}/></RoundedBox>
    {[-.86,.86].map(x=><RoundedBox key={x} position={[x,.65,-.05]} args={[.15,.14,1.25]} radius={.055} smoothness={4}><Surface color={wood}/></RoundedBox>)}
  </group>
}
class CanvasBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}

export default function ProductStoryCanvas({finish,progress,manualAngle,reduced}:{finish:string;progress:MotionValue<number>;manualAngle:number;reduced:boolean}) {
  const fallback=<img className="studio-product-fallback" src="/projects/previews/nord-studio.webp" alt="Preview of Nord Studio's original interactive chair viewer"/>
  return <CanvasBoundary fallback={fallback}><Canvas
    camera={{position:[3,2.0,4.9],fov:37}} dpr={[1,1.35]} shadows
    gl={{antialias:true,alpha:true,powerPreference:'default'}}
    fallback={fallback}
    aria-label="Interactive original oak lounge chair model"
  >
    <ambientLight intensity={1.7}/>
    <directionalLight position={[3,7,5]} color="#fff4e5" intensity={3.0} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
    <directionalLight position={[-5,3,1]} color="#f2f3ee" intensity={1.2}/>
    <Chair finish={finish} progress={progress} manualAngle={manualAngle} reduced={reduced}/>
    <mesh position={[0,-.82,0]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[2.3,64]}/><meshStandardMaterial color="#ded7c9" roughness={.9}/></mesh>
    <OrbitControls enableZoom={false} enablePan={false} enableDamping maxPolarAngle={Math.PI/2+.12} minPolarAngle={.45} target={[0,.26,0]}/>
  </Canvas></CanvasBoundary>
}
