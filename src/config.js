// ═══════════════════════════════════════════════════════════════
//  CONFIG.JS — Proyecto Urbano
// ═══════════════════════════════════════════════════════════════

const config = {

  brand: {
    name:          "Proyecto Urbano",
    slogan:        "Más de 20 años transformando el mercado inmobiliario.",
    logoText:      "PROYECTO URBANO",
    logoImage:     null,
    logoImageDark: null,
    tagline:       "Inmobiliaria",
    foundedYear:   "2001",
  },

  colors: {
    primary:     "#1A1A1A",
    accent:      "#E8711A",
    accentDark:  "#C55C0E",
    background:  "#FFFFFF",
    surface:     "#FFFFFF",
    surfaceAlt:  "#F8F8F8",
    text:        "#1A1A1A",
    textMuted:   "#6B6B6B",
    textLight:   "#FFFFFF",
    border:      "#E8E8E8",
    borderDark:  "#D0D0D0",
    overlay:     "rgba(15,15,15,0.55)",
    heroOverlay: "rgba(15,15,15,0.48)",
  },

  fonts: {
    heading:     "'Fraunces', Georgia, serif",
    body:        "'Plus Jakarta Sans', system-ui, sans-serif",
    accent:      "'Playfair Display', Georgia, serif",
    data:        "'DM Mono', monospace",
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:wght@300;400&display=swap",
  },

  hero: {
    headline:    "Transformando la\nexperiencia inmobiliaria.",
    subheadline: "Más de 20 años conectando personas con propiedades únicas. Asesoramiento profesional, resultados reales.",
    image:       "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=85",
    imageAlt:    "Proyecto Urbano",
    stats: [
      { value: 20,   suffix: "+", label: "Años de experiencia",   icon: "clock" },
      { value: 1200, suffix: "+", label: "Propiedades vendidas",  icon: "home"  },
      { value: 98,   suffix: "%", label: "Clientes satisfechos",  icon: "star"  },
      { value: 3000, suffix: "+", label: "Familias asesoradas",   icon: "users" },
    ],
  },

  nav: {
    links: [
      { label: "Propiedades", href: "/propiedades" },
      { label: "Tasación",    href: "/tasacion"    },
      { label: "Proceso",     href: "/proceso"     },
      { label: "Nosotros",    href: "/nosotros"    },
      { label: "Contacto",    href: "/contacto"    },
    ],
    ctaLabel: "Consultar ahora",
  },

  properties: {
    featuredTitle:    "Propiedades destacadas",
    featuredSubtitle: "Seleccionadas por nuestro equipo.",
    listTitle:        "Todas las propiedades",
    listSubtitle:     "Explorá nuestro portfolio completo.",
    showMap:          false,
    defaultView:      "grid",
    cardsPerRow:      3,
  },

  tasacion: {
    title:    "Tasamos tu propiedad",
    subtitle: "Sin costo, sin compromiso.",
    headline: "Conocé el valor real\nde tu propiedad hoy.",
    body:     "Más de 20 años de experiencia en el mercado nos permiten ofrecerte una tasación precisa, respaldada por datos reales y conocimiento profundo de cada zona.",
    image:    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900&q=80",
    benefits: [
      { icon: "clock",  text: "Respuesta en 24 horas"      },
      { icon: "shield", text: "Tasadores matriculados"      },
      { icon: "chart",  text: "Datos de mercado actuales"   },
      { icon: "check",  text: "Sin costo ni compromiso"     },
    ],
    formTitle: "Solicitá tu tasación gratuita",
  },

  proceso: {
    title:    "Proceso de venta",
    subtitle: "Así trabajamos con vos.",
    headline: "Tu venta, paso a paso,\nsin sorpresas.",
    body:     "Acompañamos cada etapa con transparencia y dedicación. Desde la tasación hasta la escritura, siempre a tu lado.",
    steps: [
      { number: "01", title: "Tasación gratuita",           body: "Analizamos tu propiedad con datos reales para determinar el precio óptimo de venta.",             icon: "search"    },
      { number: "02", title: "Publicación premium",         body: "Fotografía profesional y publicación en todos los portales inmobiliarios del país.",               icon: "camera"    },
      { number: "03", title: "Calificación de interesados", body: "Filtramos cada consulta para que solo recibas visitas de compradores realmente serios.",           icon: "users"     },
      { number: "04", title: "Negociación estratégica",     body: "Negociamos en tu nombre con experiencia y criterio para obtener las mejores condiciones.",         icon: "handshake" },
      { number: "05", title: "Documentación y cierre",      body: "Gestionamos toda la documentación legal y te acompañamos hasta la firma de escritura.",           icon: "document"  },
      { number: "06", title: "Post-venta",                  body: "Seguimos disponibles después del cierre para cualquier consulta o gestión adicional.",            icon: "star"      },
    ],
  },

  about: {
    title:    "Sobre nosotros",
    subtitle: "Quiénes somos.",
    headline: "Más de 20 años\nconstruyendo confianza\nen el mercado.",
    body:     "Proyecto Urbano nació en 2001 con una misión clara: hacer del proceso inmobiliario algo transparente, humano y sin sorpresas. Hoy somos uno de los referentes del mercado, con más de 1.200 operaciones concretadas y miles de familias que confiaron en nosotros.",
    image:    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=80",
    values: [
      { title: "Trayectoria",    body: "Más de dos décadas en el mercado nos dan una perspectiva única y un conocimiento profundo de cada zona."  },
      { title: "Transparencia", body: "Precios reales, información honesta y comunicación clara en cada paso del proceso."                        },
      { title: "Compromiso",    body: "Cada cliente recibe dedicación total de principio a fin, sin importar el tamaño de la operación."          },
    ],
    team: [
      {
        name:     "Equipo Proyecto Urbano",
        role:     "Asesores Inmobiliarios",
        image:    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
        linkedin: null,
      },
    ],
  },

  contact: {
    phone:           null,
    whatsapp:        "5493415826104",
    email:           "comercialproyectourbano@gmail.com",
    address:         "Pres. Roca 1747, Rosario, Santa Fe",
    hours:           "Lun–Vie 9:00–18:00 / Sáb 10:00–14:00",
    instagram:       "proyectourbanoinmobiliaria",
    instagramHandle: null,
    facebook:        null,
    maps:            null,
    whatsappMessage: "Hola! Me contacto desde su sitio web. Quisiera obtener más información sobre sus propiedades.",
  },

  stats: [
    { value: 20,   suffix: "+", label: "Años de experiencia",   icon: "clock" },
    { value: 1200, suffix: "+", label: "Propiedades vendidas",  icon: "home"  },
    { value: 98,   suffix: "%", label: "Clientes satisfechos",  icon: "star"  },
    { value: 3000, suffix: "+", label: "Familias asesoradas",   icon: "users" },
  ],

  testimonials: [
    {
      name:   "Marcela Rodríguez",
      role:   "Compró su primera casa",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&q=80",
      rating: 5,
      text:   "Después de años buscando, Proyecto Urbano nos ayudó a encontrar exactamente lo que necesitábamos. El proceso fue claro y sin sorpresas de principio a fin.",
    },
    {
      name:   "Gustavo Ferreyra",
      role:   "Vendió en tiempo récord",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
      rating: 5,
      text:   "Tenía mi propiedad publicada con otra inmobiliaria hace 8 meses sin resultados. Con Proyecto Urbano la vendí en 3 semanas al precio que pedía.",
    },
    {
      name:   "Familia Gómez",
      role:   "Invirtieron en departamento",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
      rating: 5,
      text:   "Buscábamos una inversión segura y nos asesoraron con mucha profesionalidad. Hoy tenemos el departamento alquilado y con muy buena rentabilidad.",
    },
  ],

  footer: {
    tagline:   "Más de 20 años transformando el mercado inmobiliario.",
    copyright: `© ${new Date().getFullYear()} Proyecto Urbano. Todos los derechos reservados.`,
  },

  tokko: {
    enabled:    false,
    apiKey:     "",
    apiBaseUrl: "/api",
  },

};

export default config;