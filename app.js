(() => {
  'use strict';

  const PHONE = '+1 (647) 828-8298';
  const PHONE_LINK = '+16478288298';
  const ADDRESS = '20 West Pearce Street, Richmond Hill, ON L4B 1E3';
  const IMAGES = {
    hero: 'https://glassivo.com/cdn/shop/files/Leonardo_Phoenix_10_A_highend_twostory_luxury_residence_locate_0.jpg?v=1738379936&width=1445',
    entry: 'https://i.pinimg.com/originals/25/c3/7c/25c37cfd284973da6818b7c482b16289.jpg',
    garage: 'https://static.wixstatic.com/media/8217aa_3d3832de8c234218947fa5c2d21d4a97~mv2.webp/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Foto-Garagentor-Modern-Schwarz-Beleuchtung-20-04-2026.webp',
    install: 'https://s.yimg.com/ny/api/res/1.2/9VFN6OSCRVo0mlSqWzVNlA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTI0MDA7aD0xMzUw/https%3A/media.zenfs.com/en/aol_stacker_articles_387/8f3996d7a6bcb39694ece6404088c036',
    warmHome: 'https://lirp.cdn-website.com/db9ddc3d/dms3rep/multi/opt/University-Terrace_RKB-Construction-Studio-Trejo-Photography_All-Uses-15-1920w.png',
    entryAlt: 'https://www.baulinks.de/webplugin/2026/i/0090-novoferm-03.jpg'
  };

  const pages = {
    '/': 'home', '/index.html': 'home',
    '/about.html': 'about', '/services.html': 'services',
    '/windows.html': 'windows', '/doors.html': 'doors',
    '/garage-doors.html': 'garage', '/projects.html': 'projects',
    '/installation.html': 'installation', '/repairs.html': 'repairs',
    '/contact.html': 'contact',
    '/products.html': 'services', '/product-1.html': 'windows', '/product-2.html': 'doors',
    '/recipes.html': 'garage',
    '/recipes/classic-denver-omelette.html': 'projects',
    '/recipes/fluffy-scrambled-eggs.html': 'installation',
    '/recipes/egg-pancakes.html': 'repairs',
    '/recipes/ultimate-meringue.html': 'contact'
  };
  const legacyRedirects = {
    '/products.html': './services.html', '/product-1.html': './windows.html', '/product-2.html': './doors.html',
    '/recipes.html': './garage-doors.html',
    '/recipes/classic-denver-omelette.html': './projects.html',
    '/recipes/fluffy-scrambled-eggs.html': './installation.html',
    '/recipes/egg-pancakes.html': './repairs.html',
    '/recipes/ultimate-meringue.html': './contact.html'
  };
  const basePath = new URL('.', document.currentScript.src).pathname;
  const path = '/' + window.location.pathname.slice(basePath.length).replace(/^\/?/, '');
  if (legacyRedirects[path]) {
    window.location.replace(legacyRedirects[path]);
    return;
  }
  const page = pages[path] || 'home';
  const app = document.getElementById('app');
  if (!app) return;

  const navItems = [
    ['Home', './'], ['Windows', './windows.html'], ['Entry doors', './doors.html'],
    ['Garage doors', './garage-doors.html'], ['Services', './services.html'],
    ['About', './about.html'], ['Contact', './contact.html']
  ];

  function brand(extra = '') {
    return `<a class="brand ${extra}" href="./" aria-label="88 Windows and Doors home"><img src="./88-windows-doors-logo.svg" alt="88 Windows & Doors"></a>`;
  }
  function header() {
    return `<header class="site-header" id="top">
      <a class="skip-link" href="#main">Skip to content</a>
      ${brand('brand--header')}
      <nav class="desktop-nav" aria-label="Main navigation">${navItems.map(([label, href]) => `<a href="${href}" ${(href === './' ? path === '/' || path === '/index.html' : href === '.' + path) ? 'aria-current="page"' : ''}>${label}</a>`).join('')}<div class="desktop-menu-rating" role="note" aria-label="Sample five-star review animation, demonstration only"><span class="desktop-menu-rating__stars" aria-hidden="true">★★★★★</span><span class="desktop-menu-rating__label">SAMPLE</span></div></nav>
      <a class="header-cta" href="./contact.html">Get a quote <span aria-hidden="true">↗</span></a>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </header>
    <div class="mobile-menu" aria-hidden="true"><div class="mobile-menu__top">${brand()}<button class="menu-close" type="button" aria-label="Close menu">×</button></div><nav>${navItems.map(([label, href], i) => `<a href="${href}"><span>0${i + 1}</span>${label}<b>↗</b></a>`).join('')}</nav><section class="menu-rating-demo" aria-label="Sample five-star customer feedback animation. Demonstration only."><div class="menu-rating-demo__meta"><span>CUSTOMER FEEDBACK</span><b>DEMO ONLY</b></div><div class="menu-rating-demo__rating" aria-label="Five decorative sample stars"><span class="menu-rating-demo__rating-stars" aria-hidden="true"><i>★</i><i>★</i><i>★</i><i>★</i><i>★</i></span><b>5-STAR SAMPLE DISPLAY</b></div><div class="menu-rating-demo__window"><div class="menu-rating-demo__track"><div class="menu-rating-demo__group"><span class="menu-rating-demo__stars" aria-hidden="true">★★★★★</span><span>SAMPLE CUSTOMER REVIEW</span><i>✳</i><span>PREVIEW ANIMATION</span><i>✳</i><span class="menu-rating-demo__stars" aria-hidden="true">★★★★★</span><span>DEMO CONTENT</span><i>✳</i></div><div class="menu-rating-demo__group" aria-hidden="true"><span class="menu-rating-demo__stars">★★★★★</span><span>SAMPLE CUSTOMER REVIEW</span><i>✳</i><span>PREVIEW ANIMATION</span><i>✳</i><span class="menu-rating-demo__stars">★★★★★</span><span>DEMO CONTENT</span><i>✳</i></div></div></div><p class="menu-rating-demo__note">Sample animation only — replace with verified customer feedback before publishing.</p></section><a class="mobile-menu__phone" href="tel:${PHONE_LINK}">${PHONE} <span>↗</span></a></div>`;
  }
  function footer() {
    return `<footer class="site-footer">
      <div class="footer-main"><div class="footer-brand">${brand('brand--footer')}<p>Thoughtful windows and doors.<br>Carefully considered for your home.</p></div>
        <div class="footer-column"><span class="footer-label">Explore</span><a href="./windows.html">Windows</a><a href="./doors.html">Entry doors</a><a href="./garage-doors.html">Garage doors</a><a href="./services.html">All services</a></div>
        <div class="footer-column"><span class="footer-label">Company</span><a href="./about.html">About 88</a><a href="./projects.html">Inspiration</a><a href="./contact.html">Contact</a><a href="./installation.html">Installation</a></div>
        <div class="footer-column footer-contact"><span class="footer-label">Speak with our team</span><a class="footer-phone" href="tel:${PHONE_LINK}">${PHONE}</a><span>${ADDRESS}</span><a href="./contact.html">Plan your project ↗</a></div>
      </div>
      <div class="footer-bottom"><span>© <span data-year></span> 88 Windows & Doors</span><span>Windows · Entry doors · Garage doors</span><a href="#top">Back to top ↑</a></div>
    </footer>`;
  }
  function shell(content) {
    return `<div class="heatwave-background" data-heatwave data-colors="#eab308,#000000,#94a3b8,#d6f2ef,#94a3b8" data-source="bottom" data-tilt="8" data-spacing="1" data-spread="1" data-heat="1" data-speed="1" data-fill="0.6" data-haze="0.23" data-shimmer="0.13" data-grain="0.08" data-fade="0.18" data-opacity="1" aria-hidden="true"><canvas class="heatwave-canvas"></canvas></div><div class="scroll-progress"><span></span></div><div class="page-transition" aria-hidden="true"></div>${header()}<main id="main">${content}</main>${footer()}<a class="back-to-top" href="#top" aria-label="Back to top">↑</a>`;
  }
  function eyebrow(text, number = '') { return `<div class="eyebrow">${number ? `<span>${number}</span>` : ''}<span>${text}</span></div>`; }
  function image(src, alt, cls = '', loading = 'lazy') { return `<img class="${cls}" src="${src}" alt="${alt}" loading="${loading}" decoding="async">`; }
  function focusLensCard(src, alt, eyebrowText, title, description) {
    return `<article class="focus-lens-card reveal">
      <div class="focus-lens-card__media">
        <button class="focus-lens" type="button" data-focus-lens data-zoom="2.4" data-diameter="150" data-refraction="0.8" data-dispersion="0.42" data-softness="0.18" aria-label="${alt}. Move the pointer to magnify; click to pin the lens." aria-pressed="false" data-visible="false">
          <img class="focus-lens__photo" src="${src}" alt="${alt}" loading="lazy" decoding="async" draggable="false">
          <span class="focus-lens__glass" aria-hidden="true"><canvas class="focus-lens__canvas" hidden></canvas></span>
          <span class="focus-lens__badge" aria-hidden="true"><svg class="focus-lens__badge-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" data-pinned="false"><g class="focus-lens__icon-search"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5M8 10.5h5m-2.5-2.5v5"/></g><g class="focus-lens__icon-pin"><path d="M7 4h10M9 4v6l-4 5h14l-4-5V4m-3 11v6"/></g></svg><span>2.4×</span><span class="focus-lens__mode">LOADING</span></span>
        </button>
      </div>
      <div class="focus-lens-card__meta"><span>${eyebrowText}</span><span>DETAIL STUDY</span></div>
      <h3>${title}</h3><p>${description}</p>
    </article>`;
  }
  function arrowLink(label, href, dark = false) { return `<a class="text-link ${dark ? 'text-link--light' : ''}" href="${href}">${label}<span aria-hidden="true">↗</span></a>`; }
  function serviceCard({num, title, desc, href, img, alt}) {
    return `<article class="service-card reveal"><a class="service-card__image" href="${href}">${image(img, alt)}<span class="image-arrow">↗</span></a><div class="service-card__body"><span class="card-number">${num}</span><div><h3><a href="${href}">${title}</a></h3><p>${desc}</p>${arrowLink('Explore service', href)}</div></div></article>`;
  }
  function quoteBand(title = 'Ready to rethink your windows or doors?') {
    return `<section class="quote-band"><div class="quote-band__inner reveal"><div>${eyebrow('Start with a conversation')}<h2>${title}</h2><p>Tell us a little about your project. We’ll help you work out the next step.</p></div><a class="round-cta" href="./contact.html" aria-label="Request a quote">Request<br>a quote <span>↗</span></a></div></section>`;
  }
  function featureList(items) {
    return `<div class="feature-list">${items.map((item, i) => `<div class="feature-row reveal"><span>0${i + 1}</span><h3>${item[0]}</h3><p>${item[1]}</p></div>`).join('')}</div>`;
  }
  function faq(items) {
    return `<section class="faq-section section"><div class="section-heading reveal">${eyebrow('Good to know')}<h2>Questions, <em>answered.</em></h2></div><div class="faq-list">${items.map((item, i) => `<details class="faq-item reveal"><summary><span>0${i + 1}</span><b>${item[0]}</b><i>+</i></summary><div class="faq-answer"><p>${item[1]}</p></div></details>`).join('')}</div></section>`;
  }

  function home() {
    return `<section class="scroll-expand scroll-expand--home" data-scroll-expand data-start-width="62" data-start-height="62" data-start-radius="24" data-end-radius="0" data-media-zoom="1.35" data-scroll-distance="1.2" data-hold-distance="0.35" data-smoothing="0.1" data-overlay-scrim="0.54" aria-label="88 Windows and Doors introduction">
      <div class="scroll-expand__track">
        <div class="scroll-expand__stage">
          <div class="scroll-expand__frame">
            <img class="scroll-expand__media" src="https://crescentglass.ca/wp-content/uploads/2026/04/male-window-installer-in-gray-overalls-is-adjusting-a-window-frame-with-a-level-tool-ensuring-proper-alignment-and-fit-showcasing-craftsmanship-in-a-bright-interior-space-free-photo.jpg" alt="Window installer carefully checking the alignment of a window frame with a level" fetchpriority="high" decoding="async">
            <div class="scroll-expand__scrim"></div>
            <div class="scroll-expand__overlay">
              <div class="eyebrow">88 WINDOWS &amp; DOORS / BUILT AROUND THE DETAILS</div>
              <h2>Open up to<br><em>better living.</em></h2>
              <p>Considered windows, entry doors and garage doors — with careful attention from the first measure to the final fit.</p>
              <a class="button button--gold" href="./contact.html">Start a project <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <h1 class="scroll-expand__title">Craftsmanship in every<br><em>opening.</em></h1>
          <div class="scroll-expand__topline"><span>88 WINDOWS &amp; DOORS</span><span>WINDOWS · ENTRY DOORS · GARAGE DOORS</span></div>
          <div class="scroll-expand__hint">SCROLL TO OPEN THE VIEW <b aria-hidden="true">↓</b></div>
        </div>
      </div>
    </section>
    <section class="intro-section section"><div class="intro-side reveal">${eyebrow('The 88 approach', '01')}<span class="vertical-note">DESIGNED AROUND YOUR OPENING</span></div><div class="intro-copy reveal"><h2>Every opening shapes the way a home <em>feels.</em></h2><p>Natural light. A quieter room. A welcoming entrance. The right window or door does more than complete a facade — it changes how you experience the space every day.</p>${arrowLink('Get to know 88', './about.html')}</div><div class="intro-mark" aria-hidden="true">88</div></section>
    <section class="services-section section section--dark"><div class="section-heading section-heading--split reveal">${eyebrow('What we work with', '02')}<div><h2>Made for the way<br>you <em>live.</em></h2><p>Explore the details, styles and practical options that make an opening feel right.</p></div></div>
      <div class="services-grid">${serviceCard({num:'01',title:'Windows',desc:'Bring in the light with window styles selected around your home, your needs and your architecture.',href:'./windows.html',img:IMAGES.hero,alt:'Contemporary home with broad black-framed windows'})}${serviceCard({num:'02',title:'Entry doors',desc:'Create a considered first impression with an entrance that feels secure, welcoming and distinctly yours.',href:'./doors.html',img:IMAGES.entry,alt:'Contemporary black entry door with glass sidelights'})}${serviceCard({num:'03',title:'Garage doors',desc:'A practical part of your home’s exterior, with styles and options that bring the whole facade together.',href:'./garage-doors.html',img:IMAGES.garage,alt:'Modern dark sectional garage door'})}</div>
    </section>
    <section class="manifesto-section"><div class="manifesto-image reveal">${image(IMAGES.warmHome,'Contemporary home with large dark-framed windows','parallax-image')}</div><div class="manifesto-copy reveal">${eyebrow('The details matter', '03')}<h2>Good design.<br><em>Solid choices.</em></h2><p>From the first conversation to the finishing details, a window or door project is a series of decisions. We make space for those decisions, so you can choose with confidence.</p>${arrowLink('See our services', './services.html', true)}</div></section>
    <section class="process-section section"><div class="section-heading reveal">${eyebrow('A clear way forward', '04')}<h2>From first thought<br>to <em>finished detail.</em></h2></div><div class="process-grid">${[['01','Talk it through','Share what you’re looking to change, what matters to you and the space you’re working with.'],['02','Explore the options','Compare styles, configurations and practical considerations before making a decision.'],['03','Plan the next step','Discuss measuring, product selection and installation details for your project.']].map(x=>`<article class="process-card reveal"><span>${x[0]}</span><div class="process-line"></div><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div></section>
    <section class="gallery-tease section section--mist"><div class="gallery-heading reveal">${eyebrow('Materials & atmosphere', '05')}<h2>Find the look<br>that feels <em>like home.</em></h2><p>Explore a few architectural directions for windows, entry doors and garage doors. Images are illustrative inspiration, not a record of 88 project installations.</p></div><div class="gallery-grid"><a class="gallery-item gallery-item--large reveal" href="./windows.html">${image(IMAGES.warmHome,'Expansive glazing on a contemporary home')}<span>01 / Windows</span></a><a class="gallery-item reveal" href="./doors.html">${image(IMAGES.entryAlt,'Modern dark front door in a stone entrance')}<span>02 / Entry doors</span></a><a class="gallery-item reveal" href="./garage-doors.html">${image(IMAGES.garage,'Modern black garage door')}<span>03 / Garage doors</span></a></div>${arrowLink('Explore inspiration', './projects.html')}</section>
    <section class="focus-lens-home section section--dark"><div class="focus-lens-home__copy reveal">${eyebrow('Interactive detail viewer / WebGL2','06')}<h2>Notice the<br><em>difference.</em></h2><p>Explore a window composition up close. Move your pointer across the image, click to pin the magnifier, or use the arrow keys to inspect the frame and glazing.</p>${arrowLink('Explore all details','./projects.html',true)}</div><div class="focus-lens-home__viewer">${focusLensCard('./assets/focus-lens/window-detail.svg','Architectural study of a dark aluminium window frame with glass, mullions and landscape reflections','WINDOW DETAIL','Frame and glazing','A closer look at a dark frame, glass and reflected landscape.')}</div></section>
    <section class="service-strip"><div class="service-strip__track"><span>WINDOWS</span><i>✳</i><span>ENTRY DOORS</span><i>✳</i><span>GARAGE DOORS</span><i>✳</i><span>INSTALLATION</span><i>✳</i><span>WINDOWS</span><i>✳</i><span>ENTRY DOORS</span><i>✳</i></div></section>
    ${quoteBand('Let’s make your next opening a good one.')}
    ${faq([['Can I explore styles before requesting a quote?','Absolutely. Start with the Windows, Entry Doors and Garage Doors sections to explore general styles and considerations. Product availability and exact configurations should be confirmed with the 88 team.'],['Do you work on residential projects?','The website is designed around residential windows, entry doors and garage doors. Contact the team to discuss the type and location of your project.'],['Where can I speak with someone?','Call 88 Windows & Doors at '+PHONE+' or use the contact page to prepare your project details.']])}`;
  }
  function about() {
    return `<section class="page-hero page-hero--about"><div class="page-hero__image" style="--hero-image:url('${IMAGES.warmHome}')"></div><div class="page-hero__content">${eyebrow('About 88')}<h1>Spaces start<br>with the <em>details.</em></h1><p>Windows and doors are part of the architecture — and part of everyday life.</p></div></section>
      <section class="editorial section"><div class="editorial-aside">${eyebrow('Our perspective','01')}<span>88 / WINDOWS & DOORS</span></div><div class="editorial-main reveal"><h2>A thoughtful opening can change the character of a <em>home.</em></h2><p>At 88 Windows & Doors, we focus on the elements that connect a home to the world outside: windows that shape the light, doors that welcome you in, and garage doors that complete the exterior.</p><p>Every property is different. Style, dimensions, function, comfort and budget all play a role in choosing the right solution. Our aim is to help make those decisions clearer.</p></div></section>
      <section class="about-photo-band"><div class="about-photo reveal">${image(IMAGES.entry,'Black front door set in a warm architectural entry','parallax-image')}</div><div class="about-photo-copy reveal">${eyebrow('A considered approach','02')}<h2>Designed to fit.<br><em>Made to belong.</em></h2><p>Whether you are updating one opening or planning a larger improvement, start with the way you want the space to look and work.</p>${arrowLink('Explore services','./services.html',true)}</div></section>
      <section class="values-section section"><div class="section-heading reveal">${eyebrow('What guides the choice','03')}<h2>Three things to<br>keep in <em>focus.</em></h2></div>${featureList([['The right fit','Dimensions, operation and the specific needs of the opening come first.'],['A look that belongs','Choose a style and finish that complements your home rather than competing with it.'],['Details that perform','Consider comfort, durability, security and maintenance alongside appearance.']])}</section>${quoteBand('Have a project in mind? Let’s talk.')}`;
  }
  function services() {
    return `<section class="page-hero page-hero--simple"><div class="page-hero__content">${eyebrow('Services / 01')}<h1>Openings,<br><em>considered.</em></h1><p>Explore the main areas of 88 Windows & Doors — and find a starting point for your project.</p></div><div class="page-hero__side-note">WINDOWS<br>ENTRY DOORS<br>GARAGE DOORS</div></section>
      <section class="section service-directory"><div class="section-heading reveal">${eyebrow('Explore the range','02')}<h2>Choose your<br><em>starting point.</em></h2></div><div class="directory-grid">${serviceCard({num:'01',title:'Windows',desc:'Window styles and configurations for light, views and everyday function.',href:'./windows.html',img:IMAGES.hero,alt:'Contemporary black-framed windows'})}${serviceCard({num:'02',title:'Entry doors',desc:'A strong first impression, with style and practical details in balance.',href:'./doors.html',img:IMAGES.entry,alt:'Modern black entrance door'})}${serviceCard({num:'03',title:'Garage doors',desc:'Exterior style, access and practical options for your garage.',href:'./garage-doors.html',img:IMAGES.garage,alt:'Black sectional garage door'})}</div></section>
      <section class="split-feature section section--mist"><div class="split-feature__image reveal">${image(IMAGES.install,'Installer checking a window frame during installation')}</div><div class="split-feature__copy reveal">${eyebrow('Care beyond selection','03')}<h2>Support for the<br><em>next step.</em></h2><p>Product selection is only one part of a successful project. Planning, measuring, installation and ongoing upkeep all deserve attention.</p><div class="link-stack">${arrowLink('Installation information','./installation.html')}${arrowLink('Repair and service','./repairs.html')}</div></div></section>${quoteBand('Not sure where to begin?')}`;
  }
  function detailHero(label, title, desc, src, alt) {
    return `<section class="detail-hero"><div class="detail-hero__copy">${eyebrow(label)}<h1>${title}</h1><p>${desc}</p><a class="button button--dark" href="./contact.html">Discuss your project <span>↗</span></a></div><div class="detail-hero__photo reveal">${image(src,alt,'parallax-image','eager')}</div></section>`;
  }
  function windows() {
    return `${detailHero('Windows / 01','Bring the outside in.','Window styles that frame the view, invite in natural light and work with the way you use your home.',IMAGES.hero,'Contemporary residence with expansive dark-framed windows')}
      <section class="section"><div class="section-heading section-heading--split reveal">${eyebrow('Window styles','02')}<div><h2>One opening.<br><em>Many possibilities.</em></h2><p>Explore common window styles and the role each can play in a home. Exact sizing, configurations and availability should be confirmed for your project.</p></div></div><div class="style-grid">${[['Casement','Hinged windows that open outward for ventilation and a clear view.'],['Awning','Hinged at the top, often used where airflow is needed with a little shelter from light rain.'],['Picture','Fixed glazing designed to make the most of a view and natural light.'],['Slider','A practical horizontal opening that moves along a track.'],['Bay & bow','Multi-panel arrangements that project outward and create a wider view.'],['Custom shapes','Special shapes and combinations that work with distinctive architecture.']].map((x,i)=>`<article class="style-card reveal"><span>0${i+1}</span><div class="window-diagram window-diagram--${i+1}"><i></i><i></i><i></i><i></i></div><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div></section>
      <section class="dark-feature"><div class="dark-feature__photo reveal">${image(IMAGES.warmHome,'Large black framed windows in a modern home')}</div><div class="dark-feature__copy reveal">${eyebrow('A detail worth considering','03')}<h2>Frame the view.<br><em>Find your finish.</em></h2><p>Frame colour, glazing, grille patterns and hardware all influence the finished look. Consider how the window will sit alongside the exterior materials and interior palette.</p>${arrowLink('Ask about window options','./contact.html',true)}</div></section>
      ${faq([['Which window style is right for my room?','It depends on the opening, ventilation needs, view, access and the look you want. A project discussion can help narrow down suitable options.'],['Can I choose a dark or black frame?','Dark frames are a popular architectural choice. Colour availability depends on the product range and configuration.'],['Can several window styles be combined?','Many projects combine fixed and operable windows. The appropriate configuration depends on dimensions, structure and product specifications.']])}${quoteBand('Let’s find the right window for your space.')}`;
  }
  function doors() {
    return `${detailHero('Entry doors / 01','Make an entrance.','The front door is one of the first things you notice — and one of the things you use every day.',IMAGES.entry,'Minimal black entry door with full height sidelights')}
      <section class="section"><div class="section-heading section-heading--split reveal">${eyebrow('Door considerations','02')}<div><h2>Good looks.<br><em>Everyday function.</em></h2><p>Think about the full entrance: the door slab, frame, glass, hardware, sidelights and the way everything works together.</p></div></div><div class="door-options"><article class="door-option reveal">${image(IMAGES.entry,'Contemporary black front door')}<div><span>01 / Contemporary</span><h3>Clean lines</h3><p>Minimal detailing and a confident finish for a modern exterior.</p></div></article><article class="door-option reveal">${image(IMAGES.entryAlt,'Black entry door with glazing and sidelights')}<div><span>02 / Light-filled</span><h3>Glass details</h3><p>Glazing and sidelights can bring daylight into the entrance while adding visual character.</p></div></article></div></section>
      <section class="section section--dark door-details"><div class="section-heading reveal">${eyebrow('A closer look','03')}<h2>The little things<br>make the <em>difference.</em></h2></div>${featureList([['Style and proportion','Choose a door design that feels balanced with the architecture and the size of the opening.'],['Glass and privacy','Consider clear, textured or privacy glazing depending on the entrance and its surroundings.'],['Hardware and security','Handles, locks, hinges and frame details all contribute to everyday function.']])}</section>
      ${faq([['Can I customize an entry door?','Many door systems offer choices in panel style, glass, colour and hardware. The actual options vary by supplier and product.'],['Can I include glass beside the door?','Sidelights and transoms can be considered where the opening and structure allow. Measurements and configuration need to be confirmed.'],['How do I start?','Share a photo of your existing entrance and a brief description of what you want to change when you contact the team.']])}${quoteBand('Let’s give your entrance a new point of view.')}`;
  }
  function garage() {
    return `${detailHero('Garage doors / 01','A better finish<br>from the outside.','A garage door is a major part of the facade. Choose a look that complements the home and a setup that suits how you use the space.',IMAGES.garage,'Contemporary dark sectional garage door on a modern home')}
      <section class="garage-animation-section section section--dark" aria-labelledby="garage-motion-title">
        <div class="garage-motion-layout">
          <div class="garage-motion-copy reveal">
            ${eyebrow('See how it works','02')}
            <h2 id="garage-motion-title">A smooth lift.<br><em>Section by section.</em></h2>
            <p>Watch a sectional overhead door rise in distinct stop-frame stages, bend into the overhead track, then slide back to clear the opening.</p>
            <div class="garage-motion-controls">
              <button class="button button--light" type="button" data-garage-play>Play opening sequence <span aria-hidden="true">↗</span></button>
              <button class="garage-motion-reset" type="button" data-garage-reset>Reset door</button>
            </div>
            <p class="garage-motion-status" data-garage-status role="status" aria-live="polite">Door closed — ready for the opening sequence.</p>
          </div>
          <div class="garage-motion-demo reveal" data-garage-scene data-frame="0" aria-label="Interactive demonstration of a sectional garage door opening">
            <div class="garage-motion-demo__topline"><span>SECTIONAL OVERHEAD DOOR</span><span data-garage-frame-label>FRAME 01 / 06</span></div>
            <div class="garage-motion-stage">
              <div class="garage-motion-wall" aria-hidden="true"></div>
              <div class="garage-motion-overhead-track" aria-hidden="true"><i></i><i></i></div>
              <div class="garage-motion-opening">
                <div class="garage-motion-interior" aria-hidden="true"><span>DAYLIGHT</span><i></i><i></i><i></i></div>
                <div class="garage-motion-door" aria-hidden="true">
                  ${[0,1,2,3].map(i=>`<div class="garage-motion-panel" data-panel="${i}" style="--panel-index:${i}"><span class="garage-motion-panel__face"><i></i><i></i><i></i></span><b>88</b></div>`).join('')}
                </div>
              </div>
              <div class="garage-motion-side-track garage-motion-side-track--left" aria-hidden="true"></div>
              <div class="garage-motion-side-track garage-motion-side-track--right" aria-hidden="true"></div>
              <div class="garage-motion-floor" aria-hidden="true"></div>
              <div class="garage-motion-marker garage-motion-marker--left" aria-hidden="true">LIFT</div>
              <div class="garage-motion-marker garage-motion-marker--right" aria-hidden="true">SLIDE</div>
            </div>
            <div class="garage-motion-timeline" aria-label="Stop-frame controls">
              ${['Closed','Lift','Bend','Rise','Fold','Open'].map((label,i)=>`<button type="button" data-garage-jump="${i}" class="${i===0?'is-active':''}" aria-pressed="${i===0?'true':'false'}" aria-label="Show stop frame ${i+1}: ${label}"><span>0${i+1}</span><b>${label}</b></button>`).join('')}
            </div>
            <p class="garage-motion-caption">STOP-FRAME SEQUENCE / PANEL LIFT → TRACK BEND → OVERHEAD SLIDE</p>
          </div>
        </div>
      </section>
      <section class="section"><div class="section-heading section-heading--split reveal">${eyebrow('Garage door options','03')}<div><h2>Part of the home.<br><em>Not an afterthought.</em></h2><p>Panel design, colour, windows, insulation and opener choices all shape the finished result.</p></div></div><div class="garage-points">${[['Panel style','Explore contemporary and traditional panel profiles that suit the architecture.'],['Window options','Add daylight and visual detail with available garage door window configurations.'],['Insulation','Ask about insulated door options and the performance details for the specific model.'],['Openers & hardware','Consider access, operation, remote controls and the hardware needed for everyday use.']].map((x,i)=>`<article class="garage-point reveal"><span>0${i+1}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div><b>↗</b></article>`).join('')}</div></section>
      <section class="garage-wide"><div class="garage-wide__image reveal">${image(IMAGES.garage,'Black sectional garage door across a contemporary house')}</div><div class="garage-wide__caption"><span>FORM / FUNCTION / FINISH</span><span>GARAGE DOORS — 88</span></div></section>
      ${faq([['Can a garage door be made to fit a specific opening?','Custom sizing may be possible depending on the product and manufacturer. The opening should be measured and checked before a specification is confirmed.'],['Are insulated garage doors available?','Insulated options exist across many garage door ranges. Ask the 88 team to confirm the available construction and performance details.'],['Can I add windows to a garage door?','Some models offer window inserts and decorative options. Availability depends on the selected door design.']])}${quoteBand('Upgrade the opening that takes up the most space.')}`;
  }
  function projects() {
    return `<section class="page-hero page-hero--simple"><div class="page-hero__content">${eyebrow('Inspiration / 01')}<h1>See the home<br>in a <em>new light.</em></h1><p>Explore architectural inspiration for window, entry door and garage door choices.</p></div><div class="page-hero__side-note">A VISUAL GUIDE<br>TO THE DETAILS</div></section>
      <section class="section inspiration-page"><div class="inspiration-note reveal"><span>01 — IMPORTANT NOTE</span><p>The photographs on this page are illustrative reference imagery from external sources. They are not represented as completed 88 Windows & Doors customer projects.</p></div><div class="inspiration-grid"><figure class="inspiration-card inspiration-card--wide reveal">${image(IMAGES.warmHome,'Modern home exterior with large black-framed glass windows')}<figcaption><span>01 / Architectural glazing</span><b>More light, a wider view</b></figcaption></figure><figure class="inspiration-card reveal">${image(IMAGES.entry,'Modern black entrance door with sidelights')}<figcaption><span>02 / Entry design</span><b>A confident welcome</b></figcaption></figure><figure class="inspiration-card reveal">${image(IMAGES.garage,'Contemporary dark garage door')}<figcaption><span>03 / Garage facade</span><b>A seamless exterior</b></figcaption></figure><figure class="inspiration-card inspiration-card--wide reveal">${image(IMAGES.hero,'Modern residence with expansive windows')}<figcaption><span>04 / Window walls</span><b>Bring the outside in</b></figcaption></figure></div></section>
      <section class="focus-lens-section section" aria-labelledby="focus-lens-title"><div class="focus-lens-section__heading"><div>${eyebrow('Interactive detail viewer / WebGL2','02')}<p>Move your pointer over each image to magnify its details. Click to pin the glass in place, then use the arrow keys to inspect another area.</p></div><h2 id="focus-lens-title">Look a little <em>closer.</em></h2></div><div class="focus-lens-grid">${focusLensCard('./assets/focus-lens/window-detail.svg','Architectural study of a dark aluminium window frame with glass, mullions and landscape reflections','01 / Windows','Frame and glazing','Explore the proportions, frame depth and reflections of a contemporary window composition.')}${focusLensCard('./assets/focus-lens/entry-detail.svg','Architectural study of a dark entry door, sidelight glass and metal handle','02 / Entry doors','A closer entrance','Inspect the door slab, sidelight, hardware and surrounding architectural finish.')}${focusLensCard('./assets/focus-lens/garage-detail.svg','Architectural study of a charcoal sectional garage door with horizontal panels and vision windows','03 / Garage doors','Panel by panel','Magnify the horizontal sections, top windows and dark metal finish of a sectional door.')}</div><div class="focus-lens-instructions"><span>Hover / move to explore</span><span>Click to pin or release</span><span>Arrow keys to reposition</span><span>Esc to release</span></div></section>${quoteBand('Found a direction you like? Let’s discuss it.')}`;
  }
  function installation() {
    return `${detailHero('Installation / 01','Fit is everything.','A strong result starts with careful planning and attention to the details around the opening.',IMAGES.install,'Window installer checking a frame with a spirit level')}
      <section class="section"><div class="section-heading reveal">${eyebrow('The process','02')}<h2>Clear steps.<br><em>Careful details.</em></h2><p class="section-lead">Every project is different. These are the core considerations to discuss before work begins.</p></div><div class="install-timeline">${[['01','Understand the opening','Review the existing opening, surrounding materials, dimensions and what you want to improve.'],['02','Confirm the specification','Discuss the selected product, configuration, finish, glass and hardware details.'],['03','Plan the installation','Confirm site access, preparation, timing and how the work area will be protected.'],['04','Review the finish','Check operation, alignment, sealing and finishing details once the work is complete.']].map(x=>`<article class="timeline-item reveal"><span>${x[0]}</span><div><h3>${x[1]}</h3><p>${x[2]}</p></div></article>`).join('')}</div></section>
      <section class="installation-note"><div class="installation-note__image reveal">${image(IMAGES.warmHome,'Bright interior with dark-framed windows')}</div><div class="installation-note__copy reveal">${eyebrow('Before the visit','03')}<h2>A little preparation<br>goes a <em>long way.</em></h2><p>Photos of the existing opening, approximate dimensions and a note about what you want to achieve can make the first conversation more useful.</p>${arrowLink('Talk about your project','./contact.html',true)}</div></section>${quoteBand('Have an opening ready for an upgrade?')}`;
  }
  function repairs() {
    return `${detailHero('Repairs & service / 01','Restore the way<br>it <em>works.</em>','A sticking door, a window that will not close properly or a garage door that needs attention can affect everyday comfort and access.',IMAGES.entryAlt,'Modern entrance showing door and frame details')}
      <section class="section"><div class="section-heading reveal">${eyebrow('What to look at','02')}<h2>Start with the<br><em>symptoms.</em></h2><p class="section-lead">Describe what is happening and where. A clear description helps determine the best next step.</p></div><div class="repair-grid">${[['Window operation','A sash that sticks, will not stay open or is difficult to lock.'],['Seals & drafts','Noticeable air movement, moisture or signs that a seal may have failed.'],['Entry door alignment','A door that rubs, will not latch smoothly or has hardware concerns.'],['Garage door operation','Unusual movement, opener issues or a door that does not open and close as expected.']].map((x,i)=>`<article class="repair-card reveal"><span>0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join('')}</div><p class="safety-note">For safety, do not attempt to adjust garage door springs, cables or other high-tension components yourself. Contact a qualified service professional.</p></section>${quoteBand('Tell us what needs attention.')}`;
  }
  function contact() {
    return `<section class="contact-hero"><div class="contact-hero__copy">${eyebrow('Contact / 01')}<h1>Let’s talk<br>about your <em>project.</em></h1><p>Share what you are planning, what you need help with, or which opening you are looking to update.</p></div><div class="contact-hero__photo">${image(IMAGES.hero,'Contemporary house with large windows')}</div></section>
      <section class="contact-section section"><div class="contact-details reveal"><span class="eyebrow">Reach 88 Windows & Doors</span><a class="contact-number" href="tel:${PHONE_LINK}">${PHONE}</a><span class="contact-label">Showroom / pickup location listed publicly</span><p>${ADDRESS}</p><div class="contact-divider"></div><span class="contact-label">Website</span><a href="https://88windowsanddoors.ca/" target="_blank" rel="noreferrer">88windowsanddoors.ca ↗</a><p class="contact-disclaimer">Please confirm current availability and visit arrangements by phone before travelling.</p></div>
      <div class="contact-form-wrap reveal"><span class="eyebrow">A few project details</span><h2>What are you<br>looking to <em>change?</em></h2><form class="project-form" id="project-form"><label>Your name<input name="name" autocomplete="name" required placeholder="Name"></label><label>Phone or email<input name="reply" autocomplete="email" required placeholder="How can we reach you?"></label><label>I'm interested in<select name="interest"><option>Windows</option><option>Entry doors</option><option>Garage doors</option><option>Installation</option><option>Repair or service</option><option>Not sure yet</option></select></label><label>Tell us about the project<textarea name="details" rows="4" placeholder="A few details about the opening, location or timing..."></textarea></label><button class="button button--dark" type="submit">Prepare enquiry <span>↗</span></button><p class="form-note" role="status" aria-live="polite">This preview form does not send data. It will prepare a message for you to review and send in your email app.</p></form></div></section>`;
  }

  const content = ({home,about,services,windows,doors,garage,projects,installation,repairs,contact})[page]();
  const pageTitle = ({home:'88 Windows & Doors | Windows, Entry Doors & Garage Doors',about:'About 88 | 88 Windows & Doors',services:'Services | 88 Windows & Doors',windows:'Windows | 88 Windows & Doors',doors:'Entry Doors | 88 Windows & Doors',garage:'Garage Doors | 88 Windows & Doors',projects:'Inspiration | 88 Windows & Doors',installation:'Installation | 88 Windows & Doors',repairs:'Repairs & Service | 88 Windows & Doors',contact:'Contact | 88 Windows & Doors'})[page];
  document.title = pageTitle;
  document.body.classList.add('is-loading');
  app.innerHTML = shell(content);

  // Supplied liquid-glass structure: visual layers are added inside each action
  // control without changing the label, destination, accessibility, or handlers.
  const liquidGlassSelector = '.button,.header-cta,.menu-toggle,.menu-close,.round-cta,.back-to-top,.est88 button,.garage-motion-reset,.garage-motion-timeline button';
  const liquidGlassLayers = '<span class="glass-filter" aria-hidden="true"></span><span class="glass-overlay" aria-hidden="true"></span><span class="glass-specular" aria-hidden="true"></span>';
  const decorateLiquidGlass = root => {
    root.querySelectorAll(liquidGlassSelector).forEach(control => {
      control.classList.add('liquid-glass-control');
      if (!control.querySelector(':scope > .glass-filter')) control.insertAdjacentHTML('afterbegin', liquidGlassLayers);
    });
  };
  decorateLiquidGlass(app);
  app.insertAdjacentHTML('beforeend', '<svg class="liquid-glass-svg" aria-hidden="true" focusable="false"><filter id="lg-dist" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="92" result="noise"/><feGaussianBlur in="noise" stdDeviation="2" result="blurred"/><feDisplacementMap in="SourceGraphic" in2="blurred" scale="70" xChannelSelector="R" yChannelSelector="G"/></filter></svg>');

  // Mount the WebGL visual effects after the page markup exists.
  window.Heatwave?.mountAll(app);
  window.ScrollExpand?.mountAll(app);
  // Mount the reusable FocusLens component after this static page has been rendered.
  window.FocusLens?.mountAll(app);

  // Reliable branded intro. The loader is static HTML, so it appears before
  // app.js runs and never gets skipped on repeat visits in the same tab.
  const loader = document.getElementById('site-preloader');
  const progress = loader?.querySelector('[data-progress]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const runIntro = () => {
    if (!loader) {
      document.body.classList.remove('is-loading');
      document.body.classList.add('page-ready');
      return;
    }

    const startedAt = performance.now();
    const minimumVisibleMs = reduceMotion ? 850 : 1750;
    const maxAssetWaitMs = 1350;
    let assetReady = false;
    const hero = document.querySelector('.scroll-expand__media, .hero-photo');
    const imageReady = new Promise(resolve => {
      if (!hero) { resolve(); return; }
      const settle = () => resolve();
      if (hero.tagName === 'IMG') {
        if (hero.complete) { settle(); return; }
        hero.addEventListener('load', settle, { once: true });
        hero.addEventListener('error', settle, { once: true }); // external failures must never trap the loader
        return;
      }
      const background = getComputedStyle(hero).backgroundImage;
      const match = background.match(/url\(["']?(.*?)["']?\)/);
      if (!match || !match[1]) { settle(); return; }
      const image = new Image();
      image.onload = settle;
      image.onerror = settle;
      image.src = match[1];
      if (image.complete) settle();
    });
    const fontsReady = document.fonts?.ready ? Promise.resolve(document.fonts.ready).catch(() => {}) : Promise.resolve();
    const assetWait = Promise.race([
      Promise.all([imageReady, fontsReady]),
      new Promise(resolve => window.setTimeout(resolve, maxAssetWaitMs))
    ]).then(() => { assetReady = true; });

    const tick = (now) => {
      const elapsed = now - startedAt;
      const target = assetReady ? 100 : Math.min(92, Math.round(elapsed / minimumVisibleMs * 92));
      if (progress) progress.textContent = String(target).padStart(2, '0');
      if (elapsed < minimumVisibleMs || !assetReady) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);

    Promise.all([assetWait, new Promise(resolve => window.setTimeout(resolve, minimumVisibleMs))]).then(() => {
      if (progress) progress.textContent = '100';
      window.setTimeout(() => {
        loader.classList.add('is-done');
        loader.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-loading');
        document.body.classList.add('page-ready');
      }, reduceMotion ? 0 : 180);
    });

    // Fail-open guard: a script interruption must never leave the screen stuck.
    window.setTimeout(() => {
      if (!loader.classList.contains('is-done')) {
        loader.classList.add('is-done');
        loader.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('is-loading');
        document.body.classList.add('page-ready');
      }
    }, 5200);
  };
  runIntro();

  // Responsive navigation.
  const menu = document.querySelector('.mobile-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const menuClose = document.querySelector('.menu-close');
  const setMenu = (open) => {
    menu?.classList.toggle('is-open', open);
    menu?.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  };
  menuToggle?.addEventListener('click', () => setMenu(true));
  menuClose?.addEventListener('click', () => setMenu(false));
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Reveal-on-view: authored content blocks plus individual headings, copy and media.
  // Nested items inside an existing .reveal block inherit that block's single reveal.
  const autoRevealSelector = 'main h1, main h2, main h3, main h4, main p, main figure, main article, main li, main img, main a, main button, main label, main input, main select, main textarea, main details, main summary, footer .footer-brand, footer .footer-column, footer .footer-bottom';
  document.querySelectorAll(autoRevealSelector).forEach(node => {
    if (node.closest('.reveal') || node.closest('.hero') || node.closest('.scroll-expand') || node.matches('.hero-title span')) return;
    node.classList.add('reveal', 'reveal--auto');
  });
  const revealNodes = document.querySelectorAll('.reveal');
  const revealGroups = new Map();
  revealNodes.forEach(node => {
    const parent = node.parentElement;
    if (!parent) return;
    if (!revealGroups.has(parent)) revealGroups.set(parent, []);
    revealGroups.get(parent).push(node);
  });
  revealGroups.forEach(group => group.forEach((node, index) => {
    node.style.setProperty('--reveal-delay', `${Math.min(index * 75, 300)}ms`);
  }));
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:.10, rootMargin:'0px 0px -38px 0px'});
    revealNodes.forEach(node => observer.observe(node));
  } else revealNodes.forEach(node => node.classList.add('is-visible'));

  // Stop-frame garage door demonstration. Each frame pauses briefly before the next panel moves.
  const garageScene = document.querySelector('[data-garage-scene]');
  if (garageScene) {
    const playButton = document.querySelector('[data-garage-play]');
    const resetButton = document.querySelector('[data-garage-reset]');
    const status = document.querySelector('[data-garage-status]');
    const frameLabel = garageScene.querySelector('[data-garage-frame-label]');
    const frameButtons = [...garageScene.querySelectorAll('[data-garage-jump]')];
    const frameMessages = [
      'Door closed — ready for the opening sequence.',
      'Stop 02 — the top section starts lifting.',
      'Stop 03 — the leading section approaches the curved track.',
      'Stop 04 — the next panels rise in sequence.',
      'Stop 05 — the panels fold into the overhead path.',
      'Door open — the panels are parked overhead.'
    ];
    let garageTimers = [];
    let garageRunId = 0;
    let garageAutoPlayed = false;
    let garageAutoTimer = null;
    const clearGarageTimers = () => { garageTimers.forEach(timer => window.clearTimeout(timer)); garageTimers = []; };
    const clearGarageAutoTimer = () => { if (garageAutoTimer !== null) { window.clearTimeout(garageAutoTimer); garageAutoTimer = null; } };
    const setGarageFrame = frame => {
      const safeFrame = Math.max(0, Math.min(5, Number(frame) || 0));
      garageScene.dataset.frame = String(safeFrame);
      if (frameLabel) frameLabel.textContent = `FRAME ${String(safeFrame + 1).padStart(2, '0')} / 06`;
      if (status) status.textContent = frameMessages[safeFrame];
      frameButtons.forEach((button, index) => {
        button.classList.toggle('is-active', index === safeFrame);
        button.classList.toggle('is-complete', index < safeFrame);
        button.setAttribute('aria-pressed', String(index === safeFrame));
      });
      if (playButton) playButton.innerHTML = liquidGlassLayers + (safeFrame === 5 ? 'Replay opening <span aria-hidden="true">↻</span>' : safeFrame === 0 ? 'Play opening sequence <span aria-hidden="true">↗</span>' : 'Replay sequence <span aria-hidden="true">↻</span>');
    };
    const playGarageSequence = (manual = false) => {
      if (manual) { garageAutoPlayed = true; clearGarageAutoTimer(); }
      clearGarageTimers();
      const thisRun = ++garageRunId;
      setGarageFrame(0);
      if (reduceMotion) { setGarageFrame(5); return; }
      [1,2,3,4,5].forEach((frame, index) => {
        garageTimers.push(window.setTimeout(() => {
          if (thisRun === garageRunId) setGarageFrame(frame);
        }, 480 * (index + 1)));
      });
    };
    playButton?.addEventListener('click', () => playGarageSequence(true));
    resetButton?.addEventListener('click', () => {
      clearGarageAutoTimer(); clearGarageTimers(); garageRunId++; garageAutoPlayed = true; setGarageFrame(0);
    });
    frameButtons.forEach(button => button.addEventListener('click', () => {
      clearGarageAutoTimer(); clearGarageTimers(); garageRunId++; garageAutoPlayed = true; setGarageFrame(Number(button.dataset.garageJump));
    }));
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const garageObserver = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting) && !garageAutoPlayed) {
          garageAutoPlayed = true;
          garageAutoTimer = window.setTimeout(() => { garageAutoTimer = null; playGarageSequence(false); }, 420);
          garageObserver.disconnect();
        }
      }, {threshold:.25, rootMargin:'0px 0px -35px 0px'});
      garageObserver.observe(garageScene);
    }
  }

  // Scroll progress, sticky header tone, and back-to-top visibility.
  const progressBar = document.querySelector('.scroll-progress span');
  const topButton = document.querySelector('.back-to-top');
  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) progressBar.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
      document.querySelector('.site-header')?.classList.toggle('is-scrolled', window.scrollY > 40);
      topButton?.classList.toggle('is-visible', window.scrollY > 650);
      if (!reduceMotion) {
        document.querySelectorAll('.parallax-image').forEach(node => {
          const rect = node.getBoundingClientRect();
          const offset = Math.max(-28, Math.min(28, (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.035));
          node.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        });
      }
      scrollTicking = false;
    });
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  document.querySelectorAll('[data-year]').forEach(node => node.textContent = new Date().getFullYear());

  // Contact form builds a mail draft locally; nothing is uploaded or submitted.
  document.getElementById('project-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nContact: ${data.get('reply')}\nInterested in: ${data.get('interest')}\nProject details: ${data.get('details') || 'Not provided'}\n\nPlease confirm the correct email address for 88 Windows & Doors before sending.`);
    const status = form.querySelector('[role="status"]');
    if (status) status.textContent = 'Your enquiry details are ready. The contact email is not published in this build, so please call '+PHONE+' and share these details with the team.';
    // Expose draft text for copy/paste without inventing a recipient address.
    let draft = document.getElementById('enquiry-draft');
    if (!draft) { draft = document.createElement('textarea'); draft.id='enquiry-draft'; draft.className='enquiry-draft'; draft.readOnly=true; draft.setAttribute('aria-label','Enquiry text to copy'); form.appendChild(draft); }
    draft.value = decodeURIComponent(body.replace(/%0A/g,'\n'));
    draft.hidden = false;
    draft.focus(); draft.select();
  });

  // Gentle image fallback so blocked external images never leave broken icons.
  document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
    img.classList.add('image-unavailable');
    img.alt = img.alt || 'Image unavailable';
  }, {once:true}));
})();
