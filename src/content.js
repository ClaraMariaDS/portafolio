// All site copy lives here, in English (en) and Spanish (es).
// Cases marked pending: true still need more input from Clara.

const shared = {
  name: 'Clara Di Sorbo',
  github: 'https://github.com/ClaraMariaDS',
  linkedin: 'https://www.linkedin.com/in/clara-di-sorbo-a824b71b3/',
  email: 'disorbo.dev@gmail.com',
}

const chocaMedia = (cap1, cap2) => [
  { src: 'media/choca-demo.mp4', poster: 'media/choca-demo.jpg', caption: cap1 },
  { src: 'media/choca-recorrido.mp4', poster: 'media/choca-recorrido.jpg', caption: cap2 },
]

const sites = (t) => [
  { name: 'IFEX Trading', type: t[0], href: 'https://ifextrading.com.ar', img: 'media/site-ifex.webp' },
  { name: 'Sin Vueltas', type: t[1], href: 'https://sinvueltas.com.ar', img: 'media/site-sinvueltas.webp' },
  { name: 'AN Inmuebles', type: t[2], href: 'https://an-inmuebles.com', img: 'media/site-an.webp' },
]

export const content = {
  en: {
    ...shared,
    ui: { work: 'Work', about: 'About', contact: 'Contact', selected: 'Selected work', showing: 'Showing', draft: 'draft',
      empty: 'Cases for this area are coming soon. In the meantime, see the code on', earlier: 'Earlier WordPress sites',
      contactTitle: 'Let’s work together', contactText: 'Open to part-time or full-time remote work with agencies and small teams.', visit: 'Visit site' },
    role: 'WordPress & e-commerce implementer',
    headline: 'I build websites and online stores that work for the business behind them.',
    intro: 'For agencies and small businesses, with WordPress and Elementor, WooCommerce and Shopify. I studied Social Communication, so I work on the build with the brand and the buyer in mind.',
    location: 'Argentina · remote',
    branches: [
      { id: 'sites', title: 'Websites', text: 'WordPress and Elementor sites since 2021, from landing pages to full company sites. Setup, hosting, domain and analytics included.', tags: ['WordPress', 'Elementor', 'Landing pages'] },
      { id: 'stores', title: 'Online stores', text: 'Stores that are set up to sell and easy for the owner to run: catalog, variants, payments, shipping and handover.', tags: ['WooCommerce', 'Shopify', 'Tienda Nube'] },
      { id: 'strategy', title: 'Strategy', text: 'Before building, I work out what the business needs the site to do: concept, user flow and how the brand talks to its buyers.', tags: ['User flow', 'Brand voice', 'Communication'] },
      { id: 'apps', title: 'AI-assisted tools', text: 'Custom plugins and small web apps built with Claude. I define the logic, review the code, test it and ship it.', tags: ['JavaScript', 'PHP', 'React'] },
    ],
    cases: [
      {
        id: 'choca', branch: ['stores', 'strategy', 'apps'], title: 'Choca',
        subtitle: 'From my own brand to a single-product store that helps people choose',
        meta: [['Role', 'Founder (brand) · Technical implementation (store)'], ['Team', 'UX and design by Florencia Di Sorbo'], ['Stack', 'WordPress, WooCommerce, Elementor, custom plugin (PHP + JS), Mercado Pago, Andreani'], ['Year', '2023 – 2026']],
        sections: [
          { heading: 'The brand', body: [
            'Choca started as my own dog accessories brand. The first idea was too broad, so I narrowed it down step by step using real sales: from resale to products I designed and manufactured, from about 30 custom prints to the best sellers, and finally to the product that sold the most, a leash with a neoprene grip.',
            'I designed the prototypes, set up manufacturing with a workshop through an order tracking system, and moved the store from Tienda Nube to WooCommerce so I could run it myself.' ] },
          { heading: 'The problem', body: [
            'One product, 14 combinations of length, width and color, and a small stock. A grid of options makes people hesitate, and with a product at this price, hesitation means a lost sale.' ] },
          { heading: 'What we decided', body: [
            'Instead of asking for measurements, the store asks two questions: where do you walk, and how big is your dog? The answers are translated into the right length and width.',
            'On the technical side, I extended WooCommerce through hooks with a custom plugin instead of replacing it, so payments in installments and shipping keep working out of the box.' ] },
          { heading: 'Result', body: [
            'The store launched in November 2026: direct path to checkout, sticky buy bar on mobile, WhatsApp with the selected product, and an admin panel designed so that day-to-day upkeep can later be handed off to someone without technical skills.',
            'After launch I recorded the flow on a real phone and shipped six plugin versions (1.6.0 to 1.7.3) fixing what showed up there.' ] },
          { heading: 'How it was built', body: [
            'The plugin was built with Claude. I defined the business rules together with Florencia, directed the work, reviewed and tested every version, and handled the launch.' ] },
        ],
        media: chocaMedia('Guided selector: two questions pick the right leash.', 'Landing walkthrough on mobile. Design by Florencia Di Sorbo.'),
        links: [{ label: 'Plugin code on GitHub', href: 'https://github.com/ClaraMariaDS/choca-landing' }],
      },
      {
        id: 'confluencia', branch: ['sites', 'strategy', 'apps'], title: 'Confluencia',
        subtitle: 'The studio I run with my sister, and the site I coded for it',
        meta: [['Role', 'Co-founder · Studio concept and service flow · Front-end development'], ['Team', 'Content, brand identity and UX design by Florencia Di Sorbo'], ['Stack', 'React 19, Vite, Firebase Hosting'], ['Year', '2026 – present']],
        sections: [
          { heading: 'The studio', body: [
            'I worked on the studio concept, its differentiators and values, and on how a client moves through the service, from first contact to a site they can run on their own.' ] },
          { heading: 'The site', body: [
            'Florencia wrote the content and designed the brand and the site. I turned that design into code with React and Vite, built with Claude, and handled the deploy.' ] },
        ],
        media: [{ src: 'media/confluencia-recorrido.mp4', poster: 'media/confluencia-recorrido.jpg', caption: 'Site walkthrough on mobile. Content and design by Florencia Di Sorbo.' }],
        links: [{ label: 'Live site', href: 'https://confluencia-studio.web.app' }, { label: 'Code on GitHub', href: 'https://github.com/ClaraMariaDS/confluencia-studio' }],
      },
      {
        id: 'balnes', branch: ['stores', 'sites'], title: 'Balnes Europe',
        subtitle: 'Keeping company sites and Shopify stores up to date across several countries',
        meta: [['Role', 'Web and e-commerce, marketing team (remote, Spain)'], ['Stack', 'Shopify, Duda, Google Search Console, Shopify Email'], ['Year', '2022 – 2023']],
        sections: [
          { heading: 'What I did', body: [
            'I maintained the company sites and the Shopify stores for several countries, such as Israel and Hong Kong, working in the marketing team alongside graphic designers. I kept offers, products and seasonal campaigns up to date in Shopify and Duda.',
            'Later I also planned social media content, wrote the blog posts and ran email marketing from Shopify. That is where I learned to use Google Search Console to follow how the blog performed.' ] },
        ],
        media: [], links: [],
      },
    ],
    earlierSites: sites(['International trade · WordPress', 'Communication agency · WordPress', 'Real estate · WordPress']),
    about: [
      'I have a degree in Social Communication and have been building websites since 2021. I have worked remotely for a company in Spain and in a React team using Scrum. I also founded a community management agency and my own brand, where I handled everything from product to sales.',
      'Today I build sites and stores at Confluencia, the studio I run with my sister. I like work that is sometimes creative and sometimes technical, and I am looking for agencies and teams in Argentina and abroad that need someone to build and look after their sites.',
    ],
  },

  es: {
    ...shared,
    ui: { work: 'Trabajos', about: 'Sobre mí', contact: 'Contacto', selected: 'Trabajos destacados', showing: 'Mostrando', draft: 'borrador',
      empty: 'Pronto vas a encontrar casos de esta área. Mientras tanto, mirá el código en', earlier: 'Sitios WordPress anteriores',
      contactTitle: 'Trabajemos juntos', contactText: 'Disponible para trabajo remoto part-time o full-time con agencias y equipos chicos.', visit: 'Ver sitio' },
    role: 'Implementadora WordPress y e-commerce',
    headline: 'Armo sitios y tiendas online que funcionan para el negocio que tienen detrás.',
    intro: 'Para agencias y negocios chicos, con WordPress y Elementor, WooCommerce y Shopify. Estudié Comunicación Social, así que construyo pensando en la marca y en quien compra.',
    location: 'Argentina · remoto',
    branches: [
      { id: 'sites', title: 'Sitios web', text: 'Sitios en WordPress y Elementor desde 2021, de landings a sitios institucionales completos. Incluye configuración, hosting, dominio y analítica.', tags: ['WordPress', 'Elementor', 'Landings'] },
      { id: 'stores', title: 'Tiendas online', text: 'Tiendas preparadas para vender y fáciles de manejar para quien las administra: catálogo, variantes, pagos, envíos y capacitación.', tags: ['WooCommerce', 'Shopify', 'Tienda Nube'] },
      { id: 'strategy', title: 'Estrategia', text: 'Antes de construir, defino qué necesita el negocio que haga el sitio: concepto, recorrido del usuario y cómo le habla la marca a quien compra.', tags: ['Recorrido de usuario', 'Voz de marca', 'Comunicación'] },
      { id: 'apps', title: 'Herramientas con IA', text: 'Plugins a medida y webapps chicas hechas con Claude. Defino la lógica, reviso el código, lo pruebo y lo publico.', tags: ['JavaScript', 'PHP', 'React'] },
    ],
    cases: [
      {
        id: 'choca', branch: ['stores', 'strategy', 'apps'], title: 'Choca',
        subtitle: 'De mi propia marca a una tienda de un solo producto que ayuda a elegir',
        meta: [['Rol', 'Fundadora (marca) · Implementación técnica (tienda)'], ['Equipo', 'UX y diseño de Florencia Di Sorbo'], ['Stack', 'WordPress, WooCommerce, Elementor, plugin propio (PHP + JS), Mercado Pago, Andreani'], ['Año', '2023 – 2026']],
        sections: [
          { heading: 'La marca', body: [
            'Choca empezó como mi propia marca de accesorios para perros. La primera idea era demasiado amplia, así que la fui recortando con datos de venta reales: de la reventa a productos diseñados y fabricados por mí, de unas 30 estampas personalizadas a las más vendidas y, al final, al producto que más se vendía, una correa con funda de neopreno.',
            'Diseñé los prototipos, delegué la fabricación en una tallerista con un sistema de seguimiento de pedidos y pasé la tienda de Tienda Nube a WooCommerce para manejarla yo.' ] },
          { heading: 'El problema', body: [
            'Un solo producto, 14 combinaciones de largo, ancho y color, y poco stock. Una grilla de opciones genera duda, y con un producto de este precio la duda es una venta perdida.' ] },
          { heading: 'Qué decidimos', body: [
            'En lugar de pedir medidas, la tienda hace dos preguntas: ¿dónde paseás? y ¿qué tamaño tiene tu perro? Las respuestas se traducen en el largo y el ancho correctos.',
            'En lo técnico, extendí WooCommerce con hooks y un plugin propio, sin reemplazarlo, para que los pagos en cuotas y los envíos sigan funcionando sin nada especial.' ] },
          { heading: 'Resultado', body: [
            'La tienda se publicó en noviembre de 2026: compra directa al checkout, barra de compra fija en mobile, WhatsApp con el producto elegido y un panel pensado para que, más adelante, pueda delegar el mantenimiento en alguien sin conocimientos técnicos.',
            'Después del lanzamiento grabé el recorrido en un celular real y publiqué seis versiones del plugin (1.6.0 a 1.7.3) corrigiendo lo que apareció ahí.' ] },
          { heading: 'Cómo se hizo', body: [
            'El plugin se hizo con Claude. Definí las reglas de negocio junto con Florencia, dirigí el trabajo, revisé y probé cada versión, y me encargué del lanzamiento.' ] },
        ],
        media: chocaMedia('Asistente de elección: dos preguntas eligen la correa.', 'Recorrido de la landing en mobile. Diseño de Florencia Di Sorbo.'),
        links: [{ label: 'Código del plugin en GitHub', href: 'https://github.com/ClaraMariaDS/choca-landing' }],
      },
      {
        id: 'confluencia', branch: ['sites', 'strategy', 'apps'], title: 'Confluencia',
        subtitle: 'El estudio que llevo con mi hermana, y el sitio que programé para él',
        meta: [['Rol', 'Cofundadora · Concepto del estudio y flujo de servicio · Desarrollo front-end'], ['Equipo', 'Contenido, identidad de marca y diseño UX de Florencia Di Sorbo'], ['Stack', 'React 19, Vite, Firebase Hosting'], ['Año', '2026 – presente']],
        sections: [
          { heading: 'El estudio', body: [
            'Trabajé en el concepto del estudio, sus diferenciales y valores, y en el recorrido de cada clienta por el servicio, desde el primer contacto hasta tener un sitio que puede manejar sola.' ] },
          { heading: 'El sitio', body: [
            'Florencia escribió el contenido y diseñó la marca y el sitio. Yo pasé ese diseño a código con React y Vite, hecho con Claude, y me encargué del deploy.' ] },
        ],
        media: [{ src: 'media/confluencia-recorrido.mp4', poster: 'media/confluencia-recorrido.jpg', caption: 'Recorrido del sitio en mobile. Contenido y diseño de Florencia Di Sorbo.' }],
        links: [{ label: 'Ver el sitio', href: 'https://confluencia-studio.web.app' }, { label: 'Código en GitHub', href: 'https://github.com/ClaraMariaDS/confluencia-studio' }],
      },
      {
        id: 'balnes', branch: ['stores', 'sites'], title: 'Balnes Europe',
        subtitle: 'Sitios institucionales y tiendas Shopify al día en varios países',
        meta: [['Rol', 'Web y e-commerce, equipo de marketing (remoto, España)'], ['Stack', 'Shopify, Duda, Google Search Console, Shopify Email'], ['Año', '2022 – 2023']],
        sections: [
          { heading: 'Qué hice', body: [
            'Mantenía los sitios institucionales y las tiendas Shopify de varios países, como Israel y Hong Kong, dentro del equipo de marketing y junto a diseñadoras gráficas. Actualizaba ofertas, productos y fechas especiales en Shopify y Duda.',
            'Más adelante también pensé el contenido para redes, escribí las notas del blog e hicimos email marketing desde Shopify. Ahí aprendí a usar Google Search Console para seguir el rendimiento del blog.' ] },
        ],
        media: [], links: [],
      },
    ],
    earlierSites: sites(['Comercio internacional · WordPress', 'Agencia de comunicación · WordPress', 'Inmobiliaria · WordPress']),
    about: [
      'Soy Licenciada en Comunicación Social y armo sitios web desde 2021. Trabajé en remoto para una empresa de España y en un equipo de React con Scrum. También fundé una agencia de community management y mi propia marca, donde me ocupé de todo, del producto a la venta.',
      'Hoy armo sitios y tiendas en Confluencia, el estudio que llevo con mi hermana. Me gusta el trabajo que a veces es creativo y a veces técnico, y busco agencias y equipos nacionales y del exterior que necesiten a alguien que construya y cuide sus sitios.',
    ],
  },
}
