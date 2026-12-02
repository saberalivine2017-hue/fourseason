import { useEffect, useRef, useState } from 'react'
import './App.css'

const photos = {
  hero: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=85',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80',
  suite: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80',
  pool: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80',
  restaurant: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80',
  lounge: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
  exterior: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
  breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1000&q=80',
}

const rooms = [
  { name: 'Chambre Élégance', detail: 'Le confort, tout simplement', size: '28 m²', guests: '2 personnes', price: 'À partir de 180 €', image: photos.room, tag: 'La préférée' },
  { name: 'Chambre Signature', detail: 'Une belle échappée à deux', size: '36 m²', guests: '2 personnes', price: 'À partir de 240 €', image: photos.suite, tag: 'Vue dégagée' },
  { name: 'Suite Fourseason', detail: 'L’art de prendre son temps', size: '52 m²', guests: '2 à 4 personnes', price: 'À partir de 360 €', image: photos.lounge, tag: 'La plus spacieuse' },
]

const galleryItems = [
  { title: 'Une chambre pour ralentir', category: 'Chambres', image: photos.room },
  { title: 'Les instants au bord de l’eau', category: 'Extérieurs', image: photos.pool },
  { title: 'Une table inspirée', category: 'Restaurant', image: photos.restaurant },
  { title: 'L’élégance des matières', category: 'Espaces communs', image: photos.lounge },
  { title: 'Le plaisir des matins doux', category: 'Restaurant', image: photos.breakfast },
  { title: 'Bienvenue chez vous', category: 'Extérieurs', image: photos.exterior },
]

const filters = ['Tout voir', 'Chambres', 'Espaces communs', 'Restaurant', 'Extérieurs']

function ArrowIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 10h13m-5-5 5 5-5 5" /></svg>
}

function LoadingScreen() {
  const [leaving, setLeaving] = useState(false)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setLeaving(true), 7600)
    const removeTimer = window.setTimeout(() => setVisible(false), 8000)

    return () => {
      window.clearTimeout(fadeTimer)
      window.clearTimeout(removeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={`loading-screen${leaving ? ' is-leaving' : ''}`} role="status" aria-label="Chargement de Fourseason">
      <div className="loader-lockup">
        <span className="loader-wordmark">FOUR <em>SEASON</em></span>
        <span className="loader-caption">HÔTEL · MAISON DE VIE</span>
        <svg className="loader-plant" viewBox="0 0 120 150" fill="none" aria-hidden="true">
          <path className="plant-stem" d="M60 143C59 120 66 101 60 81 56 65 51 49 59 12" />
          <path className="plant-leaf leaf-one" d="M58 103C42 99 30 88 25 72 41 72 53 81 60 94" />
          <path className="plant-vein leaf-one-vein" d="M29 76C40 82 49 89 58 99" />
          <path className="plant-leaf leaf-two" d="M61 83C76 78 87 66 90 50 75 52 65 62 60 75" />
          <path className="plant-vein leaf-two-vein" d="M86 55C76 62 68 70 62 80" />
          <path className="plant-leaf leaf-three" d="M57 63C42 57 34 44 34 29 48 33 57 43 60 55" />
          <path className="plant-vein leaf-three-vein" d="M38 34C47 41 54 49 59 60" />
          <path className="plant-leaf leaf-four" d="M60 47C73 41 80 29 78 15 66 20 60 29 59 40" />
          <path className="plant-vein leaf-four-vein" d="M74 20C68 27 63 35 60 44" />
        </svg>
        <span className="loader-rule" />
      </div>
    </div>
  )
}

function WelcomePopup({ onClose, closeButtonRef }) {
  return (
    <div className="welcome-overlay" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="welcome-popup" role="dialog" aria-modal="true" aria-labelledby="welcome-title" onKeyDown={(event) => {
        if (event.key !== 'Tab') return

        const focusable = event.currentTarget.querySelectorAll('button:not(:disabled), a[href]')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }}>
        <button className="welcome-close" ref={closeButtonRef} type="button" onClick={onClose} aria-label="Fermer la fenêtre de bienvenue">×</button>
        <div className="welcome-popup-image">
          <img src={photos.lounge} alt="Le salon chaleureux de l’hôtel Fourseason" />
          <span>F · HÔTEL</span>
        </div>
        <div className="welcome-popup-content">
          <p className="eyebrow">Bienvenue chez Fourseason</p>
          <h2 id="welcome-title">Votre prochaine<br /><em>parenthèse commence ici.</em></h2>
          <p>Un lieu pensé pour ralentir, savourer et se retrouver. Nous sommes heureux de vous accueillir.</p>
          <a className="button button-dark" href="#reservation" onClick={onClose}>Préparer mon séjour <ArrowIcon /></a>
          <button className="welcome-dismiss" type="button" onClick={onClose}>Découvrir le site</button>
        </div>
      </section>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState('FR')
  const [galleryFilter, setGalleryFilter] = useState('Tout voir')
  const [bookingSent, setBookingSent] = useState(false)
  const [contactSent, setContactSent] = useState(false)
  const [arrivalDate, setArrivalDate] = useState('')
  const [welcomeOpen, setWelcomeOpen] = useState(false)
  const welcomeCloseRef = useRef(null)

  useEffect(() => {
    const welcomeTimer = window.setTimeout(() => {
      if (window.localStorage.getItem('fourseason-welcome-seen') !== 'true') {
        setWelcomeOpen(true)
      }
    }, 8000)

    return () => window.clearTimeout(welcomeTimer)
  }, [])

  useEffect(() => {
    if (!welcomeOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    welcomeCloseRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        window.localStorage.setItem('fourseason-welcome-seen', 'true')
        setWelcomeOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [welcomeOpen])

  function dismissWelcome() {
    window.localStorage.setItem('fourseason-welcome-seen', 'true')
    setWelcomeOpen(false)
  }

  const filteredPhotos = galleryFilter === 'Tout voir'
    ? galleryItems
    : galleryItems.filter((item) => item.category === galleryFilter)

  function submitBooking(event) {
    event.preventDefault()
    const form = event.currentTarget
    const departure = form.elements.departure
    departure.setCustomValidity(
      departure.value <= form.elements.arrival.value
        ? 'La date de départ doit être postérieure à la date d’arrivée.'
        : '',
    )
    if (!form.reportValidity()) return
    setBookingSent(true)
  }

  function submitContact(event) {
    event.preventDefault()
    setContactSent(true)
  }

  return (
    <>
      <LoadingScreen />
      {welcomeOpen && <WelcomePopup onClose={dismissWelcome} closeButtonRef={welcomeCloseRef} />}
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="site-header">
        <a className="brand" href="#accueil" aria-label="Fourseason, accueil">
          <span className="brand-mark">F</span>
          <span className="brand-name">fourseason<span className="brand-caption">HÔTEL · MAISON DE VIE</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigation principale">
          <a href="#chambres" onClick={() => setMenuOpen(false)}>Chambres</a>
          <a href="#experiences" onClick={() => setMenuOpen(false)}>La maison</a>
          <a href="#restaurant" onClick={() => setMenuOpen(false)}>Restaurant</a>
          <a href="#galerie" onClick={() => setMenuOpen(false)}>Galerie</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <label className="language-picker">
            <span className="sr-only">Langue du site</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)} aria-label="Choisir la langue">
              <option value="FR">FR</option>
              <option value="EN">EN</option>
              <option value="AR">AR</option>
            </select>
          </label>
          <a className="button button-dark header-book" href="#reservation">Réserver <ArrowIcon /></a>
        </div>
      </header>

      <main id="contenu">
        <section className="hero" id="accueil" aria-labelledby="hero-title">
          <img className="hero-image" src={photos.hero} alt="Chambre lumineuse et élégante de l’hôtel Fourseason" fetchPriority="high" />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light"><span /> L’art de se sentir ailleurs</p>
            <h1 id="hero-title">Le temps de<br /><em>vous retrouver.</em></h1>
            <p className="hero-description">Une maison à part, pensée pour les beaux moments et les séjours qui ont un goût de revenez-y.</p>
            <a className="button button-light" href="#reservation">Réserver votre séjour <ArrowIcon /></a>
          </div>
          <div className="hero-foot">
            <span>UN LIEU À DÉCOUVRIR, UNE HISTOIRE À ÉCRIRE</span>
            <a href="#bienvenue">DÉFILER <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="booking-wrap" id="reservation" aria-labelledby="booking-title">
          <form className="booking-bar" onSubmit={submitBooking}>
            <div className="booking-intro">
              <span className="eyebrow">Votre parenthèse commence ici</span>
              <h2 id="booking-title">Réserver un séjour</h2>
            </div>
            <label className="booking-field">
              <span>Arrivée</span>
              <input type="date" name="arrival" required aria-label="Date d’arrivée" min={new Date().toISOString().slice(0, 10)} value={arrivalDate} onChange={(event) => setArrivalDate(event.target.value)} />
            </label>
            <label className="booking-field">
              <span>Départ</span>
              <input type="date" name="departure" required aria-label="Date de départ" min={arrivalDate || undefined} />
            </label>
            <label className="booking-field">
              <span>Voyageurs</span>
              <select name="guests" defaultValue="2">
                <option value="1">1 personne</option><option value="2">2 personnes</option><option value="3">3 personnes</option><option value="4">4 personnes</option>
              </select>
            </label>
            <label className="booking-field">
              <span>Votre chambre</span>
              <select name="room" defaultValue="">
                <option value="">Tous les types</option>
                {rooms.map((room) => <option key={room.name} value={room.name}>{room.name}</option>)}
              </select>
            </label>
            <button className="button button-dark booking-submit" type="submit">Voir les disponibilités <ArrowIcon /></button>
            {bookingSent && <p className="form-feedback" role="status">Merci ! Contactez-nous pour confirmer les disponibilités de votre séjour.</p>}
          </form>
        </section>

        <section className="welcome section-pad" id="bienvenue">
          <div className="welcome-stamp" aria-hidden="true">F<span>✳</span></div>
          <div className="welcome-copy">
            <p className="eyebrow">Bienvenue chez Fourseason</p>
            <h2>Un peu plus qu’un hôtel.<br /><em>Votre maison, ailleurs.</em></h2>
            <p>Il y a des lieux où l’on arrive. Et puis il y a ceux où l’on se sent tout de suite à sa place. Fourseason cultive cette sensation rare : un accueil sincère, des attentions délicates et la liberté de vivre chaque instant à votre rythme.</p>
            <a className="text-link" href="#experiences">Découvrir la maison <ArrowIcon /></a>
          </div>
          <div className="welcome-image-wrap">
            <img src={photos.lounge} alt="Salon chaleureux aux matières naturelles" loading="lazy" />
            <span className="image-note">L’élégance sans en faire trop.</span>
          </div>
        </section>

        <section className="rooms section-pad" id="chambres">
          <div className="section-heading">
            <div><p className="eyebrow">Vos nuits, autrement</p><h2>Des chambres qui<br /><em>ont une âme.</em></h2></div>
            <p>Des matières choisies, une lumière douce et tout le confort qu’il faut. À vous de choisir votre façon de vous évader.</p>
          </div>
          <div className="room-grid">
            {rooms.map((room, index) => (
              <article className={`room-card room-card-${index + 1}`} key={room.name}>
                <a className="room-image" href="#reservation" aria-label={`Réserver : ${room.name}`}>
                  <img src={room.image} alt={`${room.name}, chambre élégante de l’hôtel`} loading="lazy" />
                  <span className="room-tag">{room.tag}</span>
                  <span className="round-arrow"><ArrowIcon /></span>
                </a>
                <div className="room-meta"><span>{room.size}</span><span>{room.guests}</span></div>
                <h3>{room.name}</h3>
                <p>{room.detail}</p>
                <div className="room-bottom"><span>{room.price}<small> / nuit</small></span><a href="#reservation">Découvrir <ArrowIcon /></a></div>
              </article>
            ))}
          </div>
          <p className="content-note">Chambres et tarifs présentés à titre d’exemple, à personnaliser selon votre offre.</p>
        </section>

        <section className="experiences" id="experiences">
          <div className="experience-image">
            <img src={photos.pool} alt="Piscine extérieure entourée de verdure" loading="lazy" />
            <span className="experience-caption">Le bonheur tient parfois à peu de choses.</span>
          </div>
          <div className="experience-copy">
            <p className="eyebrow eyebrow-light">L’expérience Fourseason</p>
            <h2>Les petits riens<br />qui changent <em>tout.</em></h2>
            <p>Un café qui vous attend, une adresse partagée au bon moment, un espace pour souffler. Notre équipe aime les détails qui rendent un séjour vraiment personnel.</p>
            <ul className="amenities">
              <li><span>01</span> Petit-déjeuner aux saveurs locales</li>
              <li><span>02</span> Piscine & espaces de détente</li>
              <li><span>03</span> Wi-Fi haut débit dans toute la maison</li>
              <li><span>04</span> Conciergerie attentive, à votre écoute</li>
            </ul>
            <a className="text-link text-link-light" href="#contact">Nous demander conseil <ArrowIcon /></a>
            <p className="content-note content-note-light">Services à confirmer et adapter selon les équipements de l’établissement.</p>
          </div>
        </section>

        <section className="restaurant section-pad" id="restaurant">
          <div className="restaurant-copy">
            <p className="eyebrow">La table Fourseason</p>
            <h2>De belles choses,<br /><em>à partager.</em></h2>
            <p>Une cuisine généreuse, inspirée par les saisons et les bons produits. Le plaisir simple de se retrouver autour d’une jolie table, du premier café au dernier verre.</p>
            <div className="restaurant-hours"><span>LE RESTAURANT</span><strong>Petit-déjeuner · Déjeuner · Dîner</strong><small>Horaires et jours d’ouverture à confirmer</small></div>
            <a className="button button-outline" href="#contact">Découvrir la carte <ArrowIcon /></a>
          </div>
          <div className="restaurant-photo">
            <img src={photos.restaurant} alt="Table dressée dans un restaurant élégant" loading="lazy" />
            <span className="photo-caption">Une invitation à prendre le temps.</span>
          </div>
        </section>

        <section className="gallery section-pad" id="galerie">
          <div className="section-heading gallery-heading">
            <div><p className="eyebrow">Un aperçu de la maison</p><h2>Les beaux moments<br /><em>en images.</em></h2></div>
            <p>Quelques instants de vie à Fourseason. La suite, c’est vous qui l’imaginez.</p>
          </div>
          <div className="gallery-filters" role="group" aria-label="Filtrer les photos de la galerie">
            {filters.map((filter) => <button key={filter} type="button" className={galleryFilter === filter ? 'filter-button active' : 'filter-button'} aria-pressed={galleryFilter === filter} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}
          </div>
          <div className="gallery-grid">
            {filteredPhotos.map((item, index) => (
              <figure className={`gallery-item gallery-item-${index + 1}`} key={item.title}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <figcaption><span>{item.category}</span>{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="offer">
          <div className="offer-image"><img src={photos.breakfast} alt="Petit-déjeuner généreux aux fruits frais" loading="lazy" /></div>
          <div className="offer-copy">
            <p className="eyebrow eyebrow-light">L’occasion de s’évader</p>
            <h2>Un matin de plus.<br /><em>Et si on restait ?</em></h2>
            <p>Prolongez le plaisir avec une nuit supplémentaire et savourez le luxe de ne pas regarder l’heure.</p>
            <a className="button button-light" href="#reservation">Voir les disponibilités <ArrowIcon /></a>
            <span className="offer-footnote">Offre exemple à adapter selon les périodes et conditions.</span>
          </div>
        </section>

        <section className="nearby section-pad" id="alentours">
          <div className="nearby-map" role="img" aria-label="Carte à compléter avec l’emplacement de l’hôtel">
            <div className="map-grid" />
            <div className="map-pin"><span>F</span></div>
            <div className="map-label">Fourseason<br /><small>Votre prochaine escale</small></div>
            <span className="map-street street-one">RUE DES VOYAGEURS</span>
            <span className="map-street street-two">AVENUE DU TEMPS</span>
            <span className="map-water" />
          </div>
          <div className="nearby-copy">
            <p className="eyebrow">Autour de la maison</p>
            <h2>À chacun son<br /><em>chemin de traverse.</em></h2>
            <p>Flâner sans itinéraire, dénicher une bonne adresse, partir à la découverte des trésors du coin. Notre équipe vous partage ses coups de cœur, selon vos envies.</p>
            <ul className="nearby-list">
              <li><span>À voir</span><strong>Les incontournables du quartier</strong></li>
              <li><span>À vivre</span><strong>Balades & découvertes locales</strong></li>
              <li><span>À savourer</span><strong>Nos meilleures adresses gourmandes</strong></li>
            </ul>
            <a className="text-link" href="#contact">Demander nos bonnes adresses <ArrowIcon /></a>
            <p className="content-note">Carte et lieux à proximité à renseigner selon l’adresse réelle de l’hôtel.</p>
          </div>
        </section>

        <section className="testimonials section-pad" id="avis">
          <p className="eyebrow">Les mots qui nous touchent</p>
          <h2>La plus belle des récompenses,<br /><em>c’est votre sourire.</em></h2>
          <p className="review-placeholder">Vos témoignages trouveront leur place ici.<br />Ajoutez les avis authentiques de vos voyageurs pour inspirer les prochains.</p>
          <div className="review-dots" aria-hidden="true"><span /><span /><span /></div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">Nous sommes tout près</p>
            <h2>Une question ?<br /><em>Parlons-en.</em></h2>
            <p>Un séjour à organiser, une envie particulière ou simplement besoin d’un renseignement ? Nous serons ravis de vous répondre.</p>
            <div className="contact-details">
              <div><span>ÉCRIVEZ-NOUS</span><a href="mailto:bonjour@fourseason-hotel.com">bonjour@fourseason-hotel.com</a></div>
              <div><span>APPELEZ-NOUS</span><a href="tel:+33000000000">+33 (0)0 00 00 00 00</a></div>
              <div><span>RETROUVEZ-NOUS</span><p>Adresse de l’hôtel à compléter<br />Ville, pays</p></div>
            </div>
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=adresse+de+l%27h%C3%B4tel+Fourseason" target="_blank" rel="noreferrer">Ouvrir l’itinéraire <ArrowIcon /></a>
            <p className="content-note">Coordonnées de démonstration — remplacez-les par vos informations réelles.</p>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <h3>Écrivez-nous</h3>
            <p>Nous vous répondrons dans les meilleurs délais.</p>
            <label>Votre nom<input name="name" type="text" placeholder="Nom et prénom" autoComplete="name" required /></label>
            <label>Votre adresse e-mail<input name="email" type="email" placeholder="vous@exemple.com" autoComplete="email" required /></label>
            <label>Votre message<textarea name="message" rows="4" placeholder="Comment pouvons-nous vous aider ?" required /></label>
            <button className="button button-dark" type="submit">Envoyer le message <ArrowIcon /></button>
            {contactSent && <p className="form-feedback" role="status">Merci pour votre message. Le formulaire de démonstration est prêt à être relié à votre messagerie.</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#accueil"><span className="brand-mark">F</span><span className="brand-name">fourseason<span className="brand-caption">HÔTEL · MAISON DE VIE</span></span></a>
        <p>Une parenthèse à votre image.</p>
        <div className="footer-links"><a href="#chambres">Les chambres</a><a href="#restaurant">La table</a><a href="#contact">Nous contacter</a><span>© {new Date().getFullYear()} Fourseason</span></div>
      </footer>

      <a className="whatsapp-float" href="https://wa.me/33000000000" target="_blank" rel="noreferrer" aria-label="Contacter Fourseason sur WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.5-4.9a8.4 8.4 0 1 1 16-3.9Z" /><path d="M8.5 8.3c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.4-.1.6.4.7 1 1.4 1.8 1.8.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.1.6-1.8.4-.7-.1-1.6-.5-2.7-1.2-1.4-.9-2.4-2.4-2.6-2.7-.2-.3-.8-1.1-.8-2.1s.5-1.4.7-1.6Z" /></svg>
      </a>
      <a className="mobile-book" href="#reservation">Réserver votre séjour <ArrowIcon /></a>
    </>
  )
}

export default App
