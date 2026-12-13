import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "LA RISATA® — Nati dalla strada" }, { name: "description", content: "La cultura della pizza incontra lo streetwear indipendente. Da Pescara, con carattere." }] }),
  component: Index,
});

const shirts = [1, 2, 3, 4, 5];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="lr-site">
      <div className="lr-topline"><span>PESCARA, ITALIA</span><span>CULTURA URBANA INDIPENDENTE</span><span>DAL 2011</span></div>
      <header className="lr-nav">
        <a className="lr-brand lr-brand-logo" href="#top" aria-label="La Risata — pagina iniziale"><img src="/assets/brand/logo-original.png" alt="Logo originale La Risata — Since 2011" /></a>
        <nav className={menuOpen ? "lr-links is-open" : "lr-links"}>
          <a href="#universo" onClick={() => setMenuOpen(false)}>IL PROGETTO</a>
          <a href="#collezione" onClick={() => setMenuOpen(false)}>COLLEZIONE 01</a>
        </nav>
        <a className="lr-nav-cta" href="#collezione">SCOPRI LE T-SHIRT <ArrowUpRight size={15}/></a>
        <button className="lr-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Apri o chiudi il menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="lr-hero" id="top">
        <video className="lr-hero-background-video" autoPlay muted loop playsInline preload="metadata" poster="/assets/brand/mascots.webp" aria-hidden="true">
          <source src="/assets/brand/video/hero-background.mp4" type="video/mp4" />
        </video>
        <div className="lr-hero-video-shade" />
        <div className="lr-hero-noise" />
        <div className="lr-hero-copy">
          <img className="lr-hero-brand-title" src="/assets/brand/comic-universe-by-la-risata.png" alt="Comic Universe by La Risata®" fetchPriority="high" />
          <h1>NON SIAMO<br/>QUI PER<br/><em>UNIFORMARCI</em><span>.</span></h1>
          <a href="#universo" className="lr-hero-link">SCOPRI IL NOSTRO MONDO <ArrowDown size={16}/></a>
        </div>
        <div className="lr-hero-bottomline"><span>LA RISATA® / COMIC UNIVERSE</span><span>SCORRI E SCOPRI ↓</span></div>
      </section>

      <section className="lr-marquee" aria-label="Manifesto del marchio"><div>NESSUNA REGOLA <b>✳</b> SOLO CARATTERE <b>✳</b> PESCARA UNDERGROUND <b>✳</b> NATI DALLA STRADA <b>✳</b> NESSUNA REGOLA <b>✳</b> SOLO CARATTERE <b>✳</b></div></section>

      <section className="lr-intro" id="universo">
        <div className="lr-intro-side lr-story-only"><div className="lr-universe-copy"><h3>UN UNIVERSO FUORI DAGLI SCHEMI, DOVE LA FANTASIA DIVENTA PROTAGONISTA.</h3><p>LA RISATA trasforma la cultura della pizza in un mondo indipendente, fatto di personaggi originali, illustrazioni e streetwear. Un progetto che unisce creatività, ironia e immaginario pop, tra fumetti, cinema e cultura underground.</p><p>Ogni personaggio avrà una propria identità, un carattere e un mondo da esplorare. Saranno protagonisti di viaggi nel tempo, missioni impossibili, incontri improbabili e avventure ispirate all'immaginario che ha fatto sognare intere generazioni.</p><p>Dalle tavole dei fumetti alle grandi scene del cinema, ogni storia prenderà vita attraverso interpretazioni originali, con l'ironia e lo stile inconfondibile di <strong>LA RISATA COMIC UNIVERSE</strong>.</p><p className="lr-universe-final">NON SONO SEMPLICI MASCOTTE. SONO I PROTAGONISTI DI UN UNIVERSO TUTTO DA SCOPRIRE. 🍕🎬</p></div><a className="lr-text-link" href="#collezione">SCOPRI LA PRIMA COLLEZIONE <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="lr-drop" id="collezione">
        <div className="lr-drop-head"><div><h2>COLLEZIONE<br/><span>2027</span></h2></div><p className="lr-drop-desc">CINQUE GRAFICHE ORIGINALI.<br/>UN SOLO UNIVERSO.<br/><b>CARATTERE SENZA COMPROMESSI.</b></p></div>
        <div className="lr-product-grid">{shirts.map((number) => <article className={`lr-product product-${number}`} key={number}><div className="lr-product-top"><span>LR / 0{number}</span><span>EDIZIONE 01</span></div><div className="lr-shirt-stage"><img className="lr-shirt-image" src={`/assets/brand/tshirts/tshirt-${number}.png`} alt={`T-shirt ${number} nera con grafica illustrata`} loading="lazy"/><span className="lr-product-number">0{number}</span></div><div className="lr-product-info"><div><h3>T-SHIRT {number}</h3><p>NERA · GRAFICA FRONTALE</p></div><span className="lr-product-arrow"><ArrowUpRight/></span></div></article>)}</div>
        <div className="lr-drop-footer"><span>COLLEZIONE 01 / 2026</span><span>5 T-SHIRT · 5 GRAFICHE</span><span>LA RISATA®</span></div>
      </section>

      <section className="lr-gallery" id="gallery">
        <div className="lr-gallery-head"><p className="lr-kicker">LA RISATA® / COMIC UNIVERSE</p><h2>INDOSSA<br/><span>IL TUO UNIVERSO.</span></h2><p>LE GRAFICHE PRENDONO VITA. CINQUE PERSONAGGI, CINQUE STORIE, UN SOLO STILE.</p></div>
        <div className="lr-gallery-grid">
          <figure><img src="/assets/brand/gallery/look-01.jpg" alt="T-shirt La Risata con personaggio pizza e fantasma indossata" loading="lazy"/><figcaption>LOOK 01 / THE ORIGINAL</figcaption></figure>
          <figure><img src="/assets/brand/gallery/look-02.jpg" alt="T-shirt La Risata con burger galattico indossata" loading="lazy"/><figcaption>LOOK 02 / GALAXY BURGER</figcaption></figure>
          <figure><img src="/assets/brand/gallery/look-03.jpg" alt="T-shirt La Risata con pizza e auto nel tempo indossata" loading="lazy"/><figcaption>LOOK 03 / TIME TRAVEL</figcaption></figure>
          <figure><img src="/assets/brand/gallery/look-04.jpg" alt="T-shirt La Risata con burger esploratore indossata" loading="lazy"/><figcaption>LOOK 04 / THE EXPLORER</figcaption></figure>
          <figure><img src="/assets/brand/gallery/look-05.jpg" alt="T-shirt La Risata con personaggi pizza e burger in un portale cosmico indossata" loading="lazy"/><figcaption>LOOK 05 / MULTIVERSE</figcaption></figure>
        </div>
      </section>

      <section className="lr-film" aria-label="Video Comic Universe">
        <div className="lr-film-head">
          <p className="lr-kicker">LA RISATA® / BEHIND THE UNIVERSE</p>
          <h2>PORTA IL TUO<br/><span>UNIVERSO IN STRADA.</span></h2>
          <p>PERSONAGGI, STORIE E GRAFICHE. NON È SOLO UNA T-SHIRT: È IL NOSTRO MONDO.</p>
        </div>
        <div className="lr-film-frame">
          <video controls playsInline preload="metadata" poster="/assets/brand/gallery/comic-universe-film-poster.jpg" aria-label="Video promozionale Comic Universe by La Risata">
            <source src="/assets/brand/gallery/comic-universe-film.mp4" type="video/mp4" />
            Il tuo browser non supporta la riproduzione video.
          </video>
        </div>
      </section>

      <section className="lr-film lr-film-second" aria-label="Video lookbook streetwear Comic Universe">
        <div className="lr-film-head">
          <p className="lr-kicker">LA RISATA® / STREET LOOKBOOK</p>
          <h2>IL NOSTRO STILE<br/><span>IN STRADA.</span></h2>
          <p>LA COLLEZIONE COMIC UNIVERSE PRENDE VITA.</p>
        </div>
        <div className="lr-film-frame">
          <video controls playsInline preload="metadata" poster="/assets/brand/gallery/comic-universe-lookbook-poster.jpg" aria-label="Video lookbook streetwear Comic Universe by La Risata">
            <source src="/assets/brand/gallery/comic-universe-lookbook-video.mp4" type="video/mp4" />
            Il tuo browser non supporta la riproduzione video.
          </video>
        </div>
      </section>

      <section className="lr-cta" id="contatti"><div className="lr-cta-symbol"><img src="/assets/brand/logo-original.png" alt="Logo originale La Risata® — Since 2011" /></div><p className="lr-kicker">IL NOSTRO UNIVERSO È APPENA INIZIATO</p><h2>RESTA<br/><span>IN ATTESA.</span></h2><p>Segui il prossimo capitolo: nuove collezioni, nuove storie, la stessa anima underground.</p><a href="https://www.instagram.com/larisatacomicuniverse/" target="_blank" rel="noreferrer" className="lr-instagram"><span className="lr-ig-mark">IG</span> SEGUI IL PROGETTO <ArrowUpRight size={16}/></a></section>

      <footer className="lr-footer"><a className="lr-brand lr-brand-logo" href="#top" aria-label="La Risata"><img src="/assets/brand/logo-original.png" alt="Logo originale La Risata — Since 2011" /></a><p>NATI DALLA STRADA.<br/>CRESCIUTI A PESCARA.</p><span>© LA RISATA 2026</span></footer>
    </main>
  );
}
