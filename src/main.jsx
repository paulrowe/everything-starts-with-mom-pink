import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {motion} from 'framer-motion';
import {Heart, Flower2, Sparkles, Sun, Gift, Star, Camera, X} from 'lucide-react';
import './style.css';

const photos = {
  childhood: ['/photos/childhood-1.jpeg','/photos/childhood-2.jpeg','/photos/childhood-3.jpeg','/photos/childhood-4.jpeg'],
  recent: ['/photos/recent-1.jpeg','/photos/recent-2.jpeg','/photos/recent-3.jpeg','/photos/recent-4.jpeg'],
  mom: '/photos/mom.jpeg',
  capitol: '/photos/capitol.jpeg'
};

const memories = [
  {img: photos.childhood[0], title: 'Little Me, Big Love', text: 'From the beginning, you made me feel safe, loved, and seen.'},
  {img: photos.childhood[1], title: 'Everyday Adventures', text: 'Even simple days together became memories I still carry with me.'},
  {img: photos.childhood[2], title: 'Marvel Sleepovers', text: 'Guest room sleepovers, snacks, and binge-watching Marvel movies will always be one of my favorite memories.'},
  {img: photos.childhood[3], title: 'Sunshine Days', text: 'You made childhood feel bright, warm, and full of joy.'},
  {img: photos.recent[0], title: 'Growing Up', text: 'No matter how old I get, I am still your kid.'},
  {img: photos.recent[1], title: 'Always There', text: 'Through every high and every low, you have been right beside me.'},
  {img: photos.recent[2], title: 'Our Story Continues', text: 'From little moments to big trips, I am grateful for every chapter with you.'},
  {img: photos.recent[3], title: 'City Lights', text: 'Even ordinary walks become special because they are with you.'},
];

function Fade({children, delay=0}) {
  return <motion.div initial={{opacity:0, y:35}} whileInView={{opacity:1, y:0}} viewport={{once:true, amount:.2}} transition={{duration:.75, delay}}>{children}</motion.div>
}

function App(){
  const [selected, setSelected] = useState(null);
  return <main>
    <div className="petals"><span>✿</span><span>❀</span><span>♡</span><span>✿</span><span>❀</span><span>♡</span></div>
    <nav><div className="brand"><Flower2 size={20}/> For Mama</div><a href="#story">story</a><a href="#light">shine</a><a href="#because">because of you</a><a href="#letter">letter</a></nav>

    <section className="hero">
      <div className="heroText">
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{duration:1}} className="eyebrow">happy mother's day • 5/10/2026</motion.p>
        <motion.h1 initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:.9}}>Everything Starts With Mom.</motion.h1>
        <motion.p initial={{opacity:0, y:30}} animate={{opacity:1, y:0}} transition={{duration:.9, delay:.15}} className="lead">Before every dream, every accomplishment, and every version of me, there was you.</motion.p>
        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}} className="heroButtons"><a href="#letter">read your letter</a><a className="soft" href="#story">see our story</a></motion.div>
      </div>
      <motion.div className="heroPhoto" initial={{opacity:0, scale:.95}} animate={{opacity:1, scale:1}} transition={{duration:1}}><img src={photos.mom}/><div className="badge"><Heart size={17}/> shine your light</div></motion.div>
    </section>

    <section id="story" className="section">
      <Fade><p className="eyebrow">our story</p><h2>A scrapbook of us</h2><p className="sub">From tiny smiles to city nights, every picture is proof that love has been the background of my whole life.</p></Fade>
      <div className="timeline">{memories.map((m,i)=><Fade delay={i*.03} key={m.title}><button onClick={()=>setSelected(m)} className="memory"><img src={m.img}/><h3>{m.title}</h3><p>{m.text}</p><span className="tape"></span></button></Fade>)}</div>
    </section>

    <section id="light" className="shine">
      <Fade><div className="shineCard"><Sparkles/><p className="quote">“Shine your light.”</p><p>You always told me to shine my light. Everything good in my life started because you taught me not to dim it.</p></div></Fade>
      <div className="lessonGrid">
        {[
          ['Love','You taught me that love is shown in the little things.'],['Strength','You showed me what real strength looks like.'],['Sacrifice','You gave up celebrating Mother’s Day so that my birthday could feel special.'],['Grace','You handle everything with more patience than I probably deserve.']
        ].map(([t,d])=><Fade key={t}><div className="lesson"><Star/><h3>{t}</h3><p>{d}</p></div></Fade>)}
      </div>
    </section>

    <section id="because" className="because">
      <div><Fade><p className="eyebrow">because of you</p><h2>I dream bigger.</h2><p>You believed in me before any award, project, or opportunity. When I stood at the Capitol for House of Code, I was standing there with everything you poured into me.</p><ul><li>You taught me to care about people.</li><li>You taught me to keep going.</li><li>You taught me to build a future that helps others.</li></ul></Fade></div>
      <Fade><img src={photos.capitol} /></Fade>
    </section>

    <section id="letter" className="letter">
      <Fade><div className="paper"><Gift/><h2>Dear Mom,</h2><p>Thank you for every morning you wake me up when I oversleep, even when I’m grumpy and do not show that I appreciate it.</p><p>Thank you for sacrificing your own Mother’s Day celebrations so that my birthday could feel special. I know I was born on Mother’s Day, but somehow you still made the day feel like mine.</p><p>Thank you for the guest room sleepovers, the Marvel movie marathons, the laughs, the advice, the reminders, and the love that has followed me through every stage of my life.</p><p>You always tell me to shine my light. I hope this reminds you that so much of my light came from you first.</p><h3>Happy Mother’s Day. I love you more than words can say.</h3><div className="signature">— Po</div></div></Fade>
      <Fade><img className="momFinal" src={photos.mom}/></Fade>
    </section>

    <footer>Made with love for the person who made everything possible. ♡</footer>

    {selected && <div className="modal" onClick={()=>setSelected(null)}><div className="modalCard" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><img src={selected.img}/><h2>{selected.title}</h2><p>{selected.text}</p></div></div>}
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
