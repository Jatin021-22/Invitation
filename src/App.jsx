import {useEffect,useMemo,useRef,useState} from 'react';
import {motion,AnimatePresence,useScroll,useTransform,useSpring} from 'framer-motion';
import Lenis from 'lenis';
import {BHUVAJI} from './data.js';

const EVENT=new Date('2026-12-21T19:00:00+05:30');
const GD=n=>String(n).replace(/\d/g,d=>'૦૧૨૩૪૫૬૭૮૯'[d]);
const rise={hidden:{opacity:0,y:60,filter:'blur(10px)'},show:{opacity:1,y:0,filter:'blur(0px)',transition:{duration:1.2,ease:[.16,1,.3,1]}}};
const Rev=({children,d=0,className})=>(<motion.div className={className} variants={rise} initial="hidden" whileInView="show" viewport={{once:true,amount:.3}} transition={{delay:d}}>{children}</motion.div>);

function Gate({onOpen,open}){
  return(<motion.div className="gate" animate={{opacity:open?0:1}} transition={{delay:open?1.5:0,duration:.8}} style={{pointerEvents:open?'none':'auto'}} onClick={onOpen}>
    <motion.div className="door l" animate={{rotateY:open?-112:0}} transition={{duration:1.9,ease:[.7,0,.2,1]}}/>
    <motion.div className="door r" animate={{rotateY:open?112:0}} transition={{duration:1.9,ease:[.7,0,.2,1]}}/>
    <motion.div className="seal" animate={{opacity:open?0:1,scale:open?1.6:1}} transition={{duration:.7}}>
      <div className="seal-ring"/><p className="sada">॥ મેલડી સદા સહાયતે ॥</p><p className="nimantran">નિમંત્રણ</p>
      <motion.span className="tap" animate={{scale:[1,1.12,1],opacity:[.7,1,.7]}} transition={{repeat:Infinity,duration:2}}>ખોલવા માટે ટેપ કરો</motion.span>
    </motion.div></motion.div>);
}

function Sparkles(){
  const s=useMemo(()=>Array.from({length:30},(_,i)=>{const a=i/30*Math.PI*2,r=50+(i%3)*5;
    return{x:50+Math.cos(a)*r*.98,y:50+Math.sin(a)*r*.98,z:4+(i*7%9),d:(i*.37)%3,t:1.6+(i*.31)%2}}),[]);
  return <div className="orbit">{s.map((p,i)=><i key={i} className="spark" style={{left:p.x+'%',top:p.y+'%',width:p.z,height:p.z,animationDelay:p.d+'s',animationDuration:p.t+'s'}}/>)}</div>;
}

function Petals(){
  const p=useMemo(()=>Array.from({length:16},(_,i)=>({l:Math.random()*100,s:8+Math.random()*10,d:Math.random()*12,t:9+Math.random()*8,c:i%3})),[]);
  return <div className="petals">{p.map((x,i)=><b key={i} className={'petal c'+x.c} style={{left:x.l+'%',width:x.s,height:x.s*1.4,animationDelay:-x.d+'s',animationDuration:x.t+'s'}}/>)}</div>;
}

function Card({b,i}){
  return(<motion.article className={'glass'+(BHUVAJI.length%2&&i===BHUVAJI.length-1?' last':'')} initial={{opacity:0,y:50,scale:.92}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.25}} transition={{duration:1,ease:[.16,1,.3,1],delay:(i%2)*.12}}>
    <div className="ph"><img src={b.photo} alt={b.name} loading="lazy"/></div>
    <h4>{b.name}</h4><span className="vil">{b.village}</span></motion.article>);
}

function Count(){
  const [t,setT]=useState(EVENT-Date.now());
  useEffect(()=>{const id=setInterval(()=>setT(EVENT-Date.now()),1000);return()=>clearInterval(id)},[]);
  const x=Math.max(t,0),v=[[Math.floor(x/864e5),'દિવસ'],[Math.floor(x/36e5)%24,'કલાક'],[Math.floor(x/6e4)%60,'મિનિટ'],[Math.floor(x/1e3)%60,'સેકન્ડ']];
  return <div className="count">{v.map(([n,l])=><div key={l}><b>{GD(String(n).padStart(2,'0'))}</b><span>{l}</span></div>)}</div>;
}

export default function App(){
  const [open,setOpen]=useState(false),lenis=useRef(null);
  useEffect(()=>{const l=new Lenis({lerp:.035,wheelMultiplier:.6,touchMultiplier:.8,syncTouch:true,syncTouchLerp:.045});lenis.current=l;l.stop();
    let r;const f=t=>{l.raf(t);r=requestAnimationFrame(f)};r=requestAnimationFrame(f);return()=>{cancelAnimationFrame(r);l.destroy()}},[]);
  const go=()=>{setOpen(true);setTimeout(()=>lenis.current?.start(),1500)};
  const {scrollYProgress}=useScroll();const bar=useSpring(scrollYProgress,{stiffness:60,damping:20});
  const hero=useRef(null);const {scrollYProgress:hp}=useScroll({target:hero,offset:['start start','end start']});
  const maaY=useTransform(hp,[0,1],[0,90]),haloS=useTransform(hp,[0,1],[1,1.25]);
  return(<>
    <Gate open={open} onOpen={go}/>
    <motion.div className="bar" style={{scaleX:bar}}/>
    {open&&<Petals/>}
    <main>
      <section className="hero" ref={hero}>
        <motion.p className="top" initial={{opacity:0,y:-12}} animate={open&&{opacity:1,y:0}} transition={{delay:1.9,duration:1}}>॥ મેલડી સદા સહાયતે ॥</motion.p>
        <div className="stage">
          <motion.div className="halo" style={{scale:haloS}} initial={{scale:0,opacity:0}} animate={open&&{scale:1,opacity:1}} transition={{delay:2,duration:1.8,ease:[.16,1,.3,1]}}>
            <i className="glow"/><i className="chakra c1"/><i className="chakra c2"/><i className="chakra c3"/><Sparkles/>
          </motion.div>
          <motion.img className="maa" src="/img/maa.png" alt="શ્રી મેલડી માતાજી" style={{y:maaY}} initial={{opacity:0,y:80,scale:.9}} animate={open&&{opacity:1,y:0,scale:1}} transition={{delay:2.3,duration:1.6,ease:[.16,1,.3,1]}}/>
        </div>
        <Rev className="titles"><h2>શ્રી ઘુઘરીયાળી</h2><h1>મેલડી માતાજી ની ભવ્ય રમેલ</h1></Rev>
      </section>

      <section className="date">
        <Rev><p className="lbl">તારીખ</p></Rev>
        <Rev d={.1} className="pill"><span className="dot">૨૧</span><em>-</em><span className="dot">૧૨</span><em>-</em><span className="yr">૨૦૨૬</span></Rev>
        <Rev d={.2}><p className="day">ને સોમવાર</p></Rev>
        <Rev d={.3}><Count/></Rev>
      </section>

      <section className="frames">
        <Rev className="arch"><div><img src="/img/temple.jpg" alt="માતાજી નું સ્થાનક"/></div><p>માતાજી નું સ્થાનક</p></Rev>
        <Rev className="arch round"><div><img src="/img/artist.jpg" alt="જે.કે.ટીબા"/></div><p className="k">કલાકાર</p><h3>જે.કે.ટીબા</h3></Rev>
      </section>

      <section className="bh">
        <i className="orb o1"/><i className="orb o2"/>
        <Rev><h2 className="bt">પધારનાર ભુવાશ્રીઓ</h2></Rev>
        <div className="bgrid">{BHUVAJI.map((b,i)=><Card key={i} b={b} i={i}/>)}</div>
      </section>

      <section className="venue">
        <Rev><p className="by">શ્રી ઘુઘરીયાળી મેલડી સેવક ગણ ગૃપ દ્વારા આયોજીત</p></Rev>
        <Rev d={.15}><h3>મુ. સાપકડા, તા. હળવદ, જિ. મોરબી.</h3></Rev>
        <Rev d={.3}><p className="inv">સર્વે ભક્તોને પધારવા ભાવભર્યું આમંત્રણ</p></Rev>
      </section>
    </main>
    <footer><motion.img src="/img/sada.png" alt="મેલડી સદા સહાયતે" initial={{opacity:0,scale:.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:1.4,ease:[.16,1,.3,1]}}/></footer>
  </>);
}
