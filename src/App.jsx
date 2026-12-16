import { useEffect, useState } from 'react'
import { BrowserRouter, Link, useLocation } from 'react-router-dom'
import ColombiaOriginMap from './ColombiaOriginMap.jsx'
import WorldOriginMap from './WorldOriginMap.jsx'
import OriginZoneSummary from './OriginZoneSummary.jsx'

const content = {
  en: {
    announcement: 'SPECIALTY COFFEE  ·  LATIN AMERICA  ·  ASIA',
    announcementRight: 'ORIGINS TO ASIA',
    nav: { home: 'Home', origins: 'Origins', producers: 'Producers', kits: 'Christmas kits', markets: 'Buyers', story: 'Our model', contact: 'Let’s connect' },
    language: 'ES',
    hero: {
      eyebrow: 'COLOMBIA AT THE HEART OF SPECIALTY COFFEE',
      title: <>Colombia, the<br /><em>heart</em> of specialty coffee.</>,
      body: 'SAFEENA connects coffee growers in Colombia, Indonesia and Vietnam with specialty coffee buyers, primarily in Asia. Colombia leads our story, with its producers, places and lots in focus.',
      primary: 'Explore Colombian origins',
      secondary: 'Meet SAFEENA Asia',
      imageLabel: 'A COLOMBIAN ORIGIN',
      imageNote: 'From Latin America · led by Colombia',
      captionRegion: 'COLOMBIA → ASIA',
      sideLabel: 'SPECIALTY COFFEE · COLOMBIAN ORIGINS',
      imageAlt: 'A green mountain landscape at a coffee-growing origin in Colombia',
    },
    intro: {
      index: '01 / THE IDEA',
      title: 'Excellent coffee, from Colombian growers to buyers in Asia.',
      body: 'We work exclusively with specialty coffee. SAFEENA connects coffee growers in Colombia, Indonesia and Vietnam with buyers based primarily across Asia. We begin in Colombia, building clear relationships around each producer, place and lot.',
      link: 'Meet Colombian producers',
      note: 'COLOMBIA · INDONESIA · VIETNAM → ASIA',
    },
    christmasKits: {
      eyebrow: 'SAFEENA · SEASONAL GIFT',
      title: <>This Christmas,<br />gift moments<br /><em>with origin.</em></>,
      body: 'A holiday collection that brings Colombian specialty coffee and the stories of Antioquia’s origins to the people you care about.',
      highlights: ['Two Antioquia origins', 'Colombian specialty coffee', 'Drip Coffee, wherever you are'],
      cta: 'Discover our kits',
      note: 'Choose a kit below and place your order by WhatsApp in English or Spanish.',
      discover: 'Discover our Christmas kits',
      imageAlt: 'SAFEENA Christmas coffee campaign with Don Carlos, Villa Martín, Drip Coffee sachets and a red-ribbon gift.',
      catalogEyebrow: 'THE CHRISTMAS COLLECTION',
      catalogTitle: 'Choose the moment to share.',
      catalogBody: 'Five gift options featuring Colombian specialty coffee, with suggested prices in Colombian pesos.',
      serviceArea: 'Orders are handled from Bogotá, Colombia. We currently ship within Colombia only.',
      priceLabel: 'SUGGESTED RETAIL PRICE',
      kitLanguagePrompt: 'ORDER VIA WHATSAPP IN',
      kitLanguageSpanish: 'Español',
      kitLanguageEnglish: 'English',
      orderInSpanish: 'Order this kit on WhatsApp in Spanish',
      orderInEnglish: 'Order this kit on WhatsApp in English',
      kits: [
        { id: 'experiencia', image: '/images/kit-experiencia-villa-martin.png', name: 'Kit Experience', nameEs: 'Kit Experiencia', nameEn: 'Kit Experience', origin: 'VILLA MARTÍN · ANTIOQUIA', contents: 'Villa Martín coffee (250 g) · French press (350 ml) · 2 Villa Martín Drip Coffees · gift box and decoration', profile: 'Castillo · gentle washed process · chocolate, panela, orange and mandarin.', price: '$89.900 COP', alt: 'Villa Martín Kit Experiencia with specialty coffee, a French press and two Drip Coffee sachets.' },
        { id: 'origen', image: '/images/kit-origen-villa-martin.png', name: 'Kit Origen', nameEs: 'Kit Origen', nameEn: 'Kit Origen', origin: 'VILLA MARTÍN · ANTIOQUIA', contents: 'Villa Martín coffee (250 g) · 4 Villa Martín Drip Coffees · gift box and decoration', profile: 'Castillo · gentle washed process · chocolate, panela, orange and mandarin.', price: '$52.900 COP', alt: 'Villa Martín Kit Origen with a 250 g specialty coffee bag and four Drip Coffee sachets.' },
        { id: 'navidad-aromas', image: '/images/kits-navidenos-safeena.png', name: 'Christmas with Antioquia aromas', nameEs: 'Navidad con aromas de Antioquia', nameEn: 'Christmas with Antioquia aromas', origin: 'TWO ANTIOQUIA ORIGINS', contents: 'Don Carlos coffee (250 g) · Villa Martín coffee (250 g) · 2 Villa Martín Drip Coffees · gift box and decoration', profile: 'Two specialty coffees from Antioquia, brought together in one gift.', price: '$76.900 COP', alt: 'Christmas kit featuring Don Carlos and Villa Martín coffee from two Antioquia origins, with Drip Coffee sachets and a gift box.' },
        { id: 'don-carlos-500g', image: '/images/kit-don-carlos-500g.png', name: 'Don Carlos · 500 g', nameEs: 'Kit Don Carlos · 500 g', nameEn: 'Don Carlos · 500 g', origin: 'KAFESEDNA · ANDES, ANTIOQUIA', contents: 'Don Carlos coffee (500 g) · 4 Villa Martín Drip Coffees · gift box and decoration', profile: 'Cinnamon, caramel, chocolate, mandarin, blackberry and panela.', price: '$79.900 COP', alt: 'Don Carlos Christmas coffee kit with a 500 g bag and four Drip Coffee sachets.' },
        { id: 'pequenos-placeres', image: '/images/kit-pequenos-placeres.png', name: 'Pequeños Placeres', nameEs: 'Pequeños Placeres', nameEn: 'Pequeños Placeres', origin: 'VILLA MARTÍN · ANTIOQUIA', contents: '4 Villa Martín Drip Coffees (4 × 10 g) · gift box and decoration', profile: 'Castillo · washed process · cinnamon, caramel, chocolate, blackberry and panela.', price: '$19.900 COP', alt: 'SAFEENA Pequeños Placeres kit with four Villa Martín Drip Coffee sachets, gift box and decoration.' },
      ],
    },
    network: {
      eyebrow: '02 / OUR NETWORK',
      title: <>Colombian origins.<br />Buyers across Asia.</>,
      body: 'Specialty coffee connects producers in Colombia, Indonesia and Vietnam with buyers primarily in Asia.',
      regions: [
        { id: 'asia', number: '01', title: 'Asia', label: 'BUYER REGION', placeLabel: 'BUYERS PRIMARILY IN', place: 'Asia', description: 'SAFEENA connects specialty coffee origins with buyers across its primary market region.' },
        { id: 'latam', number: '02', title: 'Latin America', label: 'PRODUCER REGION', placeLabel: 'LEAD COUNTRY', place: 'Colombia', description: 'Colombia leads today. This origin network is ready to grow with more countries across Latin America.' },
      ],
      buyersEyebrow: '04 / BUYER COUNTRIES',
      buyersTitle: 'Asia, country by country.',
      buyersBody: 'Asia is SAFEENA’s primary buyer region. Hong Kong is an initial market; more destinations can join as the network grows.',
      buyerCountries: [
        { number: '01', name: 'Hong Kong', region: 'ASIA', detail: 'Initial buyer market · specialty coffee' },
      ],
      countriesEyebrow: '03 / PRODUCER COUNTRIES',
      countriesTitle: 'Exceptional coffee, rooted in origin.',
      countriesBody: 'Producers in Colombia, Indonesia and Vietnam. Colombia takes the lead, while the network can expand across Latin America and Asia.',
      producerNetworkNote: 'The Latin American origin directory is designed to welcome more producer countries as the network grows.',
      producerCountries: [
        { id: 'colombia', number: '01', name: 'Colombia', label: 'LATIN AMERICA · LEAD ORIGIN', detail: 'Antioquia · Tolima · Explore by zone', action: 'Explore Colombia', imageAlt: 'A green mountain landscape at a coffee-growing origin in Colombia' },
        { id: 'indonesia', number: '02', name: 'Indonesia', label: 'ASIA · PRODUCER COUNTRY', detail: 'Producer profiles are in development.', action: 'Meet our network' },
        { id: 'vietnam', number: '03', name: 'Vietnam', label: 'ASIA · PRODUCER COUNTRY', detail: 'Producer profiles are in development.', action: 'Meet our network' },
      ],
      zonesEyebrow: 'COLOMBIA · BY ZONE',
      zonesTitle: 'Every zone has a story.',
      zonesBody: 'Explore Colombian coffee origins zone by zone, with each profile bringing together local producers, practices and lots.',
      zonesNote: 'The zone directory is taking shape. Names and profiles will appear here as origin details are confirmed.',
      originsEyebrow: 'COLOMBIA · OUR ORIGINS',
      originsTitle: 'Three partners. Two places. One shared story.',
      originsBody: 'Meet the Colombian producers already part of SAFEENA, rooted in the mountain landscapes of Antioquia and Tolima.',
      mapLabel: 'A MAP OF OUR ORIGINS',
      mapAlt: 'Map of Colombia marking current coffee origins in Jardín, Antioquia, and Murillo, Tolima, with potential future regions in Huila, Nariño and Santander.',
      mapStatus: '02 CURRENT ORIGINS',
      mapCaribbean: 'CARIBBEAN SEA',
      mapPacific: 'PACIFIC OCEAN',
      mapAndes: 'ANDES RANGE',
      mapLegendCurrent: 'Current partner locations',
      mapLegendFuture: 'Future regions to explore',
      mapExpansionLabel: 'NEXT COLOMBIAN ORIGINS TO EXPLORE',
      mapExpansionRegions: ['Huila', 'Nariño', 'Santander'],
      mapCredit: 'GEOGRAPHIC OUTLINE · NATURAL EARTH',
      mapPinAction: 'Select origin zone',
      zonePanelEyebrow: 'SELECTED COFFEE ZONE',
      zonePanelProducers: 'PRODUCERS IN THIS AREA',
      zonePanelFootnote: 'Open a producer profile to explore their origin and coffee details.',
      providerLabel: 'ORIGIN PARTNERS',
      locations: [
        { id: 'jardin', number: '01', place: 'Jardín', department: 'Antioquia', count: '2 PRODUCERS', summary: 'Two coffee producers in Jardín, Antioquia, at the heart of SAFEENA’s Colombian origin network.', suppliers: [{ name: 'Kafesedna', profile: 'kafesedna' }, { name: 'Villa Martín', profile: 'villa-martin' }], mapName: 'JARDÍN' },
        { id: 'murillo', number: '02', place: 'Murillo', department: 'Tolima', count: '1 PRODUCER', summary: 'A coffee origin in northern Tolima, close to Nevado del Ruiz, represented by producer Salinas.', suppliers: [{ name: 'Salinas', profile: 'salinas' }], mapName: 'MURILLO' },
      ],
      profilesEyebrow: '05 / COLOMBIAN PRODUCERS',
      profilesTitle: 'Meet the people behind each origin.',
      profilesBody: 'Open a producer profile to explore their place, coffee and lot details.',
      specsHeading: 'LOT DETAILS',
      scoreLabel: 'CUPPING SCORE',
      scorePending: 'Not confirmed for this lot',
      traceLabel: 'VERIFIED LOT TRACEABILITY',
      traceLink: 'Open lot verification',
      availabilityCta: 'Check lot availability',
      openProfile: 'Explore producer profile',
      profileBack: 'Back to Colombian origins',
      profileEyebrow: 'SAFEENA · PRODUCER PROFILE',
      profileRegion: 'COLOMBIA · SPECIALTY COFFEE',
      profileStory: 'THE STORY BEHIND THE COFFEE',
      profileWhy: 'WHY CHOOSE THIS ORIGIN',
      profileGallery: 'At origin',
      profileContact: 'Ask about lot availability',
      profileCupping: 'A score will be added when the lot is confirmed.',
      profiles: [
        {
          id: 'kafesedna', number: '01', supplier: 'Kafesedna', product: 'Don Carlos', origin: 'San Bartolo · Andes, Antioquia', altitude: '1,950 m a.s.l.', variety: 'Castillo', process: 'Washed', roast: 'Medium',
          profile: 'Cinnamon, caramel, chocolate, tangerine, molasses, blackberry, orange and panela. Juicy, spicy body, a short fruity aftertaste and lingering spice.',
          storyIntro: 'A family coffee farm with more than a century of history, carried forward by a new generation and the memory of Don Carlos.',
          storyTitle: 'A story of heritage, roots and coffee.',
          story: [
            "My family’s farm in San Bartolo, Andes, Antioquia, has been in our family for more than a century. I am the third generation to care for it: it belonged first to my grandfather, then my grandmother, then my father, Don Carlos. Today, I manage the part that was passed on to me. My father was born here and loved this land deeply; his connection to the farm is at the heart of this story.",
            "For a long time, rural life was portrayed as a punishment, while progress seemed to mean leaving to study and building a future elsewhere. I studied architecture and never imagined I would work the land. The pandemic brought me back to the farm. There, I came to understand the value and effort behind coffee, as well as the history of the farm and my father’s love for the place where he was born.",
            "When he passed away four years ago, I took responsibility for the part of the farm that came to me and began working it. Since then, this project has been about reshaping coffee farming and encouraging generational renewal. We want more young people to discover the value of coffee and everything that can be created from it.",
            "We are renewing the coffee plots one section at a time. Our coffee plants are still young, and we grow more than seven varieties, with plans to introduce more. This work is also a commitment to conservation, reforestation, and protecting water, as we continue improving the farm and revealing its full potential.",
            "For years, I created travel content—and I still do. Now I am also bringing that perspective to the countryside. For me, this project is a way to return to my roots and reconnect with a story that continues to grow.",
          ],
          reasons: [
            'A family coffee farm with more than a century of history, now cared for by its third generation.',
            'A washed Castillo coffee from San Bartolo, grown at 1,950 m a.s.l.',
            'A project committed to renewing coffee plots, protecting water and encouraging generational renewal.',
          ],
          photos: [
            { src: '/images/producers/kafesedna-landscape.jpg', alt: 'Mountain landscape among coffee plots at Kafesedna' },
            { src: '/images/producers/kafesedna-harvest.jpg', alt: 'Hand-selecting ripe coffee cherries at the farm' },
            { src: '/images/producers/kafesedna-processing.jpg', alt: 'Coffee drying under cover at the farm' },
          ],
          visualAlt: 'Coffee hills at the Don Carlos origin in Antioquia', score: '83.5', scoreScale: '/ 100',
        },
        {
          id: 'villa-martin', number: '02', supplier: 'Villa Martín', product: 'Café cultivado a la sombra', origin: 'Finca La Matilde · Vereda San Bartolo · Jardín, Antioquia', altitude: '1,750 m a.s.l.', variety: 'Castillo', process: 'Washed', roast: 'Not specified',
          profile: 'Chocolate, sugar cane, orange and tangerine.',
          storyIntro: 'Vanessa and Julián chose to make a life in the countryside and carry forward a family farm with a more mindful approach to coffee.',
          storyTitle: 'A story of love, land and coffee.',
          story: [
            'In 2020, during the pandemic, Vanessa and Julián were living in Medellín. Lockdown and uncertainty took them to Julián’s parents’ farm in Jardín, Antioquia. Surrounded by mountains, coffee fields, plantain crops, trees, and birds, Vanessa found a sense of calm she had not felt in a long time. Seeing how the land sustained those who cared for it, she voiced what they had both begun to imagine: she wanted to live in the countryside.',
            'Without leaving their jobs as industrial engineers, they began making that decision a reality. For about eight months, before and after work, they built their dream home with their own hands. As they learned to adapt to rural life, Julián’s father, Don Héctor, cared for the farm with tireless dedication and a deep love for the land.',
            'Don Héctor’s sudden passing during harvest changed the family’s path. In the midst of grief and uncertainty, they chose to keep the farm and carry his legacy forward. Vanessa and Julián took over its management and cultivation, with financial support from Laura and her husband.',
            'The scale of the challenge soon became clear: neglected coffee plots, little experience, and early mistakes showed them how much they still had to learn about the soil, coffee varieties, and cultivation. They sought guidance, attended training, and learned from every setback. They came to understand that farming also meant restoring vitality and balance to the land.',
            'Since then, they have worked toward a more mindful farm: specialty coffee grown beneath the shade of trees, respect for biodiversity, and better conditions for the coffee pickers. They have improved parts of the farm’s infrastructure, hygiene, and drying process, and continue experimenting to discover the full potential of their coffee plants. Doña Luz and her sisters, with their experience and knowledge, are essential partners in the daily work.',
            'Today, Vanessa and Julián balance their professional careers with life among the coffee trees. Every cup of Villa Martín tells a story of learning, resilience, and family legacy. Choosing this coffee means becoming part of a living project: a farm that evolves with every harvest and seeks to care for the land, the people who work it, and the memory of those who cultivated it before.',
          ],
          reasons: [
            'Shade-grown Castillo coffee from Finca La Matilde, with a gentle washed process.',
            'A family farm continuing Don Héctor’s legacy through Vanessa and Julián.',
            'A thoughtful approach to biodiversity, coffee drying and better conditions for pickers.',
          ],
          photos: [], labelImage: '/images/producers/villa-martin-label.png', labelAlt: 'Villa Martín coffee label with the printed origin and lot profile',
          score: 'Not confirmed for this lot',
        },
        {
          id: 'salinas', number: '03', supplier: 'Salinas', product: 'Coffee from Murillo', origin: 'Murillo · Tolima · near Nevado del Ruiz', altitude: 'To be confirmed', variety: 'To be confirmed', process: 'To be confirmed', roast: 'To be confirmed',
          profile: 'Lot-specific sensory notes are being gathered.',
          storyIntro: 'Fernando and Aduar Salinas turned their family’s return to the mountains of Murillo into a coffee project shaped by persistence and new possibilities.',
          storyTitle: 'The family that planted again.',
          story: [
            'Before it became a coffee shop, Café Salinas was how one family began to imagine its future again.',
            'For years, the Salinas family made its living raising cattle and growing potatoes in the mountains of Murillo. Violence forced them to leave their land and start over. In the rural community of Corozal, they found another property: Finca El Limón. There, Fernando Alberto Salinas Castellanos and his brother Aduar also found the chance to plant again.',
            'Around 2011, they began turning the farm into coffee fields. By 2015, they had chosen to focus on specialty coffee. They did not yet know all the intricacies of the craft. They learned one harvest at a time, observing the mountain, caring for each coffee cherry, and discovering how to express the character of their origin in the cup.',
            'Reaching Finca El Limón means walking. Coffee sacks travel out along mountain trails on muleback. For years, the brothers have hoped for a transport cable to make that journey easier and help the farm’s harvest reach new places. That hope reflects a larger vision: opening new routes for the work of the mountain and the people who carry it forward.',
            'In 2018, they opened Café Salinas with two tables and six chairs. What began as a small shop grew with Murillo’s tourism and became a welcoming place for cyclists, travelers, and neighbors. Each cup invites visitors to stay a little longer. Fernando brings his training in barista skills, coffee tasting, and processing; Aduar brings his background in livestock production and coffee processing. Together, they share washed, honey, and natural coffees, several brewing methods, their own chai blend, and a coffee-cherry infusion.',
            'The quality of their work has opened new doors. In 2025, Fernando placed third in the Washed Varietal category of the Tolima Departmental Microlot Competition, and Café Salinas was among the Tolima brands at Cafés de Colombia Expo. These recognitions are part of a story built above all on persistence: two brothers turning their return to the countryside into a project of their own.',
            'Today, every cup carries more than the flavor of Murillo’s mountains. It carries the memory of a family that had to leave, the courage of those who planted again, and the promise of all that can still grow.',
          ],
          reasons: [
            'A family project rooted in Murillo, near Nevado del Ruiz, and shaped by a story of returning to the land.',
            'Fernando and Aduar bring complementary experience in coffee production, processing, barista skills and cupping.',
            'Fernando placed third in the Washed Varietal category of Tolima’s 2025 Departmental Microlot Competition.',
          ],
          photos: [
            { src: '/images/producers/salinas-landscape.jpg', alt: 'Mountain landscape at Salinas in Murillo, Tolima' },
            { src: '/images/producers/salinas-drying.jpg', alt: 'Coffee drying on a raised bed at Salinas' },
            { src: '/images/producers/salinas-finca.jpg', alt: 'Coffee drying structure in the mountain landscape' },
          ],
          visualAlt: 'Coffee-growing landscape in Murillo, Tolima', score: 'To be confirmed',
        },
      ],
    },
    values: {
      eyebrow: '06 / WHAT MATTERS',
      title: 'Specialty coffee, with origin at its heart.',
      body: 'SAFEENA brings excellent coffee growers and buyers together through clear origin stories and long-term relationships.',
      cards: [
        { number: 'A', title: 'Specialty coffee only', text: 'Every coffee we represent meets the specialty coffee focus at the core of SAFEENA.' },
        { number: 'B', title: 'Grower to Asian buyer', text: 'We connect growers directly with buyers, primarily across Asia.' },
        { number: 'C', title: 'Colombia in focus', text: 'We give Colombian origins the clearest stage while building the wider producer network.' },
      ],
    },
    partners: {
      eyebrow: '07 / WORK WITH US',
      title: 'Connecting Colombia’s coffee with Asia.',
      body: 'Are you a specialty coffee grower in Colombia, Indonesia or Vietnam, or a buyer based in Asia? Tell us what you are sourcing and what you are building.',
      button: 'Connect with SAFEENA Asia',
      secondaryButton: 'For Colombian producers',
      social: 'Specialty coffee · Colombia to Asia',
    },
    footer: {
      phrase: 'Colombian origins. Specialty coffee connected with Asia.',
      copyright: '© SAFEENA. Connecting specialty coffee growers and buyers.',
      back: 'Back to top ↑',
    },
    pages: {
      origins: {
        eyebrow: 'SAFEENA · ORIGIN NETWORK',
        title: 'Coffee origins, connected across regions.',
        body: 'Explore current producer countries and Colombian zones. The map can grow as new origin relationships are confirmed across the Americas, Asia and future regions.',
        mapLabel: 'GLOBAL PRODUCER NETWORK', mapStatus: '3 PRODUCER COUNTRIES',
        mapAlt: 'World map with producer countries Colombia, Indonesia and Vietnam, and a future expansion marker in Africa.',
        americas: 'AMERICAS', northAmerica: 'NORTH AMERICA', southAmerica: 'SOUTH AMERICA', asia: 'ASIA', africa: 'AFRICA', pacific: 'PACIFIC OCEAN', atlantic: 'ATLANTIC OCEAN',
        currentCountries: 'Current producer countries', futureRegions: 'Future regions to explore', futureAfrica: 'Africa · future region',
        selectCountry: 'Select a country on the map',
        panelEyebrow: 'ORIGIN NETWORK', panelTitle: 'Colombia leads our origins.',
        panelBody: 'Start with Colombia’s current coffee regions. Select Jardín or Murillo to see the producers connected to each place.',
        countryStage: 'PRODUCER COUNTRY', exploreColombia: 'Explore Colombian zones',
        backToWorld: '← All origin regions', futureTitle: 'Future origin region',
        futureBody: 'The network can expand into Africa as producer relationships are confirmed. No country or supplier is listed here yet.',
        countryPrompt: 'Choose a producer country on the map to see its origin network.',
        zoneCount: 'CURRENT COLOMBIAN ZONES',
      },
      producers: { eyebrow: 'ORIGIN PARTNERS', title: 'Meet the producers behind each coffee.', body: 'Explore each producer profile for their place, coffee details and available origin records.' },
      markets: { eyebrow: 'BUYER NETWORK', title: 'Asia is our primary buyer region.', body: 'Hong Kong is an initial market for SAFEENA. Additional destinations will appear here as buyer relationships are established.' },
      about: { eyebrow: 'THE SAFEENA MODEL', title: 'Specialty coffee, connected from origin to Asia.', body: 'SAFEENA connects coffee growers with buyers through clear origin information, traceable lots and long-term commercial relationships. We work exclusively with specialty coffee, with Colombia in the foreground and a network built to grow across regions.' },
    },
  },
  es: {
    announcement: 'CAFÉ ESPECIAL  ·  LATINOAMÉRICA  ·  ASIA',
    announcementRight: 'ORÍGENES HACIA ASIA',
    nav: { home: 'Inicio', origins: 'Orígenes', producers: 'Productores', kits: 'Kits navideños', markets: 'Compradores', story: 'Modelo Safeena', contact: 'Conversemos' },
    language: 'EN',
    hero: {
      eyebrow: 'COLOMBIA EN EL CORAZÓN DEL CAFÉ ESPECIAL',
      title: <>Colombia,<br />el <em>corazón</em> del café especial.</>,
      body: 'SAFEENA conecta caficultores de Colombia, Indonesia y Vietnam con compradores de café especial, principalmente en Asia. Colombia lidera nuestra historia: sus productores, territorios y lotes están en primer plano.',
      primary: 'Explorar orígenes colombianos',
      secondary: 'Conoce SAFEENA Asia',
      imageLabel: 'UN ORIGEN COLOMBIANO',
      imageNote: 'Desde Latinoamérica · Colombia al frente',
      captionRegion: 'COLOMBIA → ASIA',
      sideLabel: 'CAFÉ ESPECIAL · ORÍGENES COLOMBIANOS',
      imageAlt: 'Paisaje de montaña verde en un origen cafetero de Colombia',
    },
    intro: {
      index: '01 / LA IDEA',
      title: 'Café excelente, de caficultores colombianos a compradores en Asia.',
      body: 'Trabajamos exclusivamente con café especial. SAFEENA conecta caficultores de Colombia, Indonesia y Vietnam con compradores ubicados principalmente en Asia. Empezamos por Colombia y ponemos en primer plano a cada productor, territorio y lote.',
      link: 'Conoce a los productores colombianos',
      note: 'COLOMBIA · INDONESIA · VIETNAM → ASIA',
    },
    christmasKits: {
      eyebrow: 'SAFEENA · REGALO DE TEMPORADA',
      title: <>Esta Navidad,<br />regala momentos<br /><em>que tienen origen.</em></>,
      body: 'Una colección para compartir café colombiano de especialidad y las historias de origen de Antioquia con quienes más quieres.',
      highlights: ['Dos orígenes de Antioquia', 'Café colombiano de especialidad', 'Drip Coffee para preparar donde estés'],
      cta: 'Descubre nuestros kits',
      note: 'Elige un kit y haz tu pedido por WhatsApp en español o en inglés.',
      discover: 'Descubre nuestros kits navideños',
      imageAlt: 'Campaña navideña SAFEENA con los cafés Don Carlos, Villa Martín, sobres de Drip Coffee y un regalo con cinta roja.',
      catalogEyebrow: 'LA COLECCIÓN NAVIDEÑA',
      catalogTitle: 'Elige cómo compartir el origen.',
      catalogBody: 'Cinco opciones de regalo con café colombiano de especialidad y precios sugeridos en pesos colombianos.',
      serviceArea: 'Atendemos los pedidos desde Bogotá, Colombia. Por ahora, hacemos envíos únicamente dentro del país.',
      priceLabel: 'PRECIO SUGERIDO DE VENTA',
      kitLanguagePrompt: 'PEDIR POR WHATSAPP EN',
      kitLanguageSpanish: 'Español',
      kitLanguageEnglish: 'English',
      orderInSpanish: 'Pedir este kit por WhatsApp en español',
      orderInEnglish: 'Pedir este kit por WhatsApp en inglés',
      kits: [
        { id: 'experiencia', image: '/images/kit-experiencia-villa-martin.png', name: 'Kit Experiencia', nameEs: 'Kit Experiencia', nameEn: 'Kit Experience', origin: 'VILLA MARTÍN · ANTIOQUIA', contents: 'Café Villa Martín (250 g) · prensa francesa (350 ml) · 2 Drip Coffees Villa Martín · caja y decoración', profile: 'Castillo · proceso suave lavado · chocolate, panela, naranja y mandarina.', price: '$89.900 COP', alt: 'Kit Experiencia de Villa Martín con café especial, prensa francesa y dos sobres de Drip Coffee.' },
        { id: 'origen', image: '/images/kit-origen-villa-martin.png', name: 'Kit Origen', nameEs: 'Kit Origen', nameEn: 'Kit Origen', origin: 'VILLA MARTÍN · ANTIOQUIA', contents: 'Café Villa Martín (250 g) · 4 Drip Coffees Villa Martín · caja y decoración', profile: 'Castillo · proceso suave lavado · chocolate, panela, naranja y mandarina.', price: '$52.900 COP', alt: 'Kit Origen de Villa Martín con bolsa de café especial de 250 g y cuatro sobres de Drip Coffee.' },
        { id: 'navidad-aromas', image: '/images/kits-navidenos-safeena.png', name: 'Navidad con aromas de Antioquia', nameEs: 'Navidad con aromas de Antioquia', nameEn: 'Christmas with Antioquia aromas', origin: 'DOS ORÍGENES DE ANTIOQUIA', contents: 'Café Don Carlos (250 g) · café Villa Martín (250 g) · 2 Drip Coffees Villa Martín · caja y decoración', profile: 'Dos cafés especiales de Antioquia reunidos en un mismo regalo.', price: '$76.900 COP', alt: 'Kit navideño con café Don Carlos y Villa Martín de dos orígenes antioqueños, sobres de Drip Coffee y caja de regalo.' },
        { id: 'don-carlos-500g', image: '/images/kit-don-carlos-500g.png', name: 'Kit Don Carlos · 500 g', nameEs: 'Kit Don Carlos · 500 g', nameEn: 'Don Carlos · 500 g', origin: 'KAFESEDNA · ANDES, ANTIOQUIA', contents: 'Café Don Carlos (500 g) · 4 Drip Coffees Villa Martín · caja y decoración', profile: 'Canela, caramelo, chocolate, mandarina, mora y panela.', price: '$79.900 COP', alt: 'Kit navideño Don Carlos con bolsa de 500 g y cuatro sobres de Drip Coffee.' },
        { id: 'pequenos-placeres', image: '/images/kit-pequenos-placeres.png', name: 'Pequeños Placeres', nameEs: 'Pequeños Placeres', nameEn: 'Pequeños Placeres', origin: 'VILLA MARTÍN · ANTIOQUIA', contents: '4 Drip Coffees Villa Martín (4 × 10 g) · caja y decoración', profile: 'Castillo · proceso lavado · canela, caramelo, chocolate, mora y panela.', price: '$19.900 COP', alt: 'Kit Pequeños Placeres de SAFEENA con cuatro sobres de Drip Coffee Villa Martín, caja y decoración.' },
      ],
    },
    network: {
      eyebrow: '02 / NUESTRA RED',
      title: <>Orígenes colombianos.<br />Compradores en Asia.</>,
      body: 'El café especial conecta productores de Colombia, Indonesia y Vietnam con compradores ubicados principalmente en Asia.',
      regions: [
        { id: 'asia', number: '01', title: 'Asia', label: 'REGIÓN COMPRADORA', placeLabel: 'COMPRADORES PRINCIPALMENTE EN', place: 'Asia', description: 'SAFEENA conecta orígenes de café especial con compradores en su principal región de mercado.' },
        { id: 'latam', number: '02', title: 'Latinoamérica', label: 'REGIÓN PRODUCTORA', placeLabel: 'PAÍS PRINCIPAL', place: 'Colombia', description: 'Colombia lidera hoy. La red está preparada para crecer con más países productores de Latinoamérica.' },
      ],
      buyersEyebrow: '04 / PAÍSES COMPRADORES',
      buyersTitle: 'Asia, país por país.',
      buyersBody: 'Asia es la principal región compradora de SAFEENA. Hong Kong es un mercado inicial; nuevos destinos se sumarán a medida que crezca la red.',
      buyerCountries: [
        { number: '01', name: 'Hong Kong', region: 'ASIA', detail: 'Mercado comprador inicial · café especial' },
      ],
      countriesEyebrow: '03 / PAÍSES PRODUCTORES',
      countriesTitle: 'Café excepcional, arraigado en su origen.',
      countriesBody: 'Productores en Colombia, Indonesia y Vietnam. Colombia ocupa el primer plano mientras la red crece entre Latinoamérica y Asia.',
      producerNetworkNote: 'El directorio de Latinoamérica está preparado para sumar países productores a medida que crece la red.',
      producerCountries: [
        { id: 'colombia', number: '01', name: 'Colombia', label: 'LATINOAMÉRICA · ORIGEN PRINCIPAL', detail: 'Antioquia · Tolima · Explora por zonas', action: 'Explorar Colombia', imageAlt: 'Paisaje de montaña verde en un origen cafetero de Colombia' },
        { id: 'indonesia', number: '02', name: 'Indonesia', label: 'ASIA · PAÍS PRODUCTOR', detail: 'Perfiles de productores en desarrollo.', action: 'Conoce nuestra red' },
        { id: 'vietnam', number: '03', name: 'Vietnam', label: 'ASIA · PAÍS PRODUCTOR', detail: 'Perfiles de productores en desarrollo.', action: 'Conoce nuestra red' },
      ],
      zonesEyebrow: 'COLOMBIA · POR ZONAS',
      zonesTitle: 'Cada zona tiene su historia.',
      zonesBody: 'Explora los orígenes cafeteros de Colombia por zonas, reuniendo productores, prácticas y lotes de cada lugar.',
      zonesNote: 'Estamos organizando el directorio por zonas. Los nombres y perfiles aparecerán a medida que confirmemos la información de origen.',
      originsEyebrow: 'COLOMBIA · NUESTROS ORÍGENES',
      originsTitle: 'Tres aliados. Dos lugares. Una historia compartida.',
      originsBody: 'Conoce a los proveedores colombianos que ya hacen parte de SAFEENA, entre los paisajes de montaña de Antioquia y Tolima.',
      mapLabel: 'MAPA DE NUESTROS ORÍGENES',
      mapAlt: 'Mapa de Colombia con orígenes cafeteros actuales en Jardín, Antioquia, y Murillo, Tolima, y posibles zonas futuras en Huila, Nariño y Santander.',
      mapStatus: '02 ORÍGENES ACTUALES',
      mapCaribbean: 'MAR CARIBE',
      mapPacific: 'OCÉANO PACÍFICO',
      mapAndes: 'CORDILLERA DE LOS ANDES',
      mapLegendCurrent: 'Ubicaciones actuales de aliados',
      mapLegendFuture: 'Zonas para explorar a futuro',
      mapExpansionLabel: 'PRÓXIMOS ORÍGENES COLOMBIANOS POR EXPLORAR',
      mapExpansionRegions: ['Huila', 'Nariño', 'Santander'],
      mapCredit: 'CONTORNO GEOGRÁFICO · NATURAL EARTH',
      mapPinAction: 'Seleccionar zona de origen',
      zonePanelEyebrow: 'ZONA CAFETERA SELECCIONADA',
      zonePanelProducers: 'PRODUCTORES DE ESTA ZONA',
      zonePanelFootnote: 'Abre el perfil de cada productor para conocer su origen y su café.',
      providerLabel: 'ALIADOS DE ORIGEN',
      locations: [
        { id: 'jardin', number: '01', place: 'Jardín', department: 'Antioquia', count: '2 PROVEEDORES', summary: 'Dos productores de café en Jardín, Antioquia, en el centro de la red de orígenes colombianos de SAFEENA.', suppliers: [{ name: 'Kafesedna', profile: 'kafesedna' }, { name: 'Villa Martín', profile: 'villa-martin' }], mapName: 'JARDÍN' },
        { id: 'murillo', number: '02', place: 'Murillo', department: 'Tolima', count: '1 PRODUCTOR', summary: 'Un origen cafetero en el norte del Tolima, cerca del Nevado del Ruiz, representado por el productor Salinas.', suppliers: [{ name: 'Salinas', profile: 'salinas' }], mapName: 'MURILLO' },
      ],
      profilesEyebrow: '05 / PRODUCTORES COLOMBIANOS',
      profilesTitle: 'Conoce a las personas detrás de cada origen.',
      profilesBody: 'Abre cada perfil para explorar su lugar, sus cafés y los datos de sus lotes.',
      specsHeading: 'DATOS DEL LOTE',
      scoreLabel: 'PUNTAJE DE CATACIÓN',
      scorePending: 'No confirmado para este lote',
      traceLabel: 'TRAZABILIDAD VERIFICADA DEL LOTE',
      traceLink: 'Abrir verificación del lote',
      availabilityCta: 'Consultar disponibilidad',
      openProfile: 'Explorar perfil del productor',
      profileBack: 'Volver a los orígenes colombianos',
      profileEyebrow: 'SAFEENA · PERFIL DE PRODUCTOR',
      profileRegion: 'COLOMBIA · CAFÉ ESPECIAL',
      profileStory: 'LA HISTORIA DETRÁS DEL CAFÉ',
      profileWhy: 'POR QUÉ ELEGIR ESTE ORIGEN',
      profileGallery: 'En el origen',
      profileContact: 'Consultar disponibilidad del lote',
      profileCupping: 'Agregaremos el puntaje cuando se confirme para el lote.',
      profiles: [
        {
          id: 'kafesedna', number: '01', supplier: 'Kafesedna', product: 'Don Carlos', origin: 'San Bartolo · Andes, Antioquia', altitude: '1.950 m s. n. m.', variety: 'Castillo', process: 'Lavado', roast: 'Medio',
          profile: 'Canela, caramelo, chocolate, mandarina, melaza, mora, naranja y panela. Cuerpo jugoso y especiado, residual corto y afrutado, con especias persistentes.',
          storyIntro: 'Una finca cafetera familiar con más de un siglo de historia, cuidada hoy por una nueva generación y por la memoria de Don Carlos.',
          storyTitle: 'Una historia de herencia, raíces y café.',
          story: [
            'La finca de mi familia, en San Bartolo, Andes, Antioquia, lleva más de cien años en nuestras manos. Soy la tercera generación que la cuida: primero fue de mi abuelo, luego de mi abuela, después de mi papá, Don Carlos, y hoy manejo la parte que me correspondió. Mi papá nació aquí y amó profundamente esta tierra; su vínculo con la finca está en el corazón de esta historia.',
            'Durante mucho tiempo, el campo se presentó como un castigo, mientras el desarrollo parecía estar en irse a estudiar y construir una vida lejos. Estudié arquitectura y nunca imaginé que trabajaría la tierra. La pandemia me trajo de vuelta a la finca. Allí comprendí el valor y el esfuerzo que hay detrás del café, y también la historia y el amor de mi papá por el lugar donde nació.',
            'Cuando él falleció, hace cuatro años, asumí la parte de la finca que me correspondía y empecé a trabajarla. Desde entonces, este proyecto busca transformar la caficultura y promover el relevo generacional: queremos que más jóvenes descubran el valor del café y todo lo que se puede crear a partir de él.',
            'La renovación de los cafetales avanza por lotes. Hoy trabajamos con cafetos jóvenes y más de siete variedades, y queremos seguir ampliando esa diversidad. Este camino también es un compromiso con la conservación, la reforestación y el cuidado del agua, mientras mejoramos la finca y mostramos todo su potencial.',
            'Durante años creé contenido de viajes —y todavía lo hago—, pero ahora también llevo esa mirada al campo. Para mí, este proyecto ha sido una forma de volver a mis raíces y reconectar con una historia que sigue creciendo.',
          ],
          reasons: [
            'Más de cien años de historia familiar, cuidada hoy por la tercera generación.',
            'Café Castillo lavado de San Bartolo, cultivado a 1.950 m s. n. m.',
            'Un proyecto comprometido con renovar cafetales, cuidar el agua y promover el relevo generacional.',
          ],
          photos: [
            { src: '/images/producers/kafesedna-landscape.jpg', alt: 'Montañas entre cafetales de Kafesedna' },
            { src: '/images/producers/kafesedna-harvest.jpg', alt: 'Selección manual de cerezas maduras en la finca' },
            { src: '/images/producers/kafesedna-processing.jpg', alt: 'Café en secado bajo cubierta en la finca' },
          ],
          visualAlt: 'Montañas cafeteras del origen Don Carlos en Antioquia', score: '83,5', scoreScale: '/ 100',
        },
        {
          id: 'villa-martin', number: '02', supplier: 'Villa Martín', product: 'Café cultivado a la sombra', origin: 'Finca La Matilde · Vereda San Bartolo · Jardín, Antioquia', altitude: '1.750 m s. n. m.', variety: 'Castillo', process: 'Lavado', roast: 'No especificado',
          profile: 'Chocolate, caña de azúcar, naranja y mandarina.',
          storyIntro: 'Vanessa y Julián eligieron construir una vida en el campo y continuar una finca familiar con una mirada más consciente sobre el café.',
          storyTitle: 'Una historia de amor, tierra y café.',
          story: [
            'En 2020, en plena pandemia, Vanessa y Julián vivían en Medellín. El encierro y la incertidumbre los llevaron a la finca de los padres de Julián, en Jardín, Antioquia. Entre montañas, cafetales, cultivos de plátano, árboles y aves, Vanessa encontró una calma que hacía tiempo no sentía. Al ver cómo la tierra sostenía a quienes la cuidaban, expresó lo que ambos comenzaban a imaginar: quería vivir en el campo.',
            'Sin dejar sus trabajos como ingenieros industriales, empezaron a hacer realidad esa decisión. Durante unos ocho meses, antes y después de la jornada laboral, construyeron con sus propias manos la casa que soñaban. Mientras aprendían a vivir en el campo, don Héctor, padre de Julián, cuidaba la finca con una rutina incansable y un profundo cariño por la tierra.',
            'La muerte inesperada de don Héctor, en plena época de cosecha, cambió el rumbo de la familia. En medio del duelo y la incertidumbre, decidieron conservar la finca y mantener vivo su legado. Vanessa y Julián asumieron la administración y el cultivo, con el apoyo económico de Laura y su esposo.',
            'El reto pronto mostró su magnitud: cafetales deteriorados, poca experiencia y errores que les enseñaron cuánto debían aprender sobre el suelo, las variedades y el cuidado del café. Buscaron orientación, se capacitaron y aprendieron de cada tropiezo. Comprendieron que cultivar también significaba devolverle vitalidad y equilibrio a la tierra.',
            'Desde entonces, trabajan por una finca más consciente: café de especialidad cultivado bajo la sombra de los árboles, respeto por la biodiversidad y mejores condiciones para las personas recolectoras. Renovaron parte de la infraestructura, mejoraron la higiene y el secado, y continúan experimentando para descubrir el potencial de sus cafetales. Doña Luz y sus hermanas, con su experiencia y sus saberes, son un apoyo esencial en las labores del día a día.',
            'Hoy, Vanessa y Julián combinan sus profesiones con la vida entre los cafetos. Cada taza de Villa Martín cuenta una historia de aprendizaje, resiliencia y legado familiar. Elegir este café es acompañar un proyecto vivo: una finca que evoluciona con cada cosecha y busca cuidar la tierra, a quienes la trabajan y la memoria de quienes la cultivaron antes.',
          ],
          reasons: [
            'Café Castillo lavado cultivado a la sombra en la Finca La Matilde.',
            'Una finca familiar que conserva el legado de don Héctor con Vanessa y Julián al frente.',
            'Un trabajo consciente por la biodiversidad, el secado del café y mejores condiciones para quienes recolectan.',
          ],
          photos: [], labelImage: '/images/producers/villa-martin-label.png', labelAlt: 'Etiqueta de Villa Martín con el origen y el perfil del lote impresos',
          score: 'No confirmado para este lote',
        },
        {
          id: 'salinas', number: '03', supplier: 'Salinas', product: 'Café de Murillo', origin: 'Murillo · Tolima · cerca del Nevado del Ruiz', altitude: 'Por confirmar', variety: 'Por confirmar', process: 'Por confirmar', roast: 'Por confirmar',
          profile: 'Perfil sensorial por recopilar para el lote.',
          storyIntro: 'Fernando y Aduar Salinas transformaron el regreso de su familia a las montañas de Murillo en un proyecto cafetero marcado por la constancia y las nuevas posibilidades.',
          storyTitle: 'La familia que volvió a sembrar.',
          story: [
            'Antes de convertirse en una tienda de café, Café Salinas fue la manera en que una familia volvió a imaginar su futuro.',
            'Durante años, la familia Salinas vivió de la ganadería y del cultivo de papa en las montañas de Murillo. La violencia los obligó a dejar su tierra y empezar de nuevo. En la vereda Corozal encontraron otro predio: Finca El Limón. Allí, Fernando Alberto Salinas Castellanos y su hermano Aduar encontraron también la posibilidad de volver a sembrar.',
            'Hacia 2011 comenzaron a transformar la finca en cafetal y, para 2015, decidieron apostar por los cafés especiales. No conocían todavía todos los secretos de ese oficio. Los fueron aprendiendo cosecha tras cosecha, observando la montaña, cuidando cada fruto y descubriendo cómo expresar en una taza el carácter de su origen.',
            'Llegar a Finca El Limón requiere caminar. Los costales de café salen por senderos de montaña, a lomo de mula. Desde hace años, los hermanos sueñan con un cable de transporte que alivie ese camino y ayude a que el fruto de la finca llegue más lejos. En ese anhelo también se reconoce su visión: que el trabajo de la montaña encuentre nuevas rutas y nuevos encuentros.',
            'En 2018 abrieron Café Salinas con dos mesas y seis sillas. Lo que comenzó pequeño fue creciendo junto al turismo de Murillo hasta convertirse en un lugar para recibir a ciclistas, viajeros y vecinos. Allí, cada café invita a quedarse un poco más. Fernando aporta su formación en barismo, catación y procesamiento; Aduar, su experiencia en producción pecuaria y procesamiento de café. Juntos comparten granos lavados, enmielados y naturales, distintos métodos de preparación, una fórmula propia de té chai y una infusión de cereza de café.',
            'La calidad de su trabajo también ha ido abriendo puertas. En 2025, Fernando obtuvo el tercer lugar en la categoría Varietal Lavado del Concurso Departamental de Microlotes del Tolima, y Café Salinas estuvo entre las marcas tolimenses presentes en Cafés de Colombia Expo. Son reconocimientos que acompañan una historia hecha, sobre todo, de constancia: la de dos hermanos que convirtieron el regreso al campo en un proyecto propio.',
            'Hoy, cada taza lleva algo más que el sabor de las montañas de Murillo. Lleva la memoria de una familia que tuvo que partir, el valor de quienes volvieron a sembrar y la esperanza de todo lo que todavía puede crecer.',
          ],
          reasons: [
            'Un proyecto familiar arraigado en Murillo, cerca del Nevado del Ruiz, que nació de volver a sembrar.',
            'Fernando y Aduar reúnen experiencia complementaria en producción, procesamiento, barismo y catación.',
            'En 2025, Fernando obtuvo el tercer lugar en Varietal Lavado del Concurso Departamental de Microlotes del Tolima.',
          ],
          photos: [
            { src: '/images/producers/salinas-landscape.jpg', alt: 'Paisaje de montaña de Salinas en Murillo, Tolima' },
            { src: '/images/producers/salinas-drying.jpg', alt: 'Café en secado sobre una cama elevada en Salinas' },
            { src: '/images/producers/salinas-finca.jpg', alt: 'Estructura de secado de café en el paisaje de montaña' },
          ],
          visualAlt: 'Paisaje cafetero en Murillo, Tolima', score: 'Por confirmar',
        },
      ],
    },
    values: {
      eyebrow: '06 / LO QUE NOS MUEVE',
      title: 'Café especial, con el origen en el centro.',
      body: 'SAFEENA conecta caficultores de café excelente con compradores a través de historias de origen claras y relaciones duraderas.',
      cards: [
        { number: 'A', title: 'Solo café especial', text: 'Trabajamos exclusivamente con café especial, poniendo calidad y origen en el centro de cada lote.' },
        { number: 'B', title: 'Del caficultor al comprador en Asia', text: 'Conectamos caficultores con compradores ubicados principalmente en Asia.' },
        { number: 'C', title: 'Colombia en primer plano', text: 'Damos a los orígenes colombianos el mayor protagonismo mientras crece la red de productores.' },
      ],
    },
    partners: {
      eyebrow: '07 / TRABAJEMOS JUNTOS',
      title: 'Conectamos el café colombiano con Asia.',
      body: '¿Eres caficultor de café especial en Colombia, Indonesia o Vietnam, o comprador ubicado en Asia? Cuéntanos qué estás buscando y qué estás construyendo.',
      button: 'Conecta con SAFEENA Asia',
      secondaryButton: 'Para productores en Colombia',
      social: 'Café especial · Colombia hacia Asia',
    },
    footer: {
      phrase: 'Orígenes colombianos. Café especial conectado con Asia.',
      copyright: '© SAFEENA. Conectamos caficultores y compradores de café especial.',
      back: 'Volver arriba ↑',
    },
    pages: {
      origins: {
        eyebrow: 'SAFEENA · RED DE ORÍGENES',
        title: 'Orígenes de café conectados entre regiones.',
        body: 'Explora los países productores y las zonas colombianas actuales. El mapa podrá crecer a medida que se confirmen nuevas relaciones de origen en América, Asia y otras regiones.',
        mapLabel: 'RED GLOBAL DE PRODUCTORES', mapStatus: '3 PAÍSES PRODUCTORES',
        mapAlt: 'Mapa del mundo con Colombia, Indonesia y Vietnam como países productores y una marca de expansión futura en África.',
        americas: 'AMÉRICAS', northAmerica: 'AMÉRICA DEL NORTE', southAmerica: 'AMÉRICA DEL SUR', asia: 'ASIA', africa: 'ÁFRICA', pacific: 'OCÉANO PACÍFICO', atlantic: 'OCÉANO ATLÁNTICO',
        currentCountries: 'Países productores actuales', futureRegions: 'Regiones para explorar a futuro', futureAfrica: 'África · región futura',
        selectCountry: 'Selecciona un país en el mapa',
        panelEyebrow: 'RED DE ORÍGENES', panelTitle: 'Colombia lidera nuestros orígenes.',
        panelBody: 'Empieza por las zonas cafeteras actuales de Colombia. Selecciona Jardín o Murillo para ver a los productores vinculados con cada lugar.',
        countryStage: 'PAÍS PRODUCTOR', exploreColombia: 'Explorar zonas colombianas',
        backToWorld: '← Todos los orígenes', futureTitle: 'Región de origen futura',
        futureBody: 'La red podrá crecer en África a medida que se confirmen relaciones con productores. Aún no hay países ni proveedores registrados aquí.',
        countryPrompt: 'Selecciona un país productor en el mapa para conocer su red de origen.',
        zoneCount: 'ZONAS COLOMBIANAS ACTUALES',
      },
      producers: { eyebrow: 'ALIADOS DE ORIGEN', title: 'Conoce a quienes producen cada café.', body: 'Explora cada perfil para conocer su territorio, los datos del café y la información disponible de origen.' },
      markets: { eyebrow: 'RED COMPRADORA', title: 'Asia es nuestra principal región compradora.', body: 'Hong Kong es un mercado inicial para SAFEENA. Aquí aparecerán nuevos destinos a medida que se establezcan relaciones con compradores.' },
      about: { eyebrow: 'EL MODELO SAFEENA', title: 'Café especial conectado desde el origen con Asia.', body: 'SAFEENA conecta caficultores con compradores a través de información clara de origen, lotes trazables y relaciones comerciales duraderas. Trabajamos exclusivamente con café especial, con Colombia en primer plano y una red preparada para crecer entre regiones.' },
    },
  },
}

const InstagramAsiaLink = 'https://www.instagram.com/safeena.coffee/'
const InstagramLatamLink = 'https://www.instagram.com/safeena_coffeelatam/'
const WhatsAppKitsLink = (kitName, language) => {
  const message = language === 'es'
    ? `Hola SAFEENA, quiero pedir el ${kitName}. Prefiero recibir la atención en español. Por favor, indíquenme cómo continuar.`
    : `Hello SAFEENA, I would like to order ${kitName}. Please assist me in English and let me know how to proceed.`
  return `https://wa.me/573197145828?text=${encodeURIComponent(message)}`
}

const customKitProducts = [
  { id: 'villa-martin-250', price: 33000, name: { es: 'Villa Martín · café 250 g', en: 'Villa Martín · coffee 250 g' } },
  { id: 'don-carlos-250', price: 31000, name: { es: 'Don Carlos · café 250 g', en: 'Don Carlos · coffee 250 g' } },
  { id: 'don-carlos-500', price: 60000, name: { es: 'Don Carlos · café 500 g', en: 'Don Carlos · coffee 500 g' } },
  { id: 'villa-martin-drip', price: 3500, name: { es: 'Drip Coffee Villa Martín · unidad (10 g)', en: 'Villa Martín Drip Coffee · single (10 g)' } },
  { id: 'french-press', price: 44000, name: { es: 'Prensa francesa · 350 ml', en: 'French press · 350 ml' } },
]

const customKitPackagingPrice = 5900

function formatCop(amount, language) {
  return `${new Intl.NumberFormat(language === 'es' ? 'es-CO' : 'en-US').format(amount)} COP`
}

function CustomKitBuilder({ language }) {
  const [quantities, setQuantities] = useState({})
  const isSpanish = language === 'es'
  const selectedItems = customKitProducts
    .map((product) => ({ ...product, quantity: quantities[product.id] || 0 }))
    .filter((product) => product.quantity > 0)
  const itemSubtotal = selectedItems.reduce((total, product) => total + product.price * product.quantity, 0)
  const total = itemSubtotal + (selectedItems.length ? customKitPackagingPrice : 0)
  const createOrderUrl = (orderLanguage) => {
    const message = orderLanguage === 'es'
      ? `Hola SAFEENA, quiero cotizar este kit personalizado:\n${selectedItems.map((item) => `• ${item.quantity} × ${item.name.es} — ${formatCop(item.price * item.quantity, orderLanguage)}`).join('\n')}\n• Caja de regalo y decoración — ${formatCop(customKitPackagingPrice, orderLanguage)}\nTotal estimado: ${formatCop(total, orderLanguage)}\n\nPor favor, confirmen disponibilidad y costo de envío a mi ciudad. Prefiero atención en español.`
      : `Hello SAFEENA, I would like a quote for this custom gift kit:\n${selectedItems.map((item) => `• ${item.quantity} × ${item.name.en} — ${formatCop(item.price * item.quantity, orderLanguage)}`).join('\n')}\n• Gift box and decoration — ${formatCop(customKitPackagingPrice, orderLanguage)}\nEstimated total: ${formatCop(total, orderLanguage)}\n\nPlease confirm availability and shipping cost to my city. I prefer assistance in English.`
    return `https://wa.me/573197145828?text=${encodeURIComponent(message)}`
  }
  const setQuantity = (productId, change) => {
    setQuantities((current) => ({ ...current, [productId]: Math.max(0, (current[productId] || 0) + change) }))
  }

  return (
    <section className="kit-builder" id="kit-builder" aria-labelledby="kit-builder-title">
      <div className="kit-builder__intro">
        <p className="eyebrow"><span className="eyebrow__line" />{isSpanish ? 'ARMA TU REGALO' : 'BUILD YOUR GIFT'}</p>
        <h3 id="kit-builder-title">{isSpanish ? 'Crea un kit a tu manera.' : 'Create a kit your way.'}</h3>
        <p>{isSpanish ? 'Combina café de nuestros orígenes y accesorios. La caja con decoración se agrega una vez al total.' : 'Combine coffee from our origins and accessories. Gift packaging is added once to your total.'}</p>
      </div>
      <div className="kit-builder__layout">
        <div className="kit-builder__products" aria-label={isSpanish ? 'Productos disponibles' : 'Available products'}>
          {customKitProducts.map((product) => {
            const quantity = quantities[product.id] || 0
            return (
              <article className="kit-builder__product" key={product.id}>
                <div>
                  <h4>{product.name[language]}</h4>
                  <p>{formatCop(product.price, language)}{isSpanish ? ' · unidad' : ' · each'}</p>
                </div>
                <div className="kit-builder__quantity">
                  <button type="button" onClick={() => setQuantity(product.id, -1)} disabled={!quantity} aria-label={`${isSpanish ? 'Quitar' : 'Remove'} ${product.name[language]}`}>−</button>
                  <output aria-live="polite">{quantity}</output>
                  <button type="button" onClick={() => setQuantity(product.id, 1)} aria-label={`${isSpanish ? 'Agregar' : 'Add'} ${product.name[language]}`}>+</button>
                </div>
              </article>
            )
          })}
          <p className="kit-builder__packaging"><span>{isSpanish ? 'Incluye caja de regalo y decoración' : 'Includes gift box and decoration'}</span><strong>{formatCop(customKitPackagingPrice, language)}</strong></p>
        </div>
        <aside className="kit-builder__cart" aria-live="polite">
          <div className="kit-builder__cart-heading">
            <span>{isSpanish ? 'TU CARRITO' : 'YOUR CART'}</span>
            <strong>{selectedItems.reduce((sum, item) => sum + item.quantity, 0).toString().padStart(2, '0')}</strong>
          </div>
          {selectedItems.length ? (
            <>
              <ul className="kit-builder__cart-list">
                {selectedItems.map((item) => (
                  <li key={item.id}><span>{item.quantity} × {item.name[language]}</span><strong>{formatCop(item.price * item.quantity, language)}</strong></li>
                ))}
                <li><span>{isSpanish ? 'Caja y decoración' : 'Gift box and decoration'}</span><strong>{formatCop(customKitPackagingPrice, language)}</strong></li>
              </ul>
              <p className="kit-builder__total"><span>{isSpanish ? 'TOTAL ESTIMADO' : 'ESTIMATED TOTAL'}</span><strong>{formatCop(total, language)}</strong></p>
              <p className="kit-builder__shipping">{isSpanish ? 'Envíos dentro de Colombia. El valor del envío se confirma según tu ciudad.' : 'Shipping within Colombia. Delivery cost is confirmed based on your city.'}</p>
              <div className="kit-builder__order-actions">
                <a href={createOrderUrl('es')} target="_blank" rel="noreferrer">{isSpanish ? 'Continuar en WhatsApp · Español' : 'Continue on WhatsApp · Spanish'}<Arrow diagonal /></a>
                <a href={createOrderUrl('en')} target="_blank" rel="noreferrer">{isSpanish ? 'Continuar en WhatsApp · Inglés' : 'Continue on WhatsApp · English'}<Arrow diagonal /></a>
              </div>
            </>
          ) : (
            <p className="kit-builder__empty">{isSpanish ? 'Agrega productos para ver aquí tu kit y su total.' : 'Add products to see your kit and total here.'}</p>
          )}
        </aside>
      </div>
      <p className="kit-builder__fineprint">{isSpanish ? 'El pedido se concreta por WhatsApp: SAFEENA confirma existencias y envío antes del pago.' : 'Your order is completed through WhatsApp: SAFEENA confirms stock and delivery before payment.'}</p>
    </section>
  )
}

function Logo({ language }) {
  return (
    <Link className="brand" to="/" aria-label={language === 'en' ? 'SAFEENA — home' : 'SAFEENA — inicio'}>
      <span className="brand__mark" aria-hidden="true">
        <img src="/images/safeena-logo.jpg" alt="" />
      </span>
      <span className="brand__word">SAFEENA</span>
    </Link>
  )
}

function Arrow({ diagonal = false }) {
  return <span className={`arrow${diagonal ? ' arrow--diagonal' : ''}`} aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

function SiteHeader({ language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage }) {
  const location = useLocation()
  const links = [
    { to: '/', label: t.nav.home },
    { to: '/origins', label: t.nav.origins },
    { to: '/producers', label: t.nav.producers },
    { to: '/#kits-navidenos', label: t.nav.kits },
    { to: '/markets', label: t.nav.markets },
    { to: '/about', label: t.nav.story },
  ]

  return (
    <>
      <div className="announcement">
        <span className="announcement__dot" />
        <span>{t.announcement}</span>
        <span className="announcement__right">{t.announcementRight}</span>
      </div>
      <header className="site-header" id="top">
        <a className="skip-link" href="#main">{language === 'en' ? 'Skip to content' : 'Saltar al contenido'}</a>
        <div className="nav-wrap">
          <Logo language={language} />
          <button
            type="button"
            className="menu-toggle"
            aria-label={language === 'en' ? (menuOpen ? 'Close menu' : 'Open menu') : (menuOpen ? 'Cerrar menú' : 'Abrir menú')}
            aria-expanded={menuOpen}
            onClick={onMenuToggle}
          >
            <span />
            <span />
          </button>
          <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label={language === 'en' ? 'Main navigation' : 'Navegación principal'}>
            {links.map((link) => (
              <Link
                to={link.to}
                onClick={onMenuClose}
                aria-current={location.pathname === link.to || (link.to === '/producers' && location.pathname.startsWith('/producers/')) ? 'page' : undefined}
                key={link.to}
              >{link.label}</Link>
            ))}
            <button className="language-switch" type="button" onClick={() => { onToggleLanguage(); onMenuClose() }} aria-label={language === 'en' ? 'Cambiar a español' : 'Switch to English'}>
              <span className="language-switch__current">{language.toUpperCase()}</span>
              <span className="language-switch__divider">/</span>
              <span>{t.language}</span>
            </button>
            <Link className="nav-cta" to="/about#contact" onClick={onMenuClose}>{t.nav.contact}<Arrow diagonal /></Link>
          </nav>
        </div>
      </header>
    </>
  )
}

function SiteFooter({ language, t }) {
  return (
    <footer className="site-footer section-shell">
      <div className="site-footer__top">
        <div><Logo language={language} /><p>{t.footer.phrase}</p></div>
        <Link className="footer-top-link" to="/">{t.footer.back}</Link>
      </div>
      <div className="site-footer__bottom">
        <span>{t.footer.copyright}</span>
        <div className="footer-links">
          <a href={InstagramAsiaLink} target="_blank" rel="noreferrer">Instagram Asia <Arrow diagonal /></a>
          <a href={InstagramLatamLink} target="_blank" rel="noreferrer">Instagram LatAm <Arrow diagonal /></a>
          <span>{language === 'en' ? 'ORIGIN → MARKET' : 'ORIGEN → MERCADO'}</span>
        </div>
      </div>
    </footer>
  )
}

function PageFrame({ language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage, children }) {
  return (
    <>
      <SiteHeader language={language} t={t} menuOpen={menuOpen} onMenuToggle={onMenuToggle} onMenuClose={onMenuClose} onToggleLanguage={onToggleLanguage} />
      <main id="main">{children}</main>
      <SiteFooter language={language} t={t} />
    </>
  )
}

function ProducerMiniPage({ profile, language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage }) {
  const gallery = profile.photos?.length > 1 ? profile.photos.slice(1) : []
  const heroImage = profile.photos?.[0] || (profile.labelImage ? { src: profile.labelImage, alt: profile.labelAlt } : null)

  return (
    <>
      <SiteHeader language={language} t={t} menuOpen={menuOpen} onMenuToggle={onMenuToggle} onMenuClose={onMenuClose} onToggleLanguage={onToggleLanguage} />

      <main className="producer-page section-shell" id="main">
        <Link className="producer-page__back" to="/origins?country=colombia">← {t.network.profileBack}</Link>
        <p className="producer-page__eyebrow"><span>{t.network.profileEyebrow}</span><span>{profile.number} / {t.network.providerLabel}</span></p>
        <section className="producer-page__hero" aria-labelledby="producer-title">
          <figure className={`producer-page__visual${profile.labelImage ? ' producer-page__visual--label' : ''}`}>
            {heroImage && <img src={heroImage.src} alt={heroImage.alt || profile.visualAlt} fetchPriority="high" />}
            <figcaption>{profile.origin}</figcaption>
          </figure>
          <div className="producer-page__intro">
            <p className="eyebrow"><span className="eyebrow__line" />{t.network.profileRegion}</p>
            <h1 id="producer-title">{profile.supplier}</h1>
            <p className="producer-page__product">{profile.product}</p>
            <p className="producer-page__story">{profile.storyIntro}</p>
            <p className="producer-page__lot"><span>{language === 'en' ? 'LOT ORIGIN' : 'ORIGEN DEL LOTE'}</span>{profile.origin}</p>
          </div>
        </section>

        <section className="producer-page__story-section" aria-labelledby="producer-story-title">
          <div className="producer-page__section-heading">
            <p className="eyebrow"><span className="eyebrow__line" />{t.network.profileStory}</p>
            <h2 id="producer-story-title">{profile.storyTitle}</h2>
          </div>
          <div className="producer-page__story-grid">
            <div className="producer-page__story-copy">
              {profile.story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
            <aside className="producer-page__reasons">
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{t.network.profileWhy}</p>
              <ul>
                {profile.reasons.map((reason, index) => <li key={reason}><span>0{index + 1}</span>{reason}</li>)}
              </ul>
            </aside>
          </div>
        </section>

        <section className="producer-page__spec-section" aria-label={t.network.specsHeading}>
          <div className="producer-page__section-heading">
            <p className="eyebrow"><span className="eyebrow__line" />{t.network.specsHeading}</p>
            <h2>{language === 'en' ? 'A closer look at this coffee.' : 'Conoce mejor este café.'}</h2>
          </div>
          <dl className="producer-page__specs">
            <div><dt>{language === 'en' ? 'Altitude' : 'Altitud'}</dt><dd>{profile.altitude}</dd></div>
            <div><dt>{language === 'en' ? 'Variety' : 'Variedad'}</dt><dd>{profile.variety}</dd></div>
            <div><dt>{language === 'en' ? 'Process' : 'Proceso'}</dt><dd>{profile.process}</dd></div>
            <div><dt>{language === 'en' ? 'Roast' : 'Tostión'}</dt><dd>{profile.roast}</dd></div>
          </dl>
          <div className="producer-page__sensory">
            <span>{language === 'en' ? 'SENSORY PROFILE' : 'PERFIL SENSORIAL'}</span>
            <p>{profile.profile}</p>
          </div>
        </section>

        {(gallery.length > 0 || profile.labelImage) && (
          <section className="producer-page__gallery-section">
            <div className="producer-page__section-heading">
              <p className="eyebrow"><span className="eyebrow__line" />{t.network.profileGallery}</p>
              <h2>{language === 'en' ? 'A place shaped by coffee.' : 'Un territorio marcado por el café.'}</h2>
            </div>
            <div className="producer-page__gallery">
              {(gallery.length ? gallery : [{ src: profile.labelImage, alt: profile.labelAlt }]).map((photo) => (
                <figure key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /></figure>
              ))}
            </div>
          </section>
        )}

        <section className="producer-page__traceability">
          <div>
            <span>{t.network.scoreLabel}</span>
            <strong data-score={profile.scoreScale ? 'numeric' : undefined}>{profile.score}{profile.scoreScale && <small>{profile.scoreScale}</small>}</strong>
          </div>
          {profile.traceUrl && (
            <div>
              <span>{t.network.traceLabel}</span>
              <strong>{profile.traceLabel || profile.supplier}</strong>
              <a className="producer-page__trace-link" href={profile.traceUrl} target="_blank" rel="noreferrer">{t.network.traceLink}<Arrow diagonal /></a>
            </div>
          )}
        </section>

        <section className="producer-page__contact">
          <div>
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{language === 'en' ? 'FOR BUYERS IN ASIA' : 'PARA COMPRADORES EN ASIA'}</p>
            <h2>{language === 'en' ? 'Interested in this coffee?' : '¿Te interesa este café?'}</h2>
            <p>{language === 'en' ? 'Ask SAFEENA Asia about availability for this lot.' : 'Consulta con SAFEENA Asia la disponibilidad de este lote.'}</p>
          </div>
          <a className="button button--cream" href={InstagramAsiaLink} target="_blank" rel="noreferrer">{t.network.profileContact}<Arrow diagonal /></a>
        </section>
      </main>
      <SiteFooter language={language} t={t} />
    </>
  )
}

function OriginExplorerPage({ language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage }) {
  const [selectedCountry, setSelectedCountry] = useState(() => {
    const initialCountry = new URLSearchParams(window.location.search).get('country')
    return ['colombia', 'indonesia', 'vietnam', 'africa'].includes(initialCountry) ? initialCountry : ''
  })
  const [selectedZone, setSelectedZone] = useState('jardin')
  const labels = t.pages.origins
  const selectedLocation = t.network.locations.find((item) => item.id === selectedZone) || t.network.locations[0]
  const selectedProducerCountry = t.network.producerCountries.find((country) => country.id === selectedCountry)

  const chooseCountry = (id) => {
    setSelectedCountry(id)
    if (id === 'colombia') setSelectedZone('jardin')
  }

  return (
    <PageFrame language={language} t={t} menuOpen={menuOpen} onMenuToggle={onMenuToggle} onMenuClose={onMenuClose} onToggleLanguage={onToggleLanguage}>
      <section className="interior-page section-shell origins-page">
        <header className="interior-page__heading">
          <p className="eyebrow"><span className="eyebrow__line" />{labels.eyebrow}</p>
          <h1>{labels.title}</h1>
          <p>{labels.body}</p>
        </header>
        <div className="origin-explorer">
          <div className="origin-explorer__visual">
            <div className="origin-explorer__toolbar">
              {selectedCountry
                ? <button type="button" onClick={() => setSelectedCountry('')}>{labels.backToWorld}</button>
                : <span>{labels.selectCountry}</span>}
              {selectedCountry === 'colombia' && <strong>COLOMBIA · {t.network.locations.length} {language === 'en' ? 'ZONES' : 'ZONAS'}</strong>}
            </div>
            {selectedCountry === 'colombia' ? (
              <ColombiaOriginMap network={t.network} selectedZone={selectedZone} onSelectZone={setSelectedZone} />
            ) : (
              <WorldOriginMap
                countries={t.network.producerCountries}
                selectedCountry={selectedCountry}
                onSelectCountry={chooseCountry}
                labels={labels}
              />
            )}
          </div>

          <div className="origin-explorer__panel">
            {selectedCountry === 'colombia' ? (
              <>
                <OriginZoneSummary location={selectedLocation} network={t.network} language={language} />
                <div className="origin-explorer__zone-switcher">
                  <span>{labels.zoneCount}</span>
                  <div>{t.network.locations.map((zone) => (
                    <button
                      type="button"
                      className={selectedZone === zone.id ? 'origin-explorer__zone--selected' : ''}
                      aria-pressed={selectedZone === zone.id}
                      onClick={() => setSelectedZone(zone.id)}
                      key={zone.id}
                    >{zone.place}<small>{zone.department}</small></button>
                  ))}</div>
                </div>
              </>
            ) : selectedCountry === 'africa' ? (
              <div className="origin-explorer__country-panel">
                <p className="eyebrow"><span className="eyebrow__line" />{labels.futureTitle}</p>
                <h2>{labels.futureAfrica}</h2>
                <p>{labels.futureBody}</p>
              </div>
            ) : selectedProducerCountry ? (
              <div className="origin-explorer__country-panel">
                <p className="eyebrow"><span className="eyebrow__line" />{labels.countryStage}</p>
                <h2>{selectedProducerCountry.name}</h2>
                <p>{selectedProducerCountry.detail}</p>
                <Link className="text-link text-link--red" to="/producers">{language === 'en' ? 'Explore producer profiles' : 'Explorar perfiles de productores'}<Arrow /></Link>
              </div>
            ) : (
              <div className="origin-explorer__country-panel">
                <p className="eyebrow"><span className="eyebrow__line" />{labels.panelEyebrow}</p>
                <h2>{labels.panelTitle}</h2>
                <p>{labels.panelBody}</p>
                <div className="origin-explorer__country-links">
                  {t.network.producerCountries.map((country) => (
                    <button type="button" onClick={() => chooseCountry(country.id)} key={country.id}>
                      <span>{country.name}</span><small>{country.label}</small><Arrow diagonal />
                    </button>
                  ))}
                  <button type="button" onClick={() => chooseCountry('africa')}>
                    <span>{labels.futureAfrica}</span><small>{labels.futureRegions}</small><Arrow diagonal />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <p className="origin-explorer__note"><span aria-hidden="true">✳</span>{language === 'en' ? 'Map markers identify producer countries and municipalities, not individual farm boundaries.' : 'Los marcadores señalan países productores y municipios, no los límites exactos de cada finca.'}</p>
      </section>
    </PageFrame>
  )
}

function ProducerDirectoryPage({ language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage }) {
  return (
    <PageFrame language={language} t={t} menuOpen={menuOpen} onMenuToggle={onMenuToggle} onMenuClose={onMenuClose} onToggleLanguage={onToggleLanguage}>
      <section className="interior-page section-shell directory-page">
        <header className="interior-page__heading">
          <p className="eyebrow"><span className="eyebrow__line" />{t.pages.producers.eyebrow}</p>
          <h1>{t.pages.producers.title}</h1>
          <p>{t.pages.producers.body}</p>
        </header>
        <div className="producer-teaser-grid">
          {t.network.profiles.map((profile) => {
            const cover = profile.photos?.[0]
            return (
              <Link className="producer-teaser" to={`/producers/${profile.id}`} key={profile.id}>
                <div className={`producer-teaser__visual${profile.labelImage ? ' producer-teaser__visual--label' : ''}`}>
                  <img src={profile.labelImage || cover?.src} alt={profile.labelAlt || cover?.alt || profile.visualAlt} loading="lazy" />
                  <span className="producer-teaser__number">{profile.number}</span>
                </div>
                <div className="producer-teaser__content">
                  <span className="producer-teaser__eyebrow">{profile.origin}</span>
                  <h2>{profile.supplier}</h2>
                  <p>{profile.product}</p>
                  <span className="producer-teaser__link">{t.network.openProfile}<Arrow diagonal /></span>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </PageFrame>
  )
}

function MarketsPage({ language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage }) {
  return (
    <PageFrame language={language} t={t} menuOpen={menuOpen} onMenuToggle={onMenuToggle} onMenuClose={onMenuClose} onToggleLanguage={onToggleLanguage}>
      <section className="interior-page section-shell markets-page">
        <header className="interior-page__heading">
          <p className="eyebrow"><span className="eyebrow__line" />{t.pages.markets.eyebrow}</p>
          <h1>{t.pages.markets.title}</h1>
          <p>{t.pages.markets.body}</p>
        </header>
        <div className="markets-page__grid">
          {t.network.buyerCountries.map((country) => (
            <article className="buyer-country-card" key={country.name}>
              <span className="buyer-country-card__region">{country.region} · {language === 'en' ? 'BUYER COUNTRY' : 'PAÍS COMPRADOR'}</span>
              <strong>{country.name}</strong>
              <span>{country.detail}</span>
            </article>
          ))}
          <a className="buyer-country-card buyer-country-card--connect" href={InstagramAsiaLink} target="_blank" rel="noreferrer">
            <span className="buyer-country-card__region">{language === 'en' ? 'ASIA · SAFEENA NETWORK' : 'ASIA · RED SAFEENA'}</span>
            <strong>{language === 'en' ? 'Connect with SAFEENA Asia' : 'Conecta con SAFEENA Asia'}</strong>
            <span>{language === 'en' ? 'Discuss origin and sourcing needs' : 'Conversemos sobre orígenes y abastecimiento'}<Arrow diagonal /></span>
          </a>
        </div>
      </section>
    </PageFrame>
  )
}

function AboutPage({ language, t, menuOpen, onMenuToggle, onMenuClose, onToggleLanguage }) {
  const steps = language === 'en'
    ? [
        { number: '01', title: 'Origin partners', body: 'Build relationships with coffee producers and document the places behind each lot.' },
        { number: '02', title: 'Specialty lots', body: 'Present specialty coffee with clear producer, process and lot information.' },
        { number: '03', title: 'Asian buyers', body: 'Connect origin partners with buyers primarily across Asia.' },
      ]
    : [
        { number: '01', title: 'Aliados de origen', body: 'Construimos relaciones con caficultores y documentamos los lugares detrás de cada lote.' },
        { number: '02', title: 'Lotes de café especial', body: 'Presentamos café especial con información clara del productor, el proceso y el lote.' },
        { number: '03', title: 'Compradores en Asia', body: 'Conectamos a nuestros aliados de origen con compradores ubicados principalmente en Asia.' },
      ]

  return (
    <PageFrame language={language} t={t} menuOpen={menuOpen} onMenuToggle={onMenuToggle} onMenuClose={onMenuClose} onToggleLanguage={onToggleLanguage}>
      <section className="interior-page section-shell about-page">
        <header className="interior-page__heading">
          <p className="eyebrow"><span className="eyebrow__line" />{t.pages.about.eyebrow}</p>
          <h1>{t.pages.about.title}</h1>
          <p>{t.pages.about.body}</p>
        </header>
        <div className="about-page__steps">
          {steps.map((step) => (
            <article key={step.number}>
              <span>{step.number}</span>
              <h2>{step.title}</h2>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
        <section className="about-page__values">
          <p className="eyebrow"><span className="eyebrow__line" />{t.values.eyebrow}</p>
          <h2>{t.values.title}</h2>
          <div className="values__grid">
            {t.values.cards.map((card) => (
              <article className="value-card" key={card.number}>
                <span className="value-card__letter">{card.number}</span><span className="value-card__rule" />
                <h3>{card.title}</h3><p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
      <section className="partner-band" id="contact" aria-labelledby="about-contact-title">
        <div className="partner-band__inner section-shell">
          <div className="partner-band__marker" aria-hidden="true">S<span>.</span></div>
          <div className="partner-band__copy">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{t.partners.eyebrow}</p>
            <h2 id="about-contact-title">{t.partners.title}</h2>
            <p className="partner-band__body">{t.partners.body}</p>
            <div className="partner-band__actions">
              <a className="button button--cream" href={InstagramAsiaLink} target="_blank" rel="noreferrer">{t.partners.button}<Arrow diagonal /></a>
              <a className="partner-band__secondary" href={InstagramLatamLink} target="_blank" rel="noreferrer">{t.partners.secondaryButton}<Arrow /></a>
            </div>
          </div>
        </div>
      </section>
    </PageFrame>
  )
}

function App() {
  return (
    <BrowserRouter>
      <SafeenaWebsite />
    </BrowserRouter>
  )
}

function SafeenaWebsite() {
  const [language, setLanguage] = useState(() => window.localStorage.getItem('safeena-language') || 'en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedZoneId, setSelectedZoneId] = useState('jardin')
  const t = content[language]
  const location = useLocation()
  const producerRoute = location.pathname.match(/^\/producers\/([^/]+)\/?$/)
  const producerProfile = producerRoute ? t.network.profiles.find((profile) => profile.id === producerRoute[1]) : null
  const pageTitles = {
    '/': 'SAFEENA — Colombian specialty coffee, connected',
    '/origins': language === 'en' ? 'Origins · SAFEENA' : 'Orígenes · SAFEENA',
    '/producers': language === 'en' ? 'Producers · SAFEENA' : 'Productores · SAFEENA',
    '/markets': language === 'en' ? 'Buyers · SAFEENA' : 'Compradores · SAFEENA',
    '/about': language === 'en' ? 'Our model · SAFEENA' : 'Modelo SAFEENA',
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.title = producerProfile ? `${producerProfile.supplier} · SAFEENA` : pageTitles[location.pathname] || 'SAFEENA'
  }, [language, location.pathname])

  useEffect(() => {
    if (!location.hash) return undefined
    const anchorId = decodeURIComponent(location.hash.slice(1))
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])

  const closeMenu = () => setMenuOpen(false)
  const toggleMenu = () => setMenuOpen((open) => !open)
  const toggleLanguage = () => {
    const nextLanguage = language === 'en' ? 'es' : 'en'
    window.localStorage.setItem('safeena-language', nextLanguage)
    setLanguage(nextLanguage)
  }

  if (producerRoute) {
    return producerProfile
      ? <ProducerMiniPage profile={producerProfile} language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage} />
      : <PageFrame language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage}><main className="producer-not-found section-shell"><h1>{language === 'en' ? 'Origin not found' : 'No encontramos este origen'}</h1><Link to="/producers">{language === 'en' ? 'Explore producer profiles' : 'Explorar perfiles de productores'}<Arrow /></Link></main></PageFrame>
  }

  if (location.pathname === '/origins') return <OriginExplorerPage language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage} />
  if (location.pathname === '/producers') return <ProducerDirectoryPage language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage} />
  if (location.pathname === '/markets') return <MarketsPage language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage} />
  if (location.pathname === '/about') return <AboutPage language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage} />

  return (
    <>
      <SiteHeader language={language} t={t} menuOpen={menuOpen} onMenuToggle={toggleMenu} onMenuClose={closeMenu} onToggleLanguage={toggleLanguage} />

      <main id="main">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__line" />{t.hero.eyebrow}</p>
            <h1 id="hero-title">{t.hero.title}</h1>
            <p className="hero__body">{t.hero.body}</p>
            <div className="hero__actions">
              <Link className="button button--dark" to="/origins?country=colombia">{t.hero.primary}<Arrow diagonal /></Link>
              <a className="text-link" href={InstagramAsiaLink} target="_blank" rel="noreferrer">{t.hero.secondary}<Arrow /></a>
            </div>
            <div className="hero__signature">
              <span className="signature-mark" aria-hidden="true">✳</span>
              <span>{language === 'en' ? 'COFFEE, WITH ITS ORIGIN IN VIEW' : 'CAFÉ, CON SU ORIGEN A LA VISTA'}</span>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__image-frame">
              <img className="hero__image" src="/images/producers/kafesedna-landscape.jpg" alt={t.hero.imageAlt} fetchPriority="high" />
              <span className="image-stamp">{t.hero.imageLabel}</span>
              <span className="image-counter">01 <span>/</span> 03</span>
            </div>
            <div className="hero__caption">
              <span className="caption-rule" />
              <span>{t.hero.imageNote}</span>
              <span className="caption-coordinates">{t.hero.captionRegion}</span>
            </div>
            <span className="hero__side-label">{t.hero.sideLabel}</span>
          </div>
          <div className="hero__number" aria-hidden="true">01</div>
        </section>

        <section className="intro section-shell" id="story" aria-labelledby="intro-title">
          <div className="section-index">{t.intro.index}</div>
          <div className="intro__content">
            <div className="intro__heading">
              <span className="section-note">{t.intro.note}</span>
              <h2 id="intro-title">{t.intro.title}</h2>
            </div>
            <div className="intro__detail">
              <p>{t.intro.body}</p>
              <Link className="text-link text-link--red" to="/producers">{t.intro.link}<Arrow /></Link>
            </div>
          </div>
          <div className="intro__seal" aria-hidden="true">
            <span>GROWN WITH</span>
            <strong>care</strong>
            <span>SHARED WITH INTENTION</span>
          </div>
        </section>

        <section className="network section-shell" id="network" aria-labelledby="network-title">
          <div className="network__heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__line" />{t.network.eyebrow}</p>
              <h2 id="network-title">{t.network.title}</h2>
            </div>
            <p>{t.network.body}</p>
          </div>
          <div className="region-grid">
            {t.network.regions.map((region) => (
              <article className={`region-card region-card--${region.id}`} key={region.id} id={region.id}>
                <div className="region-card__top">
                  <span className="region-card__number">{region.number}</span>
                  <span className="region-card__label">{region.label}</span>
                </div>
                <h3>{region.title}</h3>
                <p>{region.description}</p>
                <div className="region-card__place">
                  <span>{region.placeLabel}</span>
                  <strong>{region.place}</strong>
                </div>
                <Link className="text-link" to={region.id === 'asia' ? '/markets' : '/origins'}>
                  {region.id === 'asia' ? (language === 'en' ? 'Explore buyer countries' : 'Explora países compradores') : (language === 'en' ? 'Explore producer countries' : 'Explora países productores')}<Arrow diagonal />
                </Link>
              </article>
            ))}
          </div>

          <div className="country-directory producer-directory" id="producer-countries">
            <div className="country-directory__heading">
              <div>
                <p className="eyebrow"><span className="eyebrow__line" />{t.network.countriesEyebrow}</p>
                <h3>{t.network.countriesTitle}</h3>
              </div>
              <p>{t.network.countriesBody}</p>
            </div>
            <div className="country-grid">
              {t.network.producerCountries.map((country) => (
                <Link className={`country-card country-card--${country.id}`} to={`/origins?country=${country.id}`} key={country.id}>
                  {country.id === 'colombia' && <img className="country-card__image" src="/images/producers/kafesedna-landscape.jpg" alt={country.imageAlt} loading="lazy" />}
                  <span className="country-card__number" aria-hidden="true">{country.number}</span>
                  <span className="country-card__content">
                    <span className="country-card__region">{country.label}</span>
                    <strong>{country.name}</strong>
                    <span className="country-card__detail">{country.detail}</span>
                    <span className="country-card__action">{country.action}<Arrow diagonal /></span>
                  </span>
                </Link>
              ))}
            </div>
            <p className="producer-network-note"><span aria-hidden="true">✳</span>{t.network.producerNetworkNote}</p>
          </div>

          <div className="country-directory buyer-directory" id="buyer-countries">
            <div className="country-directory__heading">
              <div>
                <p className="eyebrow"><span className="eyebrow__line" />{t.network.buyersEyebrow}</p>
                <h3>{t.network.buyersTitle}</h3>
              </div>
              <p>{t.network.buyersBody}</p>
            </div>
            <div className="buyer-country-grid">
              {t.network.buyerCountries.map((country) => (
                <article className="buyer-country-card" key={country.name}>
                  <span className="buyer-country-card__region">{country.region} · {language === 'en' ? 'BUYER COUNTRY' : 'PAÍS COMPRADOR'}</span>
                  <strong>{country.name}</strong>
                  <span>{country.detail}</span>
                </article>
              ))}
              <Link className="buyer-country-card buyer-country-card--connect" to="/markets">
                <span className="buyer-country-card__region">{language === 'en' ? 'ASIA · SAFEENA NETWORK' : 'ASIA · RED SAFEENA'}</span>
                <strong>{language === 'en' ? 'Meet SAFEENA Asia' : 'Conoce SAFEENA Asia'}</strong>
                <span>{language === 'en' ? 'Connect with our buyer network' : 'Conecta con nuestra red compradora'}<Arrow diagonal /></span>
              </Link>
            </div>
          </div>

          <div className="colombia-zones" id="colombia-zones">
            <div className="colombia-zones__copy">
              <p className="eyebrow"><span className="eyebrow__line" />{t.network.zonesEyebrow}</p>
              <h3>{t.network.zonesTitle}</h3>
              <p>{t.network.zonesBody}</p>
            </div>
            <div className="origin-atlas">
              <div className="origin-atlas__heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow__line" />{t.network.originsEyebrow}</p>
                  <h4>{t.network.originsTitle}</h4>
                </div>
                <p>{t.network.originsBody}</p>
              </div>
              <div className="origin-atlas__body">
                <ColombiaOriginMap network={t.network} selectedZone={selectedZoneId} onSelectZone={setSelectedZoneId} />
                <OriginZoneSummary location={t.network.locations.find((item) => item.id === selectedZoneId)} network={t.network} language={language} />
              </div>
              <section className="origin-profiles" aria-labelledby="origin-profiles-title">
                <div className="origin-profiles__heading">
                  <div>
                    <p className="eyebrow"><span className="eyebrow__line" />{t.network.profilesEyebrow}</p>
                    <h4 id="origin-profiles-title">{t.network.profilesTitle}</h4>
                  </div>
                  <p>{t.network.profilesBody}</p>
                </div>
                <div className="producer-teaser-grid">
                  {t.network.profiles.map((profile) => {
                    const cover = profile.photos?.[0]
                    return (
                      <Link className="producer-teaser" to={`/producers/${profile.id}`} key={profile.id}>
                        <div className={`producer-teaser__visual${profile.labelImage ? ' producer-teaser__visual--label' : ''}`}>
                          <img src={profile.labelImage || cover?.src} alt={profile.labelAlt || cover?.alt || profile.visualAlt} loading="lazy" />
                          <span className="producer-teaser__number">{profile.number}</span>
                        </div>
                        <div className="producer-teaser__content">
                          <span className="producer-teaser__eyebrow">{profile.origin}</span>
                          <h5>{profile.supplier}</h5>
                          <p>{profile.product}</p>
                          <span className="producer-teaser__link">{t.network.openProfile}<Arrow diagonal /></span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </section>
            </div>
          </div>
        </section>

        <section className="christmas-kits section-shell" id="kits-navidenos" aria-labelledby="christmas-kits-title">
          <div className="christmas-kits__visual">
            <a className="christmas-kits__visual-link" href="#kits-disponibles" aria-label={t.christmasKits.discover}>
              <img src="/images/kits-navidenos-safeena.png" alt={t.christmasKits.imageAlt} loading="lazy" decoding="async" />
              <span className="christmas-kits__image-note">SAFEENA · COLOMBIA</span>
            </a>
          </div>
          <div className="christmas-kits__copy">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{t.christmasKits.eyebrow}</p>
            <h2 id="christmas-kits-title">{t.christmasKits.title}</h2>
            <p className="christmas-kits__body">{t.christmasKits.body}</p>
            <ul className="christmas-kits__highlights">
              {t.christmasKits.highlights.map((highlight, index) => (
                <li key={highlight}><span>0{index + 1}</span>{highlight}</li>
              ))}
            </ul>
            <a className="button button--cream christmas-kits__cta" href="#kits-disponibles">
              {t.christmasKits.cta}<Arrow />
            </a>
            <p className="christmas-kits__note">{t.christmasKits.note}</p>
          </div>
        </section>

        <section className="kit-catalog section-shell" id="kits-disponibles" aria-labelledby="kit-catalog-title">
          <div className="kit-catalog__heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__line" />{t.christmasKits.catalogEyebrow}</p>
              <h2 id="kit-catalog-title">{t.christmasKits.catalogTitle}</h2>
            </div>
            <p>{t.christmasKits.catalogBody}</p>
          </div>
          <p className="kit-catalog__service-area"><span>BOGOTÁ · COLOMBIA</span>{t.christmasKits.serviceArea}</p>
          <div className="kit-catalog__grid">
            {t.christmasKits.kits.map((kit, index) => (
              <article className="kit-card" key={kit.id}>
                <div className="kit-card__visual">
                  <img src={kit.image} alt={kit.alt} loading="lazy" decoding="async" />
                  <span className="kit-card__number">0{index + 1}</span>
                </div>
                <div className="kit-card__copy">
                  <p className="kit-card__origin">{kit.origin}</p>
                  <h3>{kit.name}</h3>
                  <p className="kit-card__contents">{kit.contents}</p>
                  <p className="kit-card__profile">{kit.profile}</p>
                  <p className="kit-card__price"><span>{t.christmasKits.priceLabel}</span><strong>{kit.price}</strong></p>
                  <div className="kit-card__actions">
                    <span className="kit-card__actions-prompt">{t.christmasKits.kitLanguagePrompt}</span>
                    <div className="kit-card__language-links">
                      <a href={WhatsAppKitsLink(kit.nameEs, 'es')} target="_blank" rel="noreferrer" aria-label={`${t.christmasKits.orderInSpanish}: ${kit.nameEs}`}>{t.christmasKits.kitLanguageSpanish}<Arrow diagonal /></a>
                      <a href={WhatsAppKitsLink(kit.nameEn, 'en')} target="_blank" rel="noreferrer" aria-label={`${t.christmasKits.orderInEnglish}: ${kit.nameEn}`}>{t.christmasKits.kitLanguageEnglish}<Arrow diagonal /></a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="kit-catalog__custom-cta">
            <p>{language === 'es' ? '¿Quieres combinar tus favoritos?' : 'Want to combine your favorites?'}</p>
            <a href="#kit-builder" className="button button--dark">{language === 'es' ? 'Arma tu kit' : 'Build your kit'}<Arrow /></a>
          </div>
          <CustomKitBuilder language={language} />
        </section>

        <section className="values section-shell" aria-labelledby="values-title">
          <div className="values__heading">
            <div>
              <p className="eyebrow"><span className="eyebrow__line" />{t.values.eyebrow}</p>
              <h2 id="values-title">{t.values.title}</h2>
            </div>
            <p>{t.values.body}</p>
          </div>
          <div className="values__grid">
            {t.values.cards.map((card) => (
              <article className="value-card" key={card.number}>
                <span className="value-card__letter">{card.number}</span>
                <span className="value-card__rule" />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="partner-band" id="partners" aria-labelledby="partners-title">
          <div className="partner-band__inner section-shell">
            <div className="partner-band__marker" aria-hidden="true">S<span>.</span></div>
            <div className="partner-band__copy">
              <p className="eyebrow eyebrow--light"><span className="eyebrow__line" />{t.partners.eyebrow}</p>
              <h2 id="partners-title">{t.partners.title}</h2>
              <p className="partner-band__body">{t.partners.body}</p>
              <div className="partner-band__actions">
                <a className="button button--cream" href={InstagramAsiaLink} target="_blank" rel="noreferrer">{t.partners.button}<Arrow diagonal /></a>
                <a className="partner-band__secondary" href={InstagramLatamLink} target="_blank" rel="noreferrer">{t.partners.secondaryButton}<Arrow /></a>
                <span className="partner-band__social">{t.partners.social}</span>
              </div>
            </div>
            <div className="partner-band__orbit" aria-hidden="true"><span /><span /><span /></div>
          </div>
        </section>
      </main>

      <SiteFooter language={language} t={t} />
    </>
  )
}

export default App
