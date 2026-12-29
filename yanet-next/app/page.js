"use client";
import {useEffect,useState} from "react";
const T={
en:{home:"Home",portfolio:"Portfolio",about:"About",contact:"Contact",booking:"Booking ↗",eyebrow:"— Ethiopian Fashion Model",grace:"Grace in every frame.",intro:"Runway, commercial and editorial model. Telling stories through elegance, strength and timeless beauty.",view:"View Portfolio →",aboutme:"About Me →",mag:"Magazine model",available:"Available worldwide"},

am:{home:"መነሻ",portfolio:"ስራዎች",about:"ስለ እኔ",contact:"አግኙኝ",booking:"ቦታ ያዝ ↗",eyebrow:"— የኢትዮጵያ ፋሽን ሞዴል",grace:"ውበት በእያንዳንዱ ፍሬም።",intro:"የራንዌይ፣ የንግድ እና የኤዲቶሪያል ሞዴል። በኩራት፣ በጥንካሬ እና በማይጠፋ ውበት ታሪኮችን እተርካለሁ።",view:"ስራዎቼን ይመልከቱ →",aboutme:"ስለ እኔ →",mag:"የመጽሔት ሞዴል",available:"በዓለም ዙሪያ ዝግጁ"}};
const works=[["leather.jpg","Editorial"],["runway-red.jpg","Runway"],["runway-white.jpg","Runway"],["runway-blue.jpg","Runway"],["runway-embroidery.jpg","Runway"],["editorial.jpg","Editorial"],["magazine.jpg","Magazine Cover"],["bw.jpg","Black & White"],["hero.jpg","Campaign","Magazine Cover"]];
const measures=[["179 cm","Height"],["84 cm","Bust"],["69 cm","Waist"],["97 cm","Hips"],["44 cm","Shoulder"],["40 / US 9","Shoe"],["68 cm","Arms"],["Black / Brown","Hair / Eyes"]];
export default function Page(){
const [lang,setLang]=useState("en");const t=T[lang];const [filter,setFilter]=useState("All");const [light,setLight]=useState(null);const [loading,setLoading]=useState(true);const [copied,setCopied]=useState(false);
useEffect(()=>{const s=localStorage.getItem("yanet-lang");if(s&&T[s])setLang(s);const id=setTimeout(()=>setLoading(false),1600);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in")}),{threshold:.12});
document.querySelectorAll("section,.card,.stat").forEach(el=>{el.classList.add("reveal");io.observe(el)});return()=>{clearTimeout(id);io.disconnect()}},[]);
const change=e=>{setLang(e.target.value);localStorage.setItem("yanet-lang",e.target.value)};
return <main>
{loading&&<div className="preloader"><div>Yanet <em>Asfaw</em><span>Grace in every frame</span></div></div>}
{light&&<div className="lightbox" onClick={()=>setLight(null)}><img src={`/images/${light}`} alt="Yanet Asfaw"/><button>×</button></div>}
<a href="#" className="topbtn" aria-label="Back to top">↑</a>
<nav><div className="logo">Yanet <span>Asfaw</span></div><div className="links">
<a href="#">{t.home}</a><a href="#gallery">{t.portfolio}</a><a href="#about">{t.about}</a><a href="#measurements">Polas</a><a href="#gallery">Journal</a><a href="#contact">{t.contact}</a>
<select className="lang" value={lang} onChange={change} aria-label="Language"><option value="en">EN</option><option value="am">አማ</option></select>
<a className="btn fill" style={{margin:"0 0 0 18px",padding:"11px 24px"}} href="#contact">{t.booking}</a></div></nav>

<header className="hero"><div>
<div className="eyebrow">{t.eyebrow}</div><h1>YANET<br/><em>ASFAW</em></h1>
<p className="grace">{t.grace}</p><p className="lead">{t.intro}</p>
<a className="btn fill" href="#gallery">{t.view}</a><a className="btn" href="#about">{t.aboutme}</a>
<div className="stats"><div className="stat"><b>GTCO</b>{t.mag}</div><div className="stat"><b>Cover</b>GTCO Instagram</div><div className="stat"><b>179</b>cm · Runway</div></div>
<p className="eyebrow" style={{marginTop:34}}>{t.available}</p></div>
<div><div className="arch"><img src="/images/hero.jpg" alt="Yanet Asfaw"/></div>
<p style={{textAlign:"right",letterSpacing:".3em",fontSize:11}}>EDITORIAL — RUNWAY — COMMERCIAL</p></div></header>

<div className="marquee"><span>YANET ASFAW ✦ RUNWAY ✦ EDITORIAL ✦ COMMERCIAL ✦ GTCO NIGERIA ✦ YANET ASFAW ✦ RUNWAY ✦ EDITORIAL ✦ COMMERCIAL ✦ GTCO NIGERIA ✦&nbsp;</span></div>
<div className="divider"/>

<section id="about" className="two"><img src="/images/about.jpg" alt="Yanet Asfaw black and white editorial"/>
<div><div className="eyebrow">About</div><h2>Confidence, <em>professionalism</em>, adaptability.</h2>
<p className="lead">Yanet Asfaw is an experienced fashion model with runway, commercial and editorial experience. Featured as a magazine model for GTCO Nigeria and appeared on GTCO Nigeria&apos;s Instagram cover page, she has participated in professional runway shows in her home country.</p>
<p className="lead">Experienced in fashion photography, commercial shoots and live fashion events, she works comfortably with diverse brands, creative teams and international audiences — representing different styles, cultures and fashion concepts with a positive attitude.</p></div></section>

<section id="gallery"><div className="eyebrow">Selected work</div><h2>Portfolio</h2>
<div className="filters">{["All","Runway","Editorial","Campaign","Magazine Cover"].map(f=><button key={f} className={filter===f?"active":""} onClick={()=>setFilter(f)}>{f}</button>)}</div>
<div className="grid">{works.filter(([,l])=>filter==="All"||l===filter).map(([src,label])=><div className="card" key={src} onClick={()=>setLight(src)}><img src={`/images/${src}`} alt={label}/><p>{label} · tap to zoom</p></div>)}</div></section>

<section className="two"><div><div className="eyebrow">Showreel</div><h2>In <em>motion</em></h2>
<p className="lead">Runway presence, camera confidence and strong visual storytelling for brands, designers and creative projects internationally.</p></div>
<video src="/images/showreel.mp4" controls muted loop playsInline/></section>

<section id="measurements"><div className="eyebrow">Digitals · Polas</div><h2>Measurements</h2>
<div className="measure">{measures.map(([v,l])=><div key={l}><b>{v}</b>{l}</div>)}</div>
<div className="grid" style={{marginTop:22}}><div className="card"><img src="/images/digitals-full.jpg" alt="Digitals full body"/><p>Digitals</p></div>
<div className="card"><img src="/images/digitals-grid.jpg" alt="Digitals grid"/><p>Digitals</p></div></div></section>

<section id="contact" className="two"><div><div className="eyebrow">Booking</div><h2>Let&apos;s work <em>together</em></h2>
<p className="lead">For runway, editorial, commercial and brand collaborations:</p>
<p><a className="btn fill" href="mailto:yanetasfaw1@gmail.com">yanetasfaw1@gmail.com</a></p>
<p><a className="btn" href="tel:+251955412008">+251 955 412 008</a></p>
<p><a className="btn fill" href="https://www.instagram.com/yanetasfaw9" target="_blank" rel="noreferrer">◎ Instagram @yanetasfaw9</a></p>
<p><button className="btn" onClick={()=>{navigator.clipboard.writeText("yanetasfaw1@gmail.com");setCopied(true)}}>{copied?"Copied ✓":"Copy email"}</button>
<button className="btn" onClick={()=>navigator.share?navigator.share({title:"Yanet Asfaw",url:location.href}):navigator.clipboard.writeText(location.href)}>Share portfolio</button></p></div>
<form onSubmit={e=>{e.preventDefault();const f=new FormData(e.target);location.href=`mailto:yanetasfaw1@gmail.com?subject=Booking Yanet Asfaw&body=${encodeURIComponent(f.get("name")+"\n"+f.get("type")+"\n"+(f.get("date")||"")+"\n"+f.get("message"))}`}}>
<input name="name" placeholder="Your name / brand" required/>
<select name="type"><option>Runway</option><option>Editorial</option><option>Commercial</option><option>Live event</option></select>
<input name="date" type="date"/><textarea name="message" rows="5" placeholder="Tell Yanet about your project, dates and location" required/>
<button className="btn fill" type="submit">Send booking enquiry</button></form></section>

<footer><span>© Yanet Asfaw</span><span>Runway · Editorial · Commercial</span><span><a href="https://www.instagram.com/yanetasfaw9" target="_blank" rel="noreferrer">@yanetasfaw9</a> · yanetasfaw1@gmail.com</span></footer>
</main>}
