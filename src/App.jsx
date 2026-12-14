import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Play, Instagram, Facebook, Youtube, MapPin, Mail, Phone, Sparkles, ChevronRight } from 'lucide-react'
import { upcomingEvents, categories, leadership, galleryItems, videos, pastEvents } from './data/siteContent'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
}

function SectionHeading({ eyebrow, title, copy, light = false }) {
  return <motion.div className={`section-heading ${light ? 'light' : ''}`} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }}>
    <span className="eyebrow"><i />{eyebrow}</span>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['The story', '#story'], ['Awards', '#awards'], ['Gallery', '#gallery'], ['Our people', '#people'], ['Contact', '#contact']]
  return <header className="header">
    <a className="brand" href="#top" aria-label="FTDF home">
      <span className="brand-mark">F<span>.</span></span>
      <span className="brand-copy"><b>FTDF</b><small>FLARE TALENT DEVELOPMENT FEDERATION</small></span>
    </a>
    <nav className={open ? 'nav open' : 'nav'}>
      {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={15}/></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header>
}

function Hero() {
  const event = upcomingEvents[0]
  return <section className="hero" id="top">
    <div className="hero-grain" />
    <div className="hero-content">
      <motion.div initial="hidden" animate="visible" variants={fadeUp}>
        <span className="eyebrow"><i /> A PLATFORM FOR EXCEPTIONAL PEOPLE</span>
        <h1>Recognizing<br/><em>excellence.</em><br/>Celebrating impact.</h1>
        <p className="hero-copy">A stage for remarkable stories, extraordinary talent and the people shaping a better tomorrow.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#awards">Explore our awards <ArrowUpRight size={16}/></a>
          <a className="text-link" href="#story">Discover FTDF <ArrowRight size={16}/></a>
        </div>
      </motion.div>
      <motion.div className="hero-art" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .15 }}>
        <img src={event.image} alt="Elegant awards ceremony stage placeholder"/>
        <div className="hero-image-caption"><span>THE ART OF RECOGNITION</span><span>CHENNAI · INDIA</span></div>
        <div className="hero-stamp"><Sparkles size={19}/><span>CELEBRATING<br/>EXCELLENCE</span></div>
      </motion.div>
    </div>
    <a className="scroll-cue" href="#story"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
    <div className="hero-index">01 — 05</div>
  </section>
}

function Marquee() {
  return <div className="marquee"><div className="marquee-track">{Array.from({length: 4}).map((_,i)=><span key={i}>TALENT <b>✳</b> LEADERSHIP <b>✳</b> IMPACT <b>✳</b> EXCELLENCE <b>✳</b> RECOGNITION <b>✳</b></span>)}</div></div>
}

function Story() {
  return <section className="story section-pad" id="story">
    <div className="story-top">
      <SectionHeading eyebrow="THE FTDF STORY" title={<>More than an award.<br/><em>A lasting recognition.</em></>} />
      <div className="story-copy"><p>Flare Talent Development Federation brings people and purpose together through platforms that recognize achievement, encourage talent and celebrate meaningful contributions.</p><p>For more than five years, FTDF has been creating moments of recognition across business, education, entertainment and social impact.</p><a className="text-link" href="#gallery">Explore our journey <ArrowUpRight size={16}/></a></div>
    </div>
    <div className="story-bottom">
      <div className="story-image"><img src="/assets/images/gallery/indian-industry-icon-awards-poster2.webp" alt="FTDF event photography placeholder"/><span className="image-note">MOMENTS THAT MATTER</span></div>
      <div className="story-stat"><strong>05<span>+</span></strong><p>Years of celebrating<br/>remarkable achievements</p><div className="stat-rule"/></div>
      <div className="story-quote"><span className="quote-mark">“</span><p>Every achievement deserves a stage. Every inspiring story deserves to be seen.</p><small>THE FTDF BELIEF</small></div>
    </div>
  </section>
}

function Upcoming() {
  const event = upcomingEvents[0]
  return <section className="upcoming section-pad" id="upcoming">
    <div className="upcoming-header"><SectionHeading eyebrow="MARK YOUR CALENDAR" title={<>The next moment<br/><em>starts here.</em></>} copy="Be part of an evening dedicated to ambition, achievement and inspiration."/><span className="upcoming-number">01 / FEATURED EVENT</span></div>
    <div className="event-feature">
      <div className="event-photo"><img src={event.image} alt="Upcoming FTDF event placeholder"/><span className="photo-tag">FTDF · UPCOMING</span></div>
      <div className="event-info">
        <span className="eyebrow"><i/>{event.eyebrow}</span>
        <h3>{event.title}</h3><span className="event-category">{event.category}</span>
        <p>{event.description}</p>
        <div className="event-meta"><div><small>DATE</small><b>{event.date}</b></div><div><small>LOCATION</small><b>{event.venue}</b></div></div>
        <span className="event-status">{event.status}</span>
        <a className="button button-outline" href="#contact">Enquire about this event <ArrowUpRight size={16}/></a>
      </div>
    </div>
    <p className="editor-note">Event information is a placeholder until confirmed details are supplied.</p>
  </section>
}

function Awards() {
  return <section className="awards section-pad" id="awards">
    <SectionHeading eyebrow="WHAT WE CELEBRATE" title={<>Different journeys.<br/><em>One standard of excellence.</em></>} copy="A diverse portfolio of recognition platforms, each celebrating excellence in its own way."/>
    <div className="category-grid">
      {categories.map((item,i)=><motion.a href="#contact" className="category-card" key={item.number} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{once:true,amount:.15}} transition={{delay:i*.06}}>
        <div className="category-image"><img src={item.image} alt={`${item.title} visual placeholder`}/><span className="category-arrow"><ArrowUpRight size={19}/></span></div>
        <div className="category-meta"><span>{item.number} / CATEGORY</span><span>FTDF</span></div>
        <h3>{item.title}</h3><p>{item.description}</p>
      </motion.a>)}
    </div>
  </section>
}

function People() {
  return <section className="people section-pad" id="people">
    <div className="people-head"><SectionHeading eyebrow="THE PEOPLE BEHIND THE EXPERIENCE" title={<>A shared vision.<br/><em>A remarkable team.</em></>} copy="Meet the people who bring each FTDF celebration to life."/></div>
    <div className="people-grid">{leadership.map((person,i)=><motion.article className="person-card" key={person.role} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true}}>
      <div className="person-image"><img src={person.image} alt={`${person.role} portrait placeholder`}/><span>0{i+1}</span></div>
      <div className="person-details"><div><small>{person.role}</small><h3>{person.name}</h3></div><p>{person.bio}</p></div>
    </motion.article>)}</div>
    <p className="editor-note">Replace placeholder names, biographies and portraits with approved FTDF team details.</p>
  </section>
}

function Gallery() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const filters = ['All', 'Awards', 'Women', 'Business', 'Education']
  const shown = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter(x=>x.category===filter), [filter])
  return <section className="gallery section-pad" id="gallery">
    <div className="gallery-heading"><SectionHeading eyebrow="THE FTDF ARCHIVE" title={<>A collection of<br/><em>unforgettable moments.</em></>} copy="The people, the applause, the milestones and the memories. Explore highlights from our journey."/></div>
    <div className="gallery-toolbar"><div className="filter-list">{filters.map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div><span>{String(shown.length).padStart(2,'0')} MOMENTS</span></div>
    <div className="gallery-grid">{shown.map((item,i)=><motion.button className={`gallery-item gallery-item-${i%3}`} key={item.id} onClick={()=>setSelected(item)} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.5}}>
      <img src={item.image} alt={item.title}/><span className="gallery-overlay"><span><small>{item.year} · {item.category}</small><b>{item.title}</b></span><ArrowUpRight size={21}/></span>
    </motion.button>)}</div>
    <p className="editor-note">Sample gallery artwork is included. Replace it with FTDF event photographs in public/assets/images/gallery and update siteContent.js.</p>
    <AnimatePresence>{selected && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><button className="lightbox-close" aria-label="Close"><X/></button><img src={selected.image} alt={selected.title}/><div><small>{selected.year} · {selected.category}</small><h3>{selected.title}</h3></div></motion.div>}</AnimatePresence>
  </section>
}

function Films() {
  const [active, setActive] = useState(null)
  return <section className="films section-pad" id="films">
    <div className="films-head"><SectionHeading eyebrow="BEYOND THE PHOTOGRAPH" title={<>Relive the energy.<br/><em>Revisit the stories.</em></>} light copy="A moving record of the people, performances and moments that make every celebration special."/></div>
    <div className="film-grid">{videos.map((video,i)=><button className="film-card" key={video.title} onClick={()=>setActive(video)}><div className="film-poster"><img src={video.poster} alt={video.title}/><span className="play-button"><Play fill="currentColor" size={18}/></span><small>FILM 0{i+1}</small></div><div className="film-caption"><div><h3>{video.title}</h3><span>{video.year}</span></div><ArrowUpRight size={19}/></div></button>)}</div>
    <p className="film-note">Add your MP4 files to public/assets/videos and update their paths in siteContent.js. Large video files are best hosted on a video platform and embedded if bandwidth is a concern.</p>
    <AnimatePresence>{active && <motion.div className="video-modal" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button className="lightbox-close" onClick={()=>setActive(null)} aria-label="Close video"><X/></button><video controls autoPlay poster={active.poster} src={active.src}>Your browser does not support video playback.</video><p>{active.title} · Check the video path in siteContent.js</p></motion.div>}</AnimatePresence>
  </section>
}

function PastEvents() {
  return <section className="past section-pad" id="past">
    <div className="past-head"><SectionHeading eyebrow="OUR JOURNEY, YEAR BY YEAR" title={<>Every year, a new<br/><em>reason to celebrate.</em></>} copy="Explore the milestones and celebrations that have shaped the FTDF story."/></div>
    <div className="timeline">{pastEvents.map((item,i)=><div className="timeline-row" key={item.year}><strong>{item.year}</strong><div className="timeline-dot"/><div className="timeline-copy"><h3>{item.title}</h3><p>{item.detail}</p></div><span className="timeline-index">0{i+1}</span></div>)}</div>
    <p className="editor-note">Past-event titles and years are sample entries; replace them with verified event history.</p>
  </section>
}

function Contact() {
  return <footer className="footer" id="contact">
    <div className="footer-top section-pad">
      <div className="footer-intro"><span className="eyebrow"><i/> LET'S CREATE SOMETHING MEANINGFUL</span><h2>Have a story<br/>worth <em>celebrating?</em></h2><a className="button button-gold" href="mailto:info@ftdf.in?subject=FTDF%20Enquiry">Start a conversation <ArrowUpRight size={16}/></a></div>
      <div className="footer-contact"><div><small>CALL US</small><a href="tel:+918220538974"><Phone size={16}/>+91 82205 38974</a></div><div><small>WRITE TO US</small><a href="mailto:info@ftdf.in"><Mail size={16}/>info@ftdf.in</a></div><div><small>VISIT US</small><p><MapPin size={16}/>8/51 Thirukkai Avenue,<br/>Virugambakkam, Chennai,<br/>Tamil Nadu 600092</p></div></div>
    </div>
    <div className="footer-bottom"><a className="brand brand-footer" href="#top"><span className="brand-mark">F<span>.</span></span><span className="brand-copy"><b>FTDF</b><small>FLARE TALENT DEVELOPMENT FEDERATION</small></span></a><span>© {new Date().getFullYear()} FTDF. ALL RIGHTS RESERVED.</span><div className="socials"><a href="#" aria-label="Instagram"><Instagram size={17}/></a><a href="#" aria-label="Facebook"><Facebook size={17}/></a><a href="#" aria-label="YouTube"><Youtube size={18}/></a></div><a className="back-top" href="#top">BACK TO TOP ↑</a></div>
  </footer>
}

export default function App() {
  return <><Header/><main><Hero/><Marquee/><Story/><Upcoming/><Awards/><People/><Gallery/><Films/><PastEvents/></main><Contact/></>
}