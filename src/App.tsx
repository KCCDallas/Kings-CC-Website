import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaXTwitter } from 'react-icons/fa6'
import { MapPin, Phone, Mail, Clock, Quote, ChevronLeft, ChevronRight, Heart, Trophy, CheckCircle2 } from 'lucide-react'
import logo from '/assets/attachments/kings_circle_transparent_white.png'
import heroImg from '/images/hero-basketball2.avif'
import soccerImg from '/images/soccer3.avif'
import volleyImg from '/images/volleyball3.avif'
import flagImg from '/images/flagfootball2.avif'
import seniorsImg from '/images/seniors.avif'
import bibleImg from '/images/bible-study2.avif'
import tennisImg from '/images/tennis.avif'
import menBballImg from '/images/men-basketball.avif'
import facilityImg from '/images/facility.avif'

function Header() {
  const h = (id: string) => `/#${id}`
  return (
    <header className="nav">
      <div className="wrap">
        <Link to="/"><img src={logo} alt="King's Community Center logo" /></Link>
        <ul>
          <li><a href={h('programs')}>Programs</a></li>
          <li><a href={h('impact')}>Community Impact</a></li>
          <li><a href={h('facility')}>Our Facility</a></li>
          <li><a href={h('hours')}>Hours & Location</a></li>
          <li><a href={h('voices')}>Community Voices</a></li>
          <li><a href={h('register')}>Register & Connect</a></li>
        </ul>
        <Link to="/donate" className="btn btn-c">Donate</Link>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="grid cols" style={{ gridTemplateColumns: '1.4fr 1fr 1fr', gap: 40 }}>
          <div>
            <img src={logo} alt="King's Community Center" style={{ height: 80, borderRadius: 8, marginBottom: 16 }} />
            <p style={{ fontStyle: 'italic', fontWeight: 700, fontSize: 20, color: 'var(--carolina)' }}>Igniting Community. Empowering Youth. Serving Irving.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, lineHeight: 1.5 }}>
            <h3 style={{ fontSize: 22 }}>Contact</h3>
            <div style={{ display: 'flex', gap: 10 }}><MapPin size={18} color="#4B9CD3" /><span>King's Community Center<br />310 S Story Road<br />Irving, TX 75060</span></div>
            <a href="tel:2143905237" style={{ display: 'flex', gap: 10 }}><Phone size={18} color="#4B9CD3" />214.390.5237 x1039</a>
            <a href="mailto:ericingram@kingscentral.net" style={{ display: 'flex', gap: 10 }}><Mail size={18} color="#4B9CD3" />ericingram@kingscentral.net</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ fontSize: 22 }}>Explore</h3>
            <Link to="/youth-sports">Youth Sports Sign Up</Link>
            <Link to="/calendar">Community Calendar</Link>
            <Link to="/donate">Give / Donate</Link>
            <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
              <a className="soc" href="https://www.facebook.com/profile.php?id=61589637753354" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
              <a className="soc" href="https://instagram.com/kccdallas310" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a className="soc" href="https://x.com/KCC_Dallas" target="_blank" rel="noopener noreferrer" aria-label="X"><FaXTwitter /></a>
            </div>
          </div>
        </div>
        <p style={{ marginTop: 48, paddingTop: 20, borderTop: '1px solid rgba(255,255,255,.15)', fontSize: 13, opacity: .6 }}>© 2026 King's Community Center. All rights reserved.</p>
      </div>
    </footer>
  )
}

function PageHero({ eyebrow, title, img, children }: { eyebrow: string; title: string; img: string; children?: React.ReactNode }) {
  return (
    <section style={{ background: `linear-gradient(90deg, rgba(11,31,68,.95), rgba(11,31,68,.55)), url(${img}) center/cover`, color: '#fff', padding: '96px 0' }}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 style={{ fontSize: 64, marginBottom: 14 }}>{title}</h1>
        {children}
      </div>
    </section>
  )
}

const metrics = [
  { n: '2,200+', l: 'Youth Athletes Served Yearly' },
  { n: '15+', l: 'Weekly Classes & Groups' },
  { n: '5,000+', l: 'Meals Shared with Neighbors' },
  { n: '50+', l: 'Active Volunteers' },
]

const programs = [
  { t: 'Youth Sports', img: soccerImg, d: 'Basketball, soccer, volleyball and flag football leagues for ages 5–17 led by caring coaches.' },
  { t: 'Life Classes', img: seniorsImg, d: 'Financial and digital literacy, cooking, fitness, ESL, GED, and other real life seminars that build skills, fosters friendships, empowers our community.' },
  { t: 'Bible Study', img: bibleImg, d: 'Weekly studies for men, women and students — grow in faith and dig deep together.' },
  { t: 'Life Groups', img: menBballImg, d: 'Small groups that meet across Irving for camaraderie, prayer, fellowship and real-life support.' },
]

function Home() {
  const { hash } = useLocation()
  useEffect(() => { if (hash) document.querySelector(hash)?.scrollIntoView() }, [hash])
  return (
    <>
      <section style={{ background: `linear-gradient(100deg, rgba(11,31,68,.95) 25%, rgba(11,31,68,.3)), url(${heroImg}) center/cover`, color: '#fff', padding: '140px 0' }}>
        <div className="wrap">
          <p className="eyebrow">Irving, Texas · Since Day One</p>
          <h1 style={{ fontSize: 88, maxWidth: 760 }}>Where Irving <span style={{ color: 'var(--carolina)' }}>Plays, Grows</span> & Gathers</h1>
          <p className="lead" style={{ margin: '20px 0 32px' }}>Youth and adult sports, community outreach, family and professional empowerment classes, Bible studies, and faith-based life groups -- your hub for fellowship, community, and service.</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link to="/youth-sports" className="btn btn-c">Sign Up for Sports</Link>
            <Link to="/calendar" className="btn btn-o">View Calendar</Link>
          </div>
        </div>
      </section>

      <section id="impact" className="carolina" style={{ padding: '64px 0' }}>
        <div className="wrap">
          <div className="grid cols" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
            {metrics.map(m => (
              <div key={m.l} style={{ background: 'var(--navy)', color: '#fff', borderRadius: 18, padding: '32px 24px', textAlign: 'center', borderTop: '6px solid #fff' }}>
                <div className="display" style={{ fontSize: 60, color: 'var(--carolina)' }}>{m.n}</div>
                <div style={{ fontWeight: 800, textTransform: 'uppercase', fontSize: 14, letterSpacing: '.05em', marginTop: 6 }}>{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="programs">
        <div className="wrap">
          <p className="eyebrow">Programs</p>
          <h2 className="h2">Something for Every Generation</h2>
          <p className="lead" style={{ marginBottom: 40 }}>From first-time athletes to seasoned saints, there's a seat — and a team — for you.</p>
          <div className="grid cols" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
            {programs.map(p => (
              <div className="card" key={p.t}><img src={p.img} alt={p.t} /><div className="b"><h3>{p.t}</h3><p>{p.d}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <p className="eyebrow">Game On</p>
          <h2 className="h2">Youth Sports Leagues</h2>
          <div className="grid cols" style={{ gridTemplateColumns: 'repeat(5,1fr)', marginTop: 32 }}>
            {[['Basketball', heroImg], ['Soccer', soccerImg], ['Volleyball', volleyImg], ['Flag Football', flagImg], ['Red Ball Tennis', tennisImg]].map(([t, i]) => (
              <div key={t} style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', height: 300 }}>
                <img src={i} alt={t} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(transparent 40%, rgba(11,31,68,.95))', display: 'flex', alignItems: 'flex-end', padding: 20 }}>
                  <h3 style={{ fontSize: 30 }}>{t}</h3>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 32 }}><Link to="/youth-sports" className="btn btn-c">Register Your Athlete</Link></div>
        </div>
      </section>

      <section id="facility">
        <div className="wrap grid cols" style={{ gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 48 }}>
          <img src={facilityImg} alt="Gymnasium" style={{ width: '100%', borderRadius: 18, boxShadow: '0 20px 40px rgba(11,31,68,.2)' }} />
          <div>
            <p className="eyebrow">Our Facility</p>
            <h2 className="h2">Built for Play. Made for People.</h2>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
              {['Full-size indoor gymnasium', 'Outdoor multi-purpose field', 'Classrooms & life-group rooms', 'Fellowship hall & community kitchen', 'Corporate events & team building seminars'].map(x => (
                <li key={x} style={{ display: 'flex', gap: 10, fontWeight: 600 }}><CheckCircle2 color="#4B9CD3" />{x}</li>
              ))}
            </ul>
            <a href="https://www.catchcorner.com/facility-page/embedded/rental/kings-community-center" target="_blank" rel="noopener noreferrer" className="btn btn-n" style={{ marginTop: 28 }}>Facility Rental</a>
          </div>
        </div>
      </section>

      <CalendarSection compact />

      <section id="hours" className="dark">
        <div className="wrap grid cols" style={{ gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          <div>
            <p className="eyebrow">Hours & Location</p>
            <h2 className="h2">Come On In</h2>
            {[['Mon – Fri', '9:00 AM – 9:00 PM'], ['Saturday', '9:00 AM – 1:00 PM'], ['Sunday', 'CLOSED']].map(([d, t]) => (
              <div key={d} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,.15)', fontWeight: 700 }}>
                <span style={{ display: 'flex', gap: 10 }}><Clock color="#4B9CD3" size={20} />{d}</span><span>{t}</span>
              </div>
            ))}
            <p style={{ marginTop: 20, display: 'flex', gap: 10, fontWeight: 600 }}><MapPin color="#4B9CD3" />310 S Story Road, Irving, TX 75060</p>
          </div>
          <iframe title="map" src="https://maps.google.com/maps?q=310%20S%20Story%20Road%20Irving%20TX%2075060&output=embed" style={{ width: '100%', height: 360, border: 0, borderRadius: 18 }} />
        </div>
      </section>

      <Voices />

      <section id="register" className="carolina">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <p className="eyebrow" style={{ color: 'var(--navy)' }}>Register & Connect</p>
          <h2 className="h2">Find Your Place at King's</h2>
          <p className="lead" style={{ margin: '0 auto 32px' }}>Sign up for a league, join a life group, or partner with us to serve Irving.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/youth-sports" className="btn btn-n">Youth Sports Sign Up</Link>
            <Link to="/calendar" className="btn btn-n">Community Calendar</Link>
            <Link to="/donate" className="btn btn-n" style={{ background: '#fff', color: 'var(--navy)' }}>Donate Today</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function Voices() {
  const q = [
    ['My son found coaches who believe in him on and off the court. King\'s is family.', 'Maria G., Basketball Parent'],
    ['The Transformation class on Tuesday night\'s strengthens my spirit every week.', 'Harold B., Senior Member'],
    ['Our life group carried us through a hard season. This place is real community.', 'The Okafor Family'],
  ]
  return (
    <section id="voices">
      <div className="wrap">
        <p className="eyebrow">Community Voices</p>
        <h2 className="h2">Stories from Our Neighbors</h2>
        <div className="grid cols" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginTop: 32 }}>
          {q.map(([t, a]) => (
            <div key={a} className="card b" style={{ padding: 28, borderLeft: '6px solid var(--carolina)' }}>
              <Quote color="#4B9CD3" size={32} />
              <p style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.6, margin: '12px 0' }}>"{t}"</p>
              <p style={{ fontWeight: 900, textTransform: 'uppercase', fontSize: 13, color: 'var(--navy2)' }}>— {a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

type Ev = { day: number; t: string; time: string; c: string }
const cat: Record<string, string> = { Sports: '#4B9CD3', Faith: '#0B1F44', Classes: '#FFC93C', Community: '#E4572E' }
const events: Ev[] = [
  { day: 3, t: 'Flag Football Kickoff', time: '9:00 AM', c: 'Sports' },
  { day: 6, t: "Men's Bible Study", time: '6:30 AM', c: 'Faith' },
  { day: 7, t: 'Senior Line Dancing', time: '10:00 AM', c: 'Classes' },
  { day: 9, t: 'Volleyball Clinic', time: '5:30 PM', c: 'Sports' },
  { day: 10, t: 'Community Cookout', time: '12:00 PM', c: 'Community' },
  { day: 13, t: 'Financial Life Class', time: '7:00 PM', c: 'Classes' },
  { day: 15, t: 'Life Groups Night', time: '7:00 PM', c: 'Faith' },
  { day: 17, t: 'Soccer Saturday', time: '8:30 AM', c: 'Sports' },
  { day: 20, t: "Women's Bible Study", time: '9:30 AM', c: 'Faith' },
  { day: 22, t: 'ESL Conversation Class', time: '6:00 PM', c: 'Classes' },
  { day: 24, t: 'Basketball League Games', time: '10:00 AM', c: 'Sports' },
  { day: 28, t: 'Senior Game Day', time: '1:00 PM', c: 'Classes' },
  { day: 31, t: 'Fall Festival', time: '5:00 PM', c: 'Community' },
]

function CalendarSection({ compact }: { compact?: boolean }) {
  const [sel, setSel] = useState<number | null>(null)
  const first = new Date(2026, 9, 1).getDay()
  const cells = [...Array(first).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)]
  const list = sel ? events.filter(e => e.day === sel) : events
  return (
    <section id="calendar" style={{ background: compact ? '#E8F2FB' : undefined }}>
      <div className="wrap">
        <p className="eyebrow">Community Calendar</p>
        <h2 className="h2">October 2026</h2>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', margin: '8px 0 24px' }}>
          {Object.entries(cat).map(([k, v]) => <span key={k} style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13 }}><span style={{ width: 12, height: 12, borderRadius: 3, background: v }} />{k}</span>)}
        </div>
        <div className="grid cols" style={{ gridTemplateColumns: '2fr 1fr', gap: 28 }}>
          <div className="card" style={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <ChevronLeft color="#9ab" /><strong className="display" style={{ fontSize: 22 }}>October</strong><ChevronRight color="#9ab" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6 }}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d} style={{ textAlign: 'center', fontWeight: 900, fontSize: 12, textTransform: 'uppercase', color: 'var(--navy2)' }}>{d}</div>)}
              {cells.map((d, i) => {
                const ev = d ? events.filter(e => e.day === d) : []
                return (
                  <button key={i} disabled={!d} onClick={() => setSel(sel === d ? null : d)} style={{ minHeight: compact ? 64 : 92, borderRadius: 10, border: sel === d ? '2px solid var(--carolina)' : '1px solid #E1ECF6', background: d ? (sel === d ? '#E8F2FB' : '#fff') : 'transparent', padding: 6, textAlign: 'left', cursor: d ? 'pointer' : 'default', fontFamily: 'inherit' }}>
                    {d && <div style={{ fontWeight: 800, fontSize: 13 }}>{d}</div>}
                    {ev.map(e => compact
                      ? <span key={e.t} style={{ display: 'inline-block', width: 8, height: 8, borderRadius: 4, background: cat[e.c], marginRight: 3 }} />
                      : <div key={e.t} style={{ fontSize: 11, fontWeight: 700, color: e.c === 'Classes' ? '#0B1F44' : '#fff', background: cat[e.c], borderRadius: 4, padding: '2px 4px', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{e.t}</div>)}
                  </button>
                )
              })}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: compact ? 470 : 680, overflowY: 'auto' }}>
            <h3 style={{ fontSize: 24 }}>{sel ? `Oct ${sel}` : 'Upcoming Events'}</h3>
            {list.length === 0 && <p>No events this day.</p>}
            {list.map(e => (
              <div key={e.t} style={{ background: '#fff', borderRadius: 12, padding: 14, borderLeft: `6px solid ${cat[e.c]}` }}>
                <div style={{ fontWeight: 900 }}>{e.t}</div>
                <div style={{ fontSize: 13, opacity: .75 }}>Oct {e.day} · {e.time} · {e.c}</div>
              </div>
            ))}
            {compact && <Link to="/calendar" className="btn btn-n" style={{ textAlign: 'center' }}>Full Calendar</Link>}
          </div>
        </div>
      </div>
    </section>
  )
}

function CalendarPage() {
  return <><PageHero eyebrow="What's Happening" title="Community Calendar" img={seniorsImg}><p className="lead">Games, classes, studies and celebrations — click any day to see what's on.</p></PageHero><CalendarSection /></>
}

const sportOpts = ['JrNBA/JrWNBA', 'NFL Flag Football', 'MLS Go Soccer', 'USTA Red Ball Tennis']
const exp = ['1-3 years/años', '4-6 years/años', '7+ years/años']
const waiverEn = [
  "1. Assumption of Risk: I, the undersigned parent/guardian, understand that basketball training involves intense physical activity, including but not limited to running, jumping, swift directional changes, and physical contact. I acknowledge that these activities carry inherent risks of injury, including minor injuries (scrapes, bruises), severe injuries (sprains, fractures, concussions), or catastrophic events. I voluntarily assume all risks associated with my child’s participation in King’s sports trainings, clinics, and camps.",
  "2. Liability Release: I hereby release, waive, discharge, and covenant not to sue King’s Community Center, King’s Dallas Church, King’s Cathedral & Chapels, its owners, trainers, coaches, facility partners, or agents from any and all liability, claims, or demands arising out of personal injury, sickness, or property damage sustained by the participant during any training sessions or events.",
  "3. Medical Authorization: In the event of an injury or medical emergency, I authorize King’s Community Center personnel to seek and secure necessary medical treatment for my child if I cannot be reached immediately. I accept full financial responsibility for any medical expenses incurred.",
  "4. Media Release: I grant King’s Sports permission to photograph or record my child during training for promotional or social media use.",
]
const waiverEs = [
  "1. Asunción de Riesgo: Yo, el padre/tutor abajo firmante, entiendo que el entrenamiento de baloncesto implica una actividad física intensa, que incluye, entre otras cosas, correr, saltar, cambios rápidos de dirección y contacto físico. Reconozco que estas actividades conllevan riesgos inherentes de lesiones, incluidas lesiones menores (raspones, moratones), lesiones graves (esguinces, fracturas, conmociones cerebrales) o eventos catastróficos. Asumo voluntariamente todos los riesgos asociados con la participación de mi hijo/a en los entrenamientos, clínicas y campamentos de King's Sports.",
  "2. Exoneración de Responsabilidad: Por la presente libero, renuncio, eximo de responsabilidad y me comprometo a no demandar a King's Centro Comunitario, King’s Dallas Iglesia, King’s Catedral y capillas, sus propietarios, entrenadores, instalaciones asociadas o agentes por cualquier responsabilidad, reclamo o demanda que surja de lesiones personales, enfermedades o daños a la propiedad sufridos por el participante durante las sesiones de entrenamiento o eventos.",
  "3. Autorización Médica: En caso de una lesión o emergencia médica, autorizo al personal de King's Centro Comunitario a buscar y asegurar el tratamiento médico necesario para mi hijo/a si no se me puede contactar de inmediato. Acepto la total responsabilidad financiera por cualquier gasto médico incurrido.",
  "4. Autorización de Medios: Otorgo permiso a King's Centro Comunitario para fotografiar o grabar a mi hijo/a durante el entrenamiento para uso promocional o en redes sociales.",
]
const heardOpts = ['Flyer/Volante', 'Facebook Group', 'Instagram', 'Nextdoor', 'PeachJar', 'Word-of-Mouth/Boca a boca', 'Friend/Amigo', 'Coach/Entrenador']
const moreOpts = ['JrNBA - JrWNBA Basketball/Baloncesto', 'MLS Go Soccer/Futbol', 'NFL Flag Football', 'USTA Red Ball Tennis', 'Volleyball/Voleibol', 'Acting & Improv/La profesion de actor', 'Music 360/Musica 360 (on-demand virtual program/Programa virtual bajo demanda)', 'Creative Writing/Escritura Creativa', 'Fellowship of Christian Athletes Irving/Comunidad de Atletas Cristianos Irving']

const radioRow: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 10, textTransform: 'none', fontWeight: 600, fontSize: 15, flexDirection: 'row', letterSpacing: 0 }
const fieldset: React.CSSProperties = { gridColumn: '1/-1', border: 'none', display: 'flex', flexDirection: 'column', gap: 8 }
const legend: React.CSSProperties = { fontWeight: 800, fontSize: 13, textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }

function Choice({ legendText, name, opts, type = 'radio', required }: { legendText: string; name: string; opts: string[]; type?: 'radio' | 'checkbox'; required?: boolean }) {
  return (
    <fieldset style={fieldset}>
      <legend style={legend}>{legendText}{required && ' *'}</legend>
      {opts.map((o, i) => (
        <label key={o} style={radioRow}><input type={type} name={name} value={o} required={required && type === 'radio' && i === 0 ? true : undefined} style={{ width: 18, flex: 'none' }} />{o}</label>
      ))}
    </fieldset>
  )
}

function PlayerBlock({ n }: { n: number }) {
  return (
    <>
      <h3 style={{ gridColumn: '1/-1', fontSize: 22, marginTop: 8, color: 'var(--navy2)' }}>Player {n}{n === 2 ? ' (optional)' : ''}</h3>
      <label style={{ gridColumn: '1/-1' }}>Player {n}: Name - Age - Grade / Nombre y Edad y Grado{n === 1 && ' *'}<input required={n === 1} /></label>
      <Choice legendText="Sports Experience / Experiencia Deportiva" name={`exp${n}`} opts={exp} required={n === 1} />
      <Choice legendText="Sport Interested In / Deporte de interés" name={`sport${n}`} opts={sportOpts} required={n === 1} />
    </>
  )
}

function YouthSports() {
  const [done, setDone] = useState(false)
  const leagues = [
    ['JrNBA/JrWNBA Basketball', 'Ages 5–14 · Jan–Mar', '$150'],
    ['MLS GO Soccer', 'Ages 5–14 · Jan–Mar', '$175'],
    ['NFL Flag Football', 'Ages 5–17 · Jan–Mar', '$165'],
    ['USTA Red Ball Tennis', 'Ages & price coming soon', 'TBD'],
    ['Volleyball', 'Ages 6–15 · Mar–May', 'TBD'],
  ]
  return (
    <>
      <PageHero eyebrow="Winter & Spring Seasons" title="Youth Sports Sign Up" img={flagImg}><p className="lead">Ages 5–17 · Basketball · Soccer · Flag Football · Red Ball Tennis · Volleyball -- no kid sits out.</p></PageHero>
      <section>
        <div className="wrap grid cols" style={{ gridTemplateColumns: '1fr 1.4fr', gap: 40, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {leagues.map(([s, a, p]) => (
              <div key={s} className="card" style={{ padding: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div><h3 style={{ fontSize: 24 }}>{s}</h3><p style={{ fontSize: 14 }}>{a}</p></div>
                <span className="display" style={{ fontSize: 30, color: 'var(--carolina)' }}>{p}</span>
              </div>
            ))}
            <div style={{ background: 'var(--navy)', color: '#fff', borderRadius: 18, padding: 22, lineHeight: 1.6, fontSize: 14 }}>
              <strong className="display" style={{ fontSize: 20, display: 'block', marginBottom: 6 }}>Winter League Info</strong>
              Duration: January – March 2027<br />Time: Saturdays, 9:00 AM – 1:00 PM<br />Location: King's Community Center / King's Field, 310 S Story Road, Irving, TX 75060<br />Questions? Contact Coach Eric at (214) 390-5237 x1039 or 424.420.5984 (cell).
            </div>
          </div>
          <div className="card" style={{ padding: 32 }}>
            {done ? (
              <div style={{ textAlign: 'center', padding: 40 }}><Trophy size={56} color="#4B9CD3" /><h2 className="h2" style={{ marginTop: 12 }}>You're Pre-Registered!</h2><p>Thank you! We'll be in touch with next steps. ¡Gracias!</p><button className="btn btn-n" style={{ marginTop: 20 }} onClick={() => setDone(false)}>Register Another Athlete</button></div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setDone(true); window.scrollTo(0, 0) }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <h3 style={{ fontSize: 30 }}>Athlete Pre-Registration</h3>
                  <p style={{ fontSize: 14, opacity: .75, marginTop: 4 }}>KCC Youth Winter Sports Leagues · * indicates required</p>
                </div>
                <label style={{ gridColumn: '1/-1' }}>Parent Name / Nombre del Padre/Madre o Tutor *<input required /></label>
                <label>Phone / Número de Teléfono *<input type="tel" required /></label>
                <label>Email / Correo Electrónico *<input type="email" required /></label>
                <PlayerBlock n={1} />
                <PlayerBlock n={2} />
                <label style={{ gridColumn: '1/-1' }}>Do any of the players have injuries or health issues that will keep them from participating fully? Please provide the information below. / ¿Alguno de los jugadores tiene lesiones o problemas de salud que les impedirán participar plenamente? *<textarea rows={3} required /></label>
                <Choice legendText="I understand that I will have to pay in full at the beginning of each session upon arrival on the first day. / Entiendo que tendré que pagar la totalidad al comienzo de cada sesión, a mi llegada el primer día." name="pay" opts={['Yes/Sí']} required />
                <Choice legendText="I understand that I will have to sign a liability waiver before arrival in order for my child(ren) to participate. / Entiendo que tendré que firmar una renuncia de responsabilidad al llegar para que mi(s) hijo(s) pueda(n) participar." name="waiverAck" opts={['Yes/Sí']} required />
                <div style={{ gridColumn: '1/-1' }}>
                  <h3 style={{ fontSize: 22, marginBottom: 8 }}>Liability Waiver</h3>
                  <div style={{ maxHeight: 280, overflowY: 'auto', border: '2px solid #D3E3F1', borderRadius: 10, padding: 16, fontSize: 13, lineHeight: 1.6, background: '#F4F8FC' }}>
                    <strong>ENGLISH</strong>
                    {waiverEn.map(p => <p key={p} style={{ margin: '8px 0' }}>{p}</p>)}
                    <strong>ESPAÑOL</strong>
                    {waiverEs.map(p => <p key={p} style={{ margin: '8px 0' }}>{p}</p>)}
                  </div>
                </div>
                <fieldset style={fieldset}>
                  <legend style={legend}>Signature / Firma *</legend>
                  <label style={{ ...radioRow, alignItems: 'flex-start' }}><input type="checkbox" required style={{ width: 18, flex: 'none', marginTop: 3 }} />By CHECKING THE BOX, I certify that I have read, understood, and agree to all the terms stated above in this bilingual document. / Al marcar la casilla, certifico que he leído, entendido y acepto todos los términos establecidos anteriormente en este documento bilingüe. Yes, I agree / Sí, estoy de acuerdo.</label>
                </fieldset>
                <Choice legendText="Where did you hear about KCC's Youth Sports Leagues? / ¿Dónde se enteró de las Ligas Deportivas Juveniles de KCC?" name="heard" opts={heardOpts} required />
                <Choice legendText="Are you interested in private 1v1 or group training sessions at King's Community Center? / ¿Está interesado en sesiones de entrenamiento individuales (1v1) o grupales en el Centro Comunitario King's?" name="training" opts={['Yes/Sí', 'Not at this time/No en este momento']} required />
                <Choice legendText="What other KCC activities would you like to learn more about? / ¿Sobre qué actividades de KCC le gustaría obtener más información? (check all that apply)" name="more" opts={moreOpts} type="checkbox" />
                <button className="btn btn-c" style={{ gridColumn: '1/-1' }}>Submit Pre-Registration</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}


function Donate() {
  const [amt, setAmt] = useState(50)
  const [freq, setFreq] = useState('One-time')
  const [done, setDone] = useState(false)
  return (
    <>
      <PageHero eyebrow="Give Generously" title="Fuel the Mission" img={heroImg}><p className="lead">Your gift puts uniforms on athletes, meals on tables and hope in hearts across Irving.</p></PageHero>
      <section>
        <div className="wrap grid cols" style={{ gridTemplateColumns: '1fr 1fr', gap: 40 }}>
          <div>
            <h2 className="h2">Your Impact</h2>
            {[['$25', 'Provides a jersey for one young athlete'], ['$50', 'Furnishes refreshments for youth during events'], ['$100', 'Funds a youth sports scholarship'], ['$250', 'Sponsors a full senior activity month']].map(([a, d]) => (
              <div key={a} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #D3E3F1' }}>
                <span className="display" style={{ fontSize: 36, color: 'var(--carolina)', width: 90 }}>{a}</span><span style={{ fontWeight: 600 }}>{d}</span>
              </div>
            ))}
          </div>
          <div className="card" style={{ padding: 32 }}>
            {done ? (
              <div style={{ textAlign: 'center', padding: 40 }}><Heart size={56} color="#4B9CD3" fill="#4B9CD3" /><h2 className="h2" style={{ marginTop: 12 }}>Thank You!</h2><p>Your {freq.toLowerCase()} gift of ${amt} is igniting community in Irving.</p></div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setDone(true) }} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', background: '#E8F2FB', borderRadius: 999, padding: 4 }}>
                  {['One-time', 'Monthly'].map(f => <button type="button" key={f} onClick={() => setFreq(f)} className="btn" style={{ flex: 1, background: freq === f ? 'var(--navy)' : 'transparent', color: freq === f ? '#fff' : 'var(--navy)' }}>{f}</button>)}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                  {[25, 50, 100, 250].map(a => <button type="button" key={a} onClick={() => setAmt(a)} className="btn" style={{ background: amt === a ? 'var(--carolina)' : '#fff', border: '2px solid var(--carolina)', color: 'var(--navy)' }}>${a}</button>)}
                </div>
                <label>Custom Amount<input type="number" min={1} value={amt} onChange={e => setAmt(Number(e.target.value))} /></label>
                <label>Designation<select><option>Where needed most</option><option>Youth Sports</option><option>Life Classes</option><option>Senior Programs</option><option>Facility Fund</option></select></label>
                <label>Full Name<input required /></label>
                <label>Email<input type="email" required /></label>
                <button className="btn btn-c">Give ${amt} {freq === 'Monthly' ? '/ month' : ''}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function App() {
  return (
    <Router>
      <body>
        <ScrollTop />
        <Header />
        <main>
          <Routes>
            <Route path="/donate" element={<Donate />} />
            <Route path="/youth-sports" element={<YouthSports />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </body>
    </Router>
  )
}

export default App
