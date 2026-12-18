import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Menu, X, ArrowUpRight, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, MapPin, Waves, Utensils, Trees, Mountain, BedDouble, Sparkles, CalendarDays, Users, Phone, Instagram, MessageCircle, Check, Play, Sun, Coffee, Car, Wifi, Tv, Wind } from 'lucide-react';
import './style.css';
import front from './assets/resort-front.webp';
import aerial from './assets/resort-aerial.webp';
import night from './assets/resort-night.webp';
import evening from './assets/resort-evening.webp';
import family from './assets/family-suite.webp';
import familyInfo from './assets/family-suite-highlights.webp';
import cottage from './assets/cottage-suite.webp';
import cottageInfo from './assets/cottage-suite-highlights.webp';
import poolOne from './assets/pool-one.png';
import poolTwo from './assets/pool-two.webp';

const PHONE = '919602804676';
const wa = (message) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
const HERO_SLIDES = [front, aerial, poolOne, poolTwo];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const gallery = [front, aerial, night, evening, family, cottage, poolOne, poolTwo];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, []);

  const openBooking = () => {
    const details = `Hello The Rock Valley Resort, I would like to enquire about a stay.${checkIn ? ` Check-in: ${checkIn}.` : ''}${checkOut ? ` Check-out: ${checkOut}.` : ''} Guests: ${guests}. Please share availability and room rates starting around ₹4,000.`;
    window.open(wa(details), '_blank', 'noopener,noreferrer');
  };
  const navItems = [['The Resort', '#about'], ['Stay', '#stay'], ['Experiences', '#experiences'], ['Gallery', '#gallery'], ['Find Us', '#location']];
  return <>
    <div className="announcement"><span>AN ELEVATED HERITAGE ESCAPE</span><i /> <span>KUMBHALGARH · RAJASTHAN</span></div>
    <header className="header">
      <a className="brand" href="#top" aria-label="Rock Valley Resort home"><span className="brand-mark">RV</span><span className="brand-name">THE ROCK VALLEY <small>RESORT · KUMBHALGARH</small></span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="mobile-book" href="#booking" onClick={() => setMenuOpen(false)}>Enquire now <ArrowUpRight size={15}/></a></nav>
      <a className="header-cta" href="#booking">Plan your stay <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div key={activeSlide} className="hero-photo" style={{backgroundImage:`url(${HERO_SLIDES[activeSlide]})`}} />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light"><span className="eyebrow-line"/> A PLACE ABOVE THE EVERYDAY</div>
          <h1>Where heritage<br/><em>meets the hills.</em></h1>
          <p>A warm Rajasthani welcome, open skies and a little more room to breathe — discover a hillside retreat in Kumbhalgarh.</p>
          <div className="hero-actions"><a className="btn btn-cream" href="#booking">Discover your stay <ArrowUpRight size={17}/></a><a className="text-link light-link" href="#about">Explore the resort <ArrowRight size={17}/></a></div>
        </div>
        <div className="hero-side-note"><span>THE ROCK VALLEY RESORT</span><span>25°08' N · KUMBHALGARH</span></div>
        <div className="hero-controls"><span>0{activeSlide+1} <i/> 0{HERO_SLIDES.length}</span><button onClick={() => setActiveSlide((activeSlide+HERO_SLIDES.length-1)%HERO_SLIDES.length)} aria-label="Previous image"><ChevronLeft/></button><button onClick={() => setActiveSlide((activeSlide+1)%HERO_SLIDES.length)} aria-label="Next image"><ChevronRight/></button></div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15}/></a>
      </section>

      <section className="intro section-pad" id="about">
        <div className="intro-top"><div className="eyebrow"><span className="eyebrow-line"/> A HILLSIDE HIDEAWAY</div><span className="intro-index">01 / THE RESORT</span></div>
        <div className="intro-grid"><h2>A slower kind<br/>of <em>something special.</em></h2><div className="intro-copy"><p className="lead">Set amid the green folds of Kumbhalgarh, The Rock Valley Resort brings together heritage-inspired architecture, thoughtful comforts and wide-open views.</p><p>Come for a family break, a relaxed weekend or simply a change of scenery. Find your own rhythm between the pool, the garden and the hills beyond.</p><a className="text-link" href="#experiences">Get to know the resort <ArrowUpRight size={16}/></a></div></div>
        <div className="stat-strip"><div><strong>360°</strong><span>Nature views</span></div><div><strong>02</strong><span>Swimming pools</span></div><div><strong>01</strong><span>Beautiful destination</span></div><div><strong>∞</strong><span>Ways to unwind</span></div></div>
      </section>

      <section className="stay-section section-pad" id="stay">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR SPACE TO UNWIND</div><h2>Stay a little <em>longer.</em></h2></div><p>Heritage-inspired details, inviting spaces and room to make memories. Find the stay that feels right.</p></div>
        <div className="room-grid">
          <article className="room-card room-featured"><button className="room-image" onClick={() => setActiveImage(family)}><img src={family} alt="Family suite with two double beds and heritage-inspired interiors"/><span className="image-open">View room <ArrowUpRight size={16}/></span></button><div className="room-meta"><span>01 / FAMILY STAY</span><span>UP TO 4 GUESTS</span></div><div className="room-title"><div><h3>Family Suite</h3><p>Space for everyone, with thoughtful heritage touches.</p></div><strong>₹4,000<small> / night onwards</small></strong></div><div className="room-features"><span><BedDouble/> Two double beds</span><span><Coffee/> Tea & coffee station</span><span><Tv/> Flat-screen TV</span></div><a className="room-link" href={wa('Hello, I would like to enquire about the Family Suite at The Rock Valley Resort. Please share availability and final rates.')}>Enquire about this suite <ArrowUpRight size={16}/></a></article>
          <article className="room-card"><button className="room-image" onClick={() => setActiveImage(cottage)}><img src={cottage} alt="Cottage suite with king bed and floor-to-ceiling glass windows overlooking the hills"/><span className="image-open">View room <ArrowUpRight size={16}/></span></button><div className="room-meta"><span>02 / PRIVATE RETREAT</span><span>HILL-FACING</span></div><div className="room-title"><div><h3>Cottage Suite</h3><p>A quiet corner with glass-fronted hill views.</p></div><strong>₹4,500<small> / night onwards</small></strong></div><div className="room-features"><span><BedDouble/> King-size bed</span><span><Mountain/> Hill-facing sit-out</span><span><Wind/> Spacious interiors</span></div><a className="room-link" href={wa('Hello, I would like to enquire about the Cottage Suite at The Rock Valley Resort. Please share availability and final rates.')}>Enquire about this suite <ArrowUpRight size={16}/></a></article>
        </div>
        <p className="rate-note">*Rates shown are indicative starting prices. Please confirm availability, inclusions, taxes and final tariff directly with the resort.</p>
      </section>

      <section className="pool-section" id="experiences"><div className="pool-image"><img src={poolOne} alt="Outdoor swimming pool at the resort surrounded by green hills"/><div className="pool-image-label">A MOMENT TO YOURSELF · 01</div></div><div className="pool-copy"><div className="eyebrow light"><span className="eyebrow-line"/> MAKE TIME FOR THE GOOD THINGS</div><h2>Take the day<br/>as it <em>comes.</em></h2><p>Stretch out by the water, take a refreshing dip and let the hills set the pace. With two swimming pools and outdoor spaces to enjoy, there's room for every kind of holiday mood.</p><div className="experience-list"><div><Waves/><span><b>Two swimming pools</b><small>A refreshing pause with a view</small></span></div><div><Trees/><span><b>Garden spaces</b><small>Green corners to slow down</small></span></div><div><Utensils/><span><b>Bar & fine dining</b><small>Good food, easy evenings</small></span></div></div><a className="btn btn-outline-light" href="#booking">Make an enquiry <ArrowUpRight size={16}/></a></div></section>

      <section className="moments section-pad"><div className="moments-heading"><div className="eyebrow"><span className="eyebrow-line"/> LITTLE MOMENTS, LASTING MEMORIES</div><h2>Find your <em>kind of escape.</em></h2></div><div className="moment-grid"><button className="moment large" onClick={() => setActiveImage(poolTwo)}><img src={poolTwo} alt="Resort pool with loungers and forested hill views"/><span><small>01 / UNWIND</small><b>Blue skies. Clear mind.</b><ArrowUpRight/></span></button><button className="moment" onClick={() => setActiveImage(aerial)}><img src={aerial} alt="The resort nestled in the green Kumbhalgarh hills"/><span><small>02 / THE SETTING</small><b>Closer to nature.</b><ArrowUpRight/></span></button><button className="moment" onClick={() => setActiveImage(night)}><img src={night} alt="The resort illuminated at night"/><span><small>03 / AFTER HOURS</small><b>Evenings that glow.</b><ArrowUpRight/></span></button></div></section>

      <section className="gallery-section section-pad" id="gallery"><div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> A GLIMPSE OF ROCK VALLEY</div><h2>See it for <em>yourself.</em></h2></div><p>A few views from around the resort. Your favourite corner is waiting to be found.</p></div><div className="gallery-grid">{gallery.map((src,i)=><button className={`gallery-item gi-${i+1}`} key={src} onClick={()=>setActiveImage(src)}><img src={src} alt={`The Rock Valley Resort gallery view ${i+1}`}/><span><ArrowUpRight/></span></button>)}</div></section>

      <section className="booking-section" id="booking"><div className="booking-text"><div className="eyebrow light"><span className="eyebrow-line"/> YOUR KUMBHALGARH ESCAPE</div><h2>Let's make a<br/><em>stay of it.</em></h2><p>Tell us a little about your plans. Our team will help you with room options, availability and the details you need.</p><div className="booking-contact"><Phone size={17}/><span>Prefer to talk? <a href="tel:+919602804676">+91 96028 04676</a></span></div></div><div className="booking-form"><div className="form-top"><span>PLAN YOUR VISIT</span><span>ENQUIRY FORM · 01</span></div><label>Check-in date<div className="field"><CalendarDays/><input type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)}/></div></label><label>Check-out date<div className="field"><CalendarDays/><input type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)}/></div></label><label>Guests<div className="field"><Users/><select value={guests} onChange={e=>setGuests(e.target.value)}><option>2 Guests</option><option>1 Guest</option><option>3 Guests</option><option>4 Guests</option><option>5+ Guests</option></select></div></label><button className="btn btn-green full" onClick={openBooking}>Check availability on WhatsApp <ArrowUpRight size={17}/></button><small className="form-note">No payment required. Your enquiry opens directly in WhatsApp.</small></div></section>

      <section className="location-section section-pad" id="location"><div className="location-copy"><div className="eyebrow"><span className="eyebrow-line"/> FIND YOUR WAY HERE</div><h2>A little closer<br/>to <em>Kumbhalgarh.</em></h2><p>Find us in Kumbhalgarh, Rajasthan. Reach out to the resort team for directions, travel assistance and help planning your visit.</p><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=The+Rock+Valley+Resort+Kumbhalgarh" target="_blank" rel="noreferrer">Open location in Google Maps <ArrowUpRight size={16}/></a></div><div className="location-image"><img src={aerial} alt="The Rock Valley Resort in its green hillside setting"/><div className="map-tag"><MapPin/><span><b>The Rock Valley Resort</b><small>Kumbhalgarh, Rajasthan, India</small></span></div></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand brand-footer" href="#top"><span className="brand-mark">RV</span><span className="brand-name">THE ROCK VALLEY <small>RESORT · KUMBHALGARH</small></span></a><p>A hillside escape with a heritage heart.</p><a className="footer-phone" href="tel:+919602804676">+91 96028 04676 <ArrowUpRight size={16}/></a></div><div className="footer-bottom"><span>© 2027 THE ROCK VALLEY RESORT</span><span>KUMBHALGARH · RAJASTHAN</span><div><a href="https://www.instagram.com/rockvalleyresort/" target="_blank" rel="noreferrer"><Instagram size={16}/> Instagram</a><a href={wa('Hello, I would like to know more about The Rock Valley Resort.')} target="_blank" rel="noreferrer"><MessageCircle size={16}/> WhatsApp</a></div></div></footer>
    <a className="whatsapp-float" href={wa('Hello, I would like to enquire about a stay at The Rock Valley Resort.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/><span>Enquire on WhatsApp</span></a>
    {activeImage && <div className="lightbox" onClick={()=>setActiveImage(null)}><button className="lightbox-close" aria-label="Close image"><X/></button><img src={activeImage} alt="Resort gallery enlarged" onClick={e=>e.stopPropagation()}/></div>}
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
