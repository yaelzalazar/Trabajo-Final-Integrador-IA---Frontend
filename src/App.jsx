import { useEffect, useState } from 'react'
import './App.css'

const featureCards = [
  {
    number: '01',
    title: 'Carreras con enfoque actual',
    description:
      'Programas alineados con el mundo digital, la gestion, la innovacion y la empleabilidad real.',
  },
  {
    number: '02',
    title: 'Ingreso claro y sin friccion',
    description:
      'La home orienta, explica y acompana antes de pedir credenciales. Primero informamos, despues guiamos.',
  },
  {
    number: '03',
    title: 'Diseno amigable',
    description:
      'Lectura simple, navegacion intuitiva y llamados a la accion visibles para que nadie se pierda.',
  },
]

const showcaseCards = [
  {
    title: 'Campus conectado',
    description: 'Aulas dinamicas, recursos online, biblioteca digital y soporte permanente.',
    accent: true,
  },
  {
    title: 'Trayecto guiado',
    description: 'Desde admision hasta materias, pagos y documentos, todo en un recorrido simple.',
  },
  {
    title: 'Asistencia inteligente',
    description: 'Un asistente IA preparado para responder consultas academicas y administrativas.',
  },
]

function BrandMark() {
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label="Escudo Universidad Bullwaare">
      <defs>
        <linearGradient id="brandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe8a3" />
          <stop offset="100%" stopColor="#f28b50" />
        </linearGradient>
      </defs>
      <path
        d="M60 10L103 29V55C103 80 85 103 60 110C35 103 17 80 17 55V29L60 10Z"
        fill="#102542"
      />
      <path
        d="M60 22L92 36V56C92 74 79 90 60 96C41 90 28 74 28 56V36L60 22Z"
        fill="url(#brandGradient)"
      />
      <path d="M42 48H78V55C78 67 70 74 60 77C50 74 42 67 42 55V48Z" fill="#102542" />
      <path d="M35 44L60 33L85 44L60 55L35 44Z" fill="#fefbf3" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [chatEnabled, setChatEnabled] = useState(false)
  const [activeNav, setActiveNav] = useState('')

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 }
    )

    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const selectNav = (sectionId) => {
    setActiveNav(sectionId)
    closeMenu()

    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const openChat = () => {
    setChatEnabled(true)
    selectNav('chat-ia')
  }

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Inicio Universidad Bullwaare" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <BrandMark />
          </span>
          <span className="brand-text">
            <strong>Universidad Bullwaare</strong>
            <small>Formacion para el mundo que viene</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((current) => !current)}
        >
          Menu
        </button>

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} id="main-nav">
          <a
            href="#propuesta"
            className={activeNav === 'propuesta' ? 'is-active' : ''}
            onClick={(event) => {
              event.preventDefault()
              selectNav('propuesta')
            }}
          >
            Propuesta
          </a>
          <a
            href="#campus"
            className={activeNav === 'campus' ? 'is-active' : ''}
            onClick={(event) => {
              event.preventDefault()
              selectNav('campus')
            }}
          >
            Campus
          </a>
          <a
            href="#experiencia"
            className={activeNav === 'experiencia' ? 'is-active' : ''}
            onClick={(event) => {
              event.preventDefault()
              selectNav('experiencia')
            }}
          >
            Experiencia
          </a>
          <a
            href="#portal"
            className={activeNav === 'portal' ? 'is-active' : ''}
            onClick={(event) => {
              event.preventDefault()
              selectNav('portal')
            }}
          >
            Portal
          </a>
          <button className={`nav-cta ${activeNav === 'chat-ia' ? 'is-active' : ''}`} type="button" onClick={openChat}>
            Quiero estudiar
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy reveal" data-reveal>
            <p className="eyebrow">Innovacion academica con mirada humana</p>
            <h1>La universidad donde tu futuro empieza con una experiencia simple, cercana y potente.</h1>
            <p className="hero-text">
              En Bullwaare combinamos formacion universitaria, tecnologia y acompanamiento real para que estudiar se
              sienta claro desde el primer dia.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#admisiones">
                Explorar carreras
              </a>
              <a className="button button-primary" href="#portal">
                Ingresar al portal
              </a>
            </div>

            <ul className="hero-metrics" aria-label="Datos destacados de la universidad">
              <li>
                <strong>+40</strong>
                <span>programas y trayectos</span>
              </li>
              <li>
                <strong>92%</strong>
                <span>alumnos con seguimiento personalizado</span>
              </li>
              <li>
                <strong>24/7</strong>
                <span>campus y asistencia digital</span>
              </li>
            </ul>
          </div>

          <div className="hero-visual reveal" data-reveal>
            <div className="floating-card glass">
              <span className="card-kicker">Asistente academico IA</span>
              <h2>Tu universidad, mas facil de entender.</h2>
              <div className="chat-demo">
                <div className="chat-row user">Que materias me faltan?</div>
                <div className="chat-row bot">Te muestro pendientes, correlativas y fechas clave en segundos.</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-grid" id="propuesta">
          <div className="section-heading reveal" data-reveal>
            <p className="eyebrow">Propuesta Bullwaare</p>
            <h2>Una portada pensada para quienes todavia estan decidiendo.</h2>
          </div>

          <div className="feature-grid">
            {featureCards.map((card) => (
              <article className="feature-card reveal" data-reveal key={card.number}>
                <span>{card.number}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`chat-section ${chatEnabled ? 'is-active' : ''}`} id="chat-ia">
          <div className="section-heading reveal" data-reveal>
            <p className="eyebrow">Chat IA Bullwaare</p>
            <h2>Un primer espacio para que futuros alumnos consulten y se orienten.</h2>
          </div>

          <div className="chat-shell reveal" data-reveal>
            <div className="chat-shell-header">
              <div>
                <strong>Asistente de admisiones</strong>
                <span>{chatEnabled ? 'Chat habilitado' : 'Activalo desde "Quiero estudiar"'}</span>
              </div>
              <span className={`chat-status ${chatEnabled ? 'is-on' : ''}`}>{chatEnabled ? 'En linea' : 'En espera'}</span>
            </div>

            <div className="chat-shell-body">
              <div className="chat-message ai">
                Hola, soy el asistente de Bullwaare. Puedo ayudarte a conocer carreras, modalidad, becas y proceso de admision.
              </div>
              {chatEnabled ? (
                <div className="chat-message user">Quiero estudiar en Bullwaare. Que opciones tengo?</div>
              ) : (
                <div className="chat-placeholder">Presiona "Quiero estudiar" para habilitar esta experiencia.</div>
              )}
            </div>

            <div className="chat-shell-actions">
              <button className="suggestion-chip" type="button">
                Ver carreras
              </button>
              <button className="suggestion-chip" type="button">
                Consultar becas
              </button>
              <button className="suggestion-chip" type="button">
                Como inscribirme
              </button>
            </div>

            <div className="chat-input-row">
              <input
                type="text"
                placeholder={chatEnabled ? 'Escribi tu consulta...' : 'Primero activa el chat desde "Quiero estudiar"'}
                disabled={!chatEnabled}
              />
              <button className="button button-primary" type="button" disabled={!chatEnabled}>
                Enviar
              </button>
            </div>
          </div>
        </section>

        <section className="campus-showcase" id="campus">
          <div className="showcase-copy reveal" data-reveal>
            <p className="eyebrow">Vida universitaria</p>
            <h2>Una experiencia que mezcla campus, comunidad y herramientas digitales.</h2>
            <p>
              La pagina principal no solo vende una carrera: transmite confianza. Por eso Bullwaare muestra desde el
              inicio como se estudia, como se acompana y como se accede al ecosistema del alumno.
            </p>
          </div>

          <div className="showcase-panels">
            {showcaseCards.map((card) => (
              <article
                className={`showcase-card reveal ${card.accent ? 'accent-card' : ''}`}
                data-reveal
                key={card.title}
              >
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-strip" id="experiencia">
          <div className="strip-card reveal" data-reveal>
            <h2>Una experiencia universitaria pensada para acompanarte en cada etapa.</h2>
            <ul>
              <li>Orientacion clara para futuros alumnos desde el primer contacto con la universidad.</li>
              <li>Acceso simple al portal academico para gestionar materias, pagos y documentos.</li>
              <li>Acompanamiento digital con herramientas pensadas para una experiencia mas cercana y agil.</li>
              <li>Propuesta educativa conectada con innovacion, comunidad y crecimiento profesional.</li>
            </ul>
          </div>
        </section>

        <section className="portal-section" id="portal">
          <div className="portal-copy reveal" data-reveal>
            <p className="eyebrow">Portal del alumno</p>
            <h2>Cuando el estudiante ya tiene cuenta, entra desde aca.</h2>
            <p>
              La home publica convive con el acceso al sistema. Asi la web sirve tanto para atraer nuevos alumnos como
              para acompanar a quienes ya cursan en Bullwaare.
            </p>
          </div>

          <div className="portal-card reveal" data-reveal>
            <div className="portal-card-header">
              <strong>Acceso rapido</strong>
              <span>Portal Inteligente Universitario</span>
            </div>
            <div className="portal-actions">
              <a className="button button-primary" href="#portal">
                Ingresar al campus
              </a>
            </div>
          </div>
        </section>

        <section className="cta-banner reveal" data-reveal id="admisiones">
          <div>
            <p className="eyebrow">Admisiones Bullwaare</p>
            <h2>Elegi una universidad que se sienta actual desde su primera pantalla.</h2>
          </div>
          <button className="button button-primary" type="button" onClick={openChat}>
            Quiero conocer mas
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
