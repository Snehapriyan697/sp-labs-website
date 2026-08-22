'use client'

import { useEffect, useRef, useState } from 'react'

type Mode = 'AUTO PILOT' | 'MANUAL' | 'CINEMATIC'
type Gift = '🌸' | '🍰' | '🧸' | '⭐'

const specs = [
  ['45 MIN', 'MAX FLIGHT'], ['120 KM/H', 'TOP SPEED'], ['8K', 'CINEMATIC VIDEO'], ['20 KM', 'TRANSMISSION'], ['360°', 'OBSTACLE AVOIDANCE'],
]
const features = [
  ['AI VISION SYSTEM', '4K HDR computational imaging with intelligent subject tracking.', '01'],
  ['OMNI SENSORS', '360° environmental awareness. Nothing escapes the flight core.', '02'],
  ['FLIGHT CORE', 'Autonomous navigation powered by real-time spatial intelligence.', '03'],
  ['AEROFLOW FRAME', 'Ultra-light aerodynamic carbon architecture.', '04'],
]

function DroneCanvas({ flight = false, activeMode, lights, propellers, onFlight }: { flight?: boolean; activeMode: Mode; lights: boolean; propellers: boolean; onFlight?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: 0, y: 0, down: false, rx: 0, ry: 0 })
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    let raf = 0; let t = 0; let last = 0
    const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 1.8); canvas.width = canvas.clientWidth * dpr; canvas.height = canvas.clientHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const draw = (ms: number) => {
      const dt = Math.min(ms - last, 40); last = ms; t += dt / 1000
      const w = canvas.clientWidth, h = canvas.clientHeight; ctx.clearRect(0, 0, w, h)
      const cx = w * (flight ? .5 : .52) + pointer.current.x * 10; const cy = h * .5 + pointer.current.y * 8 + Math.sin(t * 1.4) * (flight ? 3 : 8) - (onFlight ? Math.min(t * 8, 42) : 0)
      if (flight) { ctx.fillStyle = '#0b1a29'; ctx.fillRect(0,0,w,h); const horizon = h*.55
        const grad = ctx.createLinearGradient(0,0,0,h); grad.addColorStop(0,'#07101d'); grad.addColorStop(1,'#142e36'); ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
        ctx.strokeStyle='rgba(107,196,190,.16)';ctx.lineWidth=1; for(let i=-8;i<10;i++){ctx.beginPath();ctx.moveTo(w/2+i*80,horizon);ctx.lineTo(w/2+i*180,h);ctx.stroke()} for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(0,horizon+i*34);ctx.lineTo(w,horizon+i*34);ctx.stroke()}
        ctx.fillStyle='rgba(109,153,165,.36)'; for(let i=0;i<7;i++){ const mx=(i*177+w*.1)%w; ctx.beginPath();ctx.moveTo(mx,horizon);ctx.lineTo(mx+110,horizon-75);ctx.lineTo(mx+220,horizon);ctx.fill() }
        ctx.fillStyle='#ffda96';ctx.shadowColor='#ffb55e';ctx.shadowBlur=45;ctx.beginPath();ctx.arc(w*.82,h*.18,20,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0
      } else { const g=ctx.createRadialGradient(cx,cy,10,cx,cy,w*.55); g.addColorStop(0,'rgba(72,178,192,.13)');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,w,h) }
      const scale = Math.min(w,h) / 350; const yaw = pointer.current.ry + Math.sin(t*.35)*.16; const tilt=pointer.current.rx*.15; ctx.save();ctx.translate(cx,cy);ctx.rotate(tilt)
      // shadow
      ctx.fillStyle='rgba(0,0,0,.35)';ctx.filter='blur(12px)';ctx.beginPath();ctx.ellipse(0,85*scale,115*scale,18*scale,0,0,Math.PI*2);ctx.fill();ctx.filter='none'
      const arm = (x:number,y:number,angle:number) => { ctx.save();ctx.rotate(angle+yaw);ctx.strokeStyle='#40515a';ctx.lineWidth=12*scale;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x*scale,y*scale);ctx.stroke();ctx.strokeStyle='#172329';ctx.lineWidth=7*scale;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x*scale,y*scale);ctx.stroke(); ctx.translate(x*scale,y*scale);ctx.fillStyle='#27353b';ctx.fillRect(-13*scale,-7*scale,26*scale,14*scale)
        if(propellers){ctx.rotate(t*8);ctx.strokeStyle=lights?'rgba(137,233,225,.8)':'rgba(160,170,175,.4)';ctx.lineWidth=2*scale;ctx.beginPath();ctx.ellipse(0,0,30*scale,5*scale,0,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,5*scale,30*scale,0,0,Math.PI*2);ctx.stroke()} ctx.restore() }
      arm(110,-55,0);arm(-110,-55,0);arm(110,55,0);arm(-110,55,0)
      ctx.fillStyle='#1d2a30';ctx.strokeStyle='#78939a';ctx.lineWidth=2*scale;ctx.beginPath();ctx.ellipse(0,0,72*scale,43*scale,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#10191e';ctx.beginPath();ctx.ellipse(0,-5*scale,52*scale,29*scale,0,0,Math.PI*2);ctx.fill();
      // camera gimbal
      ctx.fillStyle='#566e73';ctx.beginPath();ctx.arc(0,39*scale,26*scale,0,Math.PI*2);ctx.fill();ctx.fillStyle='#070c10';ctx.beginPath();ctx.arc(0,42*scale,16*scale,0,Math.PI*2);ctx.fill();ctx.strokeStyle=lights?'#7ef7dc':'#31454d';ctx.stroke();ctx.fillStyle='#9ceee3';ctx.globalAlpha=lights?.9:.2;ctx.beginPath();ctx.arc(-57*scale,-18*scale,3*scale,0,Math.PI*2);ctx.arc(57*scale,-18*scale,3*scale,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1
      ctx.restore(); raf=requestAnimationFrame(draw)
    }; resize(); window.addEventListener('resize',resize); raf=requestAnimationFrame(draw)
    const move=(e:PointerEvent)=>{ const r=canvas.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5; if(pointer.current.down){pointer.current.ry+=x*.04;pointer.current.rx+=y*.04} pointer.current.x=x;pointer.current.y=y }
    canvas.addEventListener('pointermove',move);const down=(e:PointerEvent)=>{pointer.current.down=true;canvas.setPointerCapture?.(e.pointerId)};const up=()=>{pointer.current.down=false};canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up)
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointerup',up);canvas.removeEventListener('pointercancel',up)}
  }, [flight, activeMode, lights, propellers, onFlight])
  return <canvas ref={ref} className="drone-canvas" aria-label={flight ? 'Interactive flight simulation' : 'Interactive procedural SKYRIFT drone'} />
}

function Mira() {
  const [stats,setStats]=useState({ affection:72, energy:86, mood:'HAPPY' }); const [dialogue,setDialogue]=useState('Ready when you are, pilot.'); const [open,setOpen]=useState(true)
  const talk=['Ready for another flight?','That drone looks amazing!','Want to explore the mountains?','Don’t crash us, okay?']; const pet=['That tickles!','Hehe~','Again?','You’re nice.']
  const act=(kind:string, gift?:Gift)=>{ if(kind==='pet') {setStats(s=>({...s,affection:Math.min(100,s.affection+2),mood:'DELIGHTED'}));setDialogue(pet[Math.floor(Math.random()*pet.length)])} if(kind==='talk')setDialogue(talk[Math.floor(Math.random()*talk.length)]); if(kind==='poke'){setStats(s=>({...s,affection:Math.max(0,s.affection-1),mood:'SURPRISED'}));setDialogue('Hey! Watch the controls~')} if(kind==='gift'){setStats(s=>({...s,affection:Math.min(100,s.affection+5),mood:'GRATEFUL'}));setDialogue(`${gift} for me? You’re the best.`)} }
  return <aside id="mira" className={`mira-panel ${open?'':'mira-closed'}`}><button className="mira-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle Mira panel">{open?'×':'MIRA / 72'}</button>{open&&<><div className="mira-heading"><span className="eyebrow">YOUR SKY COMPANION</span><strong>MIRA <i>AI-07</i></strong><span className="mira-status"><b/> ONLINE</span></div><div className="mira-stage"><div className="mira-halo"/><div className="mira-character"><div className="mira-hair"/><div className="mira-head"><span className="eye left"/><span className="eye right"/><span className="blush left"/><span className="blush right"/><span className="mouth"/></div><div className="mira-body"><span className="collar"/><span className="mira-ribbon"/></div></div><div className="speech">{dialogue}</div></div><div className="mira-stats"><span>♥ <b>{stats.affection}</b><small>AFFECTION</small></span><span>✦ <b>{stats.mood}</b><small>MOOD</small></span><span>ϟ <b>{stats.energy}</b><small>ENERGY</small></span></div><div className="mira-actions"><button onClick={()=>act('pet')}>PET</button><button onClick={()=>act('talk')}>TALK</button><button onClick={()=>act('poke')}>POKE</button><div className="gift-row">{(['🌸','🍰','🧸','⭐'] as Gift[]).map(g=><button key={g} onClick={()=>act('gift',g)} aria-label={`Give ${g}`}>{g}</button>)}</div></div><button className="reset-mira" onClick={()=>{setStats({affection:72,energy:86,mood:'HAPPY'});setDialogue('Ready when you are, pilot.')}}>RESET COMPANION</button></>}</aside>
}

export default function SkyRiftExperience(){
  const [mode,setMode]=useState<Mode>('AUTO PILOT'); const [lights,setLights]=useState(true); const [propellers,setPropellers]=useState(true); const [flight,setFlight]=useState(false); const [sound,setSound]=useState(false); const [debug,setDebug]=useState(false); const [menu,setMenu]=useState(false)
  useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.ctrlKey&&e.shiftKey&&e.key==='D')setDebug(v=>!v)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[])
  const jump=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); const beep=()=>{if(sound){const a=new AudioContext();const o=a.createOscillator();o.frequency.value=520;o.connect(a.destination);o.start();o.stop(a.currentTime+.06)}}
  return <div className="skyrift"><header className="sky-nav"><button className="sky-logo" onClick={()=>jump('top')}>SKY<span>RIFT</span><small> X1 / AUTONOMOUS AERIAL SYSTEMS</small></button><nav className={menu?'nav-open':''}>{[['product','PRODUCT'],['technology','TECHNOLOGY'],['flight','FLIGHT'],['mira','MIRA'],['specs','SPECS']].map(([id,label])=><button key={id} onClick={()=>{jump(id);setMenu(false)}}>{label}</button>)}</nav><div className="nav-right"><button className="sound" onClick={()=>setSound(!sound)}>{sound?'◉ SOUND ON':'○ SOUND OFF'}</button><button className="buy" onClick={()=>{jump('final');beep()}}>BUY X1 <span>↗</span></button><button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?'×':'☰'}</button></div></header>
    <Mira/><main id="top"><section className="sky-hero" id="product"><div className="hero-grid"/><div className="hero-copy"><span className="eyebrow">AEROSPACE / 2025</span><h1>SKY<span>RIFT</span></h1><h2>THE SKY. <em>REDEFINED.</em></h2><p>Autonomous aerial intelligence engineered for the next generation.</p><div className="hero-buttons"><button className="primary" onClick={()=>jump('technology')}>EXPLORE SKYRIFT <span>↗</span></button><button className="secondary" onClick={()=>{setFlight(true);beep();jump('flight')}}><span className="play">▶</span> WATCH FLIGHT</button></div><div className="online"><b><i/> DRONE ONLINE</b><span>98% SYSTEMS NOMINAL</span></div></div><div className="hero-drone"><DroneCanvas activeMode={mode} lights={lights} propellers={propellers} onFlight={flight}/><div className="drone-caption">X1 / <span>01—04</span><br/><small>DRAG TO ORBIT · SCROLL TO ASCEND</small></div></div><div className="scroll-cue">SCROLL TO DESCEND <span>↓</span></div></section>
    <section className="explorer section" id="technology"><div className="section-head"><span className="eyebrow">01 / THE MACHINE</span><h2>MEET SKYRIFT <i>X1</i></h2><p>A new class of flight. Engineered down to the last micron.</p></div><div className="explorer-grid"><div className="viewer"><DroneCanvas activeMode={mode} lights={lights} propellers={propellers}/><div className="viewer-tag">LIVE PRODUCT VIEW <b>●</b></div><div className="hotspots"><button>+</button><button>+</button><button>+</button></div></div><div className="control-column"><div className="control-label">FLIGHT CONTROL</div><div className="mode-tabs">{(['AUTO PILOT','MANUAL','CINEMATIC'] as Mode[]).map(m=><button className={mode===m?'active':''} onClick={()=>{setMode(m);beep()}} key={m}>{m}</button>)}</div><div className="feature-list">{features.map(f=><article key={f[2]}><span>{f[2]}</span><div><h3>{f[0]}</h3><p>{f[1]}</p></div><b>↗</b></article>)}</div><div className="viewer-controls"><button onClick={()=>setLights(!lights)}>{lights?'◉':'○'} LIGHTS</button><button onClick={()=>setPropellers(!propellers)}>{propellers?'◉':'○'} PROPELLERS</button><button onClick={()=>{setMode('AUTO PILOT');setLights(true);setPropellers(true)}}>↻ RESET VIEW</button></div></div></div></section>
    <section className="spec-section section" id="specs"><div className="section-head"><span className="eyebrow">02 / PERFORMANCE</span><h2>BUILT FOR <i>BEYOND.</i></h2></div><div className="spec-grid">{specs.map((s,i)=><div className="spec" key={s[1]}><strong>{s[0]}</strong><span>{s[1]}</span><small>0{i+1}</small></div>)}</div></section>
    <section className="flight section" id="flight"><div className="section-head"><span className="eyebrow">03 / FLIGHT DECK</span><h2>TAKE <i>CONTROL.</i></h2><p>Navigate the unknown. Your controls, your perspective.</p></div><div className="flight-console"><DroneCanvas flight activeMode={mode} lights={lights} propellers={propellers} onFlight={flight}/><div className="flight-hud"><span>ALTITUDE <b>248 M</b></span><span>SPEED <b>{flight?'084':'000'} KM/H</b></span><span>BATTERY <b>86%</b></span><span>SIGNAL <b>▰▰▰▰</b></span></div><div className="radar"><i/><span>RADAR / 20 KM</span></div><div className="keys"><b>W</b><b>A</b><b>S</b><b>D</b><em>MOVE</em><b>SPACE</b><em>ASCEND</em></div><button className="launch" onClick={()=>{setFlight(!flight);beep()}}>{flight?'LAND X1':'LAUNCH FLIGHT'} <span>↗</span></button></div></section>
    <section className="final section" id="final"><div className="final-lines"/><span className="eyebrow">SKYRIFT X1 / AVAILABLE NOW</span><h2>THE FUTURE IS<br/><i>ABOVE YOU.</i></h2><p>Take control.</p><div><button className="primary" onClick={()=>{setFlight(true);jump('flight')}}>PRE-ORDER SKYRIFT X1 ↗</button><button className="secondary" onClick={()=>jump('top')}>EXPLORE AGAIN</button></div><span className="final-mira">“Ready to fly?” <b>— MIRA</b></span></section></main>{debug&&<div className="debug">FPS <b>60</b> · DRAW CALLS <b>14</b> · OBJECTS <b>38</b> · DPR <b>{typeof devicePixelRatio!=='undefined'?devicePixelRatio.toFixed(1):'1'}</b></div>}<footer>SKYRIFT <span>© 2025 AERODYNE SYSTEMS</span><span>PRIVACY · SAFETY · CONTACT</span></footer></div>
}
