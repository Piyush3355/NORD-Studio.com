import { Component, useRef, useState, useMemo } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import './showroom.css'

export type StudioBgTheme='studio-slate'|'cyber-aurora'|'warm-gallery'|'clean-platinum'
const THEMES:Record<StudioBgTheme,{name:string;background:string;stage:string;swatch:string;light:boolean}>={
  'warm-gallery':{name:'Warm gallery',background:'#b5a28b',stage:'#c6b8a5',swatch:'#b5a28b',light:true},
  'studio-slate':{name:'Charcoal',background:'#373a37',stage:'#484c47',swatch:'#373a37',light:false},
  'clean-platinum':{name:'Paper',background:'#e3e1d7',stage:'#d0cdc2',swatch:'#e3e1d7',light:true},
  'cyber-aurora':{name:'Sage',background:'#9da794',stage:'#b7c0ad',swatch:'#9da794',light:true}
}

type ItemId='chair'|'ring'|'cup'|'lamp'|'bottle'|'speaker'
const ITEMS: Array<{id:ItemId;name:string;category:string;description:string;notes:Array<[string,string]>}>=[
  {id:'chair',name:'Oak lounge chair',category:'Furniture / material study',description:'An understated solid-wood chair with rounded upholstered seat. Every form in this viewer is authored procedurally, not an imported commercial product.',notes:[['Form','Explore seat, back and legs from any angle.'],['Materials','Natural wood tones and a contrasting fabric cushion.'],['Use case','Furniture collections, interiors and showroom websites.']]},
  {id:'ring',name:'Signet & stone',category:'Jewellery / detail study',description:'A sculpted gold-toned band with a faceted stone, designed to show how an online jewellery collection can feel tangible.',notes:[['Form','A flowing ring profile and faceted stone.'],['Materials','Warm metallic finish and a subtle textured stone.'],['Use case','Product storytelling for jewellery brands.']]},
  {id:'cup',name:'Ceramic espresso set',category:'Hospitality / product study',description:'A hand-shaped cup and saucer in an earthy finish, presented with approachable, orbitable product detail.',notes:[['Form','A lathed vessel and rounded handle.'],['Materials','Matte ceramic with careful rim details.'],['Use case','Cafe menus, hospitality and ceramic retailers.']]},
  {id:'lamp',name:'Table lamp',category:'Interiors / lighting study',description:'A sculptural table lamp using a simple shade, stem and base. The composition demonstrates proportion and finish.',notes:[['Form','Tapered shade and clean cylindrical base.'],['Materials','Muted linen shade with brass-toned hardware.'],['Use case','Interior lighting and catalogue websites.']]},
  {id:'bottle',name:'Fragrance vessel',category:'Retail / packaging study',description:'A minimal frosted bottle and cap inspired by the clean geometry of contemporary packaging.',notes:[['Form','Rounded glass-like enclosure and simple cap.'],['Materials','Muted translucent finish and paper-like label.'],['Use case','Cosmetics and lifestyle product displays.']]},
  {id:'speaker',name:'Compact speaker',category:'Retail / product study',description:'A compact, tactile speaker concept with a soft housing and visible driver details.',notes:[['Form','Rounded enclosure, inset speaker drivers.'],['Materials','Matte case and contrasting dark perforation cues.'],['Use case','Consumer goods and small electronics showrooms.']]}
]

function Color({color,roughness=.65,metalness=0}:{color:string;roughness?:number;metalness?:number}){return <meshStandardMaterial color={color} roughness={roughness} metalness={metalness}/>}
function OriginalProduct({ id, surface }: { id:ItemId; surface:string }) {
  const cupProfile=useMemo(()=>[
    [0,.04],[.36,.04],[.39,.09],[.43,.25],[.48,.48],[.52,.75],[.51,.82],[.47,.84],[.45,.78],[.42,.48],[.36,.15],[0,.15]
  ].map(([x,y])=>new THREE.Vector2(x,y)),[])
  const lampProfile=useMemo(()=>[[.8,0],[.76,.08],[.45,.68],[.42,.72],[.38,.72],[.41,.67],[.73,.07],[.75,0]].map(([x,y])=>new THREE.Vector2(x,y)),[])
  const wood='#87694c', dark='#34352e', brass='#ac8c57'
  if(id==='chair') return <group position={[0,-.22,0]}>
    <RoundedBox position={[0,.15,0]} args={[1.72,.22,1.48]} radius={.10} smoothness={4}><Color color={wood}/></RoundedBox>
    <RoundedBox position={[0,.31,.02]} args={[1.54,.23,1.29]} radius={.12} smoothness={5}><Color color={surface}/></RoundedBox>
    {[-.68,.68].map(x=>[-.55,.55].map(z=><mesh key={`${x}/${z}`} position={[x,-.37,z]} rotation={[z*.12,0,-x*.13]}><cylinderGeometry args={[.075,.055,1,16]}/><Color color={wood}/></mesh>))}
    {[-.67,.67].map(x=><mesh key={x} position={[x,.74,-.55]} rotation={[-.22,0,0]}><cylinderGeometry args={[.075,.075,1.25,16]}/><Color color={wood}/></mesh>)}
    <RoundedBox position={[0,1.03,-.66]} rotation={[-.15,0,0]} args={[1.61,.73,.2]} radius={.12} smoothness={5}><Color color={surface}/></RoundedBox>
    {[-.86,.86].map(x=><RoundedBox key={x} position={[x,.65,-.05]} args={[.15,.14,1.25]} radius={.055} smoothness={3}><Color color={wood}/></RoundedBox>)}
  </group>
  if(id==='ring') return <group rotation={[-.45,.15,.19]} scale={1.2}>
    <mesh rotation={[0,0,0]}><torusGeometry args={[.72,.13,24,84]}/><Color color="#b99a5f" metalness={.85} roughness={.25}/></mesh>
    <mesh position={[0,.78,0]}><cylinderGeometry args={[.29,.24,.23,32]}/><Color color="#b99a5f" metalness={.85} roughness={.24}/></mesh>
    <mesh position={[0,.98,0]} rotation={[0,Math.PI/4,0]}><octahedronGeometry args={[.34,0]}/><meshPhysicalMaterial color={surface} roughness={.16} metalness={.15} clearcoat={.5}/></mesh>
    {[0,Math.PI/2,Math.PI,Math.PI*1.5].map(a=><mesh key={a} position={[Math.cos(a)*.235,.94,Math.sin(a)*.235]}><sphereGeometry args={[.055,16,12]}/><Color color="#cbb28a" metalness={.7} roughness={.3}/></mesh>)}
  </group>
  if(id==='cup') return <group scale={1.75} position={[0,-.68,0]}>
    <mesh position={[0,0,0]}><cylinderGeometry args={[.75,.66,.06,64]}/><Color color="#d5c7b1" roughness={.43}/></mesh>
    <mesh position={[0,.05,0]}><latheGeometry args={[cupProfile,64]}/><meshStandardMaterial color={surface} roughness={.45} side={THREE.DoubleSide}/></mesh>
    <mesh position={[.48,.48,0]} rotation={[0,0,Math.PI/2]}><torusGeometry args={[.25,.045,16,40]}/><Color color={surface}/></mesh>
    <mesh position={[0,.65,0]}><cylinderGeometry args={[.42,.42,.015,48]}/><Color color="#5d3b28" roughness={.4}/></mesh>
    <mesh position={[0,.813,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.5,.018,16,48]}/><Color color="#cdbda5" roughness={.4}/></mesh>
  </group>
  if(id==='lamp') return <group position={[0,-.7,0]}>
    <mesh><cylinderGeometry args={[.66,.72,.12,48]}/><Color color={dark}/></mesh>
    <mesh position={[0,.75,0]}><cylinderGeometry args={[.07,.07,1.5,28]}/><Color color={brass} metalness={.6} roughness={.34}/></mesh>
    <mesh position={[0,1.25,0]}><latheGeometry args={[lampProfile,56]}/><meshStandardMaterial color={surface} roughness={.9} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,1.45,0]}><sphereGeometry args={[.12,18,12]}/><Color color="#e9d8b5"/></mesh>
  </group>
  if(id==='bottle') return <group position={[0,-.1,0]}>
    <RoundedBox position={[0,0,0]} args={[1.3,1.7,.74]} radius={.13} smoothness={6}><meshPhysicalMaterial color={surface} roughness={.3} metalness={.06} clearcoat={.6}/></RoundedBox>
    <mesh position={[0,.92,0]}><cylinderGeometry args={[.23,.23,.22,36]}/><Color color="#a28b62" metalness={.67} roughness={.3}/></mesh>
    <RoundedBox position={[0,1.14,0]} args={[.63,.36,.59]} radius={.065}><Color color="#554935" metalness={.42} roughness={.4}/></RoundedBox>
    <RoundedBox position={[0,-.12,.378]} args={[.78,.76,.014]} radius={.025}><Color color="#ebe4d6"/></RoundedBox>
    <mesh position={[0,.02,.392]}><planeGeometry args={[.34,.025]}/><Color color="#999185"/></mesh>
    <mesh position={[0,-.10,.392]}><planeGeometry args={[.52,.018]}/><Color color="#b5ab98"/></mesh>
  </group>
  return <group>
    <RoundedBox args={[1.65,1.84,.86]} radius={.18} smoothness={6}><Color color={surface} roughness={.6}/></RoundedBox>
    {[.51,-.35].map((y,i)=><group key={y} position={[0,y,.45]} rotation={[Math.PI/2,0,0]}>
      <mesh><cylinderGeometry args={[i?.44:.28,i?.44:.28,.07,48]}/><Color color="#34352e"/></mesh>
      <mesh position={[0,.05,0]}><cylinderGeometry args={[i?.33:.21,i?.37:.23,.11,48]}/><Color color="#56574f" roughness={.56}/></mesh>
      <mesh position={[0,.11,0]}><sphereGeometry args={[i?.13:.08,28,16]}/><Color color="#252621"/></mesh>
    </group>)}
    <mesh position={[0,.9,0]}><cylinderGeometry args={[.13,.14,.06,24]}/><Color color="#a69b84" metalness={.4}/></mesh>
  </group>
}

class ViewerBoundary extends Component<{children:ReactNode;fallback:ReactNode},{failed:boolean}>{
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?this.props.fallback:this.props.children}
}
function ModelStage({id,auto,surface,stage}:{id:ItemId;auto:boolean;surface:string;stage:string}){
  const rotation=useRef<THREE.Group>(null)
  useFrame((_,delta)=>{if(auto&&rotation.current)rotation.current.rotation.y+=Math.min(.03,delta)*.23})
  return <>
    <ambientLight intensity={1.6}/>
    <directionalLight position={[3,7,5]} color="#fff2df" intensity={2.9} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
    <directionalLight position={[-4,3,2]} color="#f5f4e9" intensity={1.0}/>
    <group ref={rotation} rotation={[0,-.35,0]}><OriginalProduct id={id} surface={surface}/></group>
    <mesh position={[0,-1.25,0]} rotation={[-Math.PI/2,0,0]} receiveShadow><circleGeometry args={[2.5,64]}/><Color color={stage} roughness={.85}/></mesh>
  </>
}

interface ShowroomViewProps { onBack?:()=>void }
export default function ShowroomView({onBack}:ShowroomViewProps){
 const [id,setId]=useState<ItemId>('chair')
 const [theme,setTheme]=useState<StudioBgTheme>('warm-gallery')
 const [note,setNote]=useState(0)
 const [surface,setSurface]=useState('#9c8c74')
 const [auto,setAuto]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
 const controls=useRef<OrbitControlsImpl>(null)
 const item=ITEMS.find(i=>i.id===id)!
 const embedded=new URLSearchParams(window.location.search).get('embed')==='1'
 const palette=THEMES[theme]
 const fallback=<div className="nord-lab-fallback"><strong>{item.name}</strong><p>Interactive 3D is not available on this device. The project notes remain available.</p></div>
 return <div id="showroom-root" className="nord-lab">
   <header className="nord-lab-header">{embedded?<span>3D LAB PREVIEW</span>:<button id="showroom-back-btn" onClick={onBack}>← Back to Studio</button>}<div><strong>NORD STUDIO</strong><span>Original form studies · 3D Lab</span></div><div className="nord-lab-theme" id="showroom-backdrop-selector" aria-label="Backdrop presets">{(Object.keys(THEMES) as StudioBgTheme[]).map(key=><button type="button" key={key} id={`backdrop-${key.split('-')[1]}`} title={THEMES[key].name} aria-label={THEMES[key].name} aria-pressed={key===theme} onClick={()=>setTheme(key)} style={{background:THEMES[key].swatch}}/>)}</div></header>
   <main className="nord-lab-body">
     <div className="nord-lab-models" id="showroom-model-tabs" aria-label="Product concepts">{ITEMS.map((i,index)=><button key={i.id} id={`model-tab-${i.id}`} aria-pressed={id===i.id} type="button" onClick={()=>{setId(i.id);setNote(0);setSurface('#9c8c74');controls.current?.reset()}}><small>{String(index+1).padStart(2,'0')}</small>{i.name}</button>)}</div>
     <section className="nord-lab-stage" id="showroom-canvas-container" style={{background:palette.background,color:palette.light?'#252620':'#f2ede3'}} aria-label={`Interactive model: ${item.name}`}>
       <ViewerBoundary fallback={fallback}><Canvas camera={{position:[3,2.2,4.6],fov:38}} shadows dpr={[1,1.35]} gl={{antialias:true,alpha:true,powerPreference:'default'}} fallback={fallback}><ModelStage id={id} auto={auto} surface={surface} stage={palette.stage}/><OrbitControls ref={controls} enableDamping minDistance={2.6} maxDistance={8} target={[0,0,0]}/></Canvas></ViewerBoundary>
       <div className="nord-lab-instruction"><span>{palette.name} · Drag to orbit / scroll or pinch to zoom</span><div><button type="button" aria-pressed={auto} onClick={()=>setAuto(v=>!v)}>{auto?'Pause turntable':'Start turntable'}</button><button type="button" onClick={()=>controls.current?.reset()}>Reset view</button></div></div>
     </section>
     <aside className="nord-lab-details"><span className="nord-lab-kicker">{item.category}</span><h1>{item.name}</h1><p>{item.description}</p>
       <div className="nord-lab-choices"><span>Finish</span><div>{[{name:'Natural',value:'#9c8c74'},{name:'Ivory',value:'#d9d0bb'},{name:'Sage',value:'#819077'},{name:'Charcoal',value:'#454a43'}].map(c=><button type="button" key={c.value} title={c.name} aria-label={c.name} aria-pressed={surface===c.value} onClick={()=>setSurface(c.value)} style={{background:c.value}}/>)}</div></div>
       <div className="nord-lab-notes"><span>Viewing notes</span><div>{item.notes.map(([title],i)=><button type="button" key={title} aria-pressed={note===i} onClick={()=>setNote(i)}>{title}</button>)}</div><p>{item.notes[note][1]}</p></div>
       <small>Original illustrative web models. No commercial product, technical specification or retail price is represented.</small>
       {!embedded&&<a id="showroom-embed-cta" href={`mailto:hello.nordstudios@gmail.com?subject=${encodeURIComponent('Interactive product viewer inquiry')}&body=${encodeURIComponent('Hello Nord Studio, I would like to discuss a 3D product viewer inspired by the '+item.name+'.')}`}>Discuss a product viewer ↗</a>}
     </aside>
   </main>
 </div>
}
