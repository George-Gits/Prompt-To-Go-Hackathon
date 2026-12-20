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
      <nav class="desktop-nav" aria-label="Main navigation">${navItems.map(([label, href]) => `<a href="${href}" ${href === path ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
      <a class="header-cta" href="./contact.html">Get a quote <span aria-hidden="true">↗</span></a>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    </header>
    <div class="mobile-menu" aria-hidden="true"><div class="mobile-menu__top">${brand()}<button class="menu-close" type="button" aria-label="Close menu">×</button></div><nav>${navItems.map(([label, href], i) => `<a href="${href}"><span>0${i + 1}</span>${label}<b>↗</b></a>`).join('')}</nav><a class="mobile-menu__phone" href="tel:${PHONE_LINK}">${PHONE} <span>↗</span></a></div>`;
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
    return `<div class="scroll-progress"><span></span></div><div class="page-transition" aria-hidden="true"></div>${header()}<main id="main">${content}</main>${footer()}<a class="back-to-top" href="#top" aria-label="Back to top">↑</a>`;
  }
  function eyebrow(text, number = '') { return `<div class="eyebrow">${number ? `<span>${number}</span>` : ''}<span>${text}</span></div>`; }
  function image(src, alt, cls = '', loading = 'lazy') { return `<img class="${cls}" src="${src}" alt="${alt}" loading="${loading}" decoding="async">`; }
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
    return `<section class="hero hero--home">
      <div class="hero-photo" style="--hero-image:url('${IMAGES.hero}')"></div><div class="hero-scrim"></div>
      <div class="hero-topline"><span>88 WINDOWS & DOORS</span><span>Windows · Entry doors · Garage doors</span></div>
      <div class="hero-content"><p class="hero-kicker reveal">A better view starts here.</p><h1 class="hero-title"><span>Open up to</span><span><em>better</em> living.</span></h1><p class="hero-description reveal">Considered windows and doors for the places you call home. Explore options, find your fit, and plan your next project with 88.</p><div class="hero-actions reveal"><a class="button button--light" href="./contact.html">Start a project <span>↗</span></a><a class="hero-secondary" href="./services.html">Explore what we do <span>↓</span></a></div></div>
      <div class="hero-bottom"><span>01 / A fresh perspective</span><span>Scroll to discover <b>↓</b></span></div><div class="hero-frame-mark" aria-hidden="true"><span></span><span></span></div>
    </section>
    <section class="intro-section section"><div class="intro-side reveal">${eyebrow('The 88 approach', '01')}<span class="vertical-note">DESIGNED AROUND YOUR OPENING</span></div><div class="intro-copy reveal"><h2>Every opening shapes the way a home <em>feels.</em></h2><p>Natural light. A quieter room. A welcoming entrance. The right window or door does more than complete a facade — it changes how you experience the space every day.</p>${arrowLink('Get to know 88', './about.html')}</div><div class="intro-mark" aria-hidden="true">88</div></section>
    <section class="services-section section section--dark"><div class="section-heading section-heading--split reveal">${eyebrow('What we work with', '02')}<div><h2>Made for the way<br>you <em>live.</em></h2><p>Explore the details, styles and practical options that make an opening feel right.</p></div></div>
      <div class="services-grid">${serviceCard({num:'01',title:'Windows',desc:'Bring in the light with window styles selected around your home, your needs and your architecture.',href:'./windows.html',img:IMAGES.hero,alt:'Contemporary home with broad black-framed windows'})}${serviceCard({num:'02',title:'Entry doors',desc:'Create a considered first impression with an entrance that feels secure, welcoming and distinctly yours.',href:'./doors.html',img:IMAGES.entry,alt:'Contemporary black entry door with glass sidelights'})}${serviceCard({num:'03',title:'Garage doors',desc:'A practical part of your home’s exterior, with styles and options that bring the whole facade together.',href:'./garage-doors.html',img:IMAGES.garage,alt:'Modern dark sectional garage door'})}</div>
    </section>
    <section class="manifesto-section"><div class="manifesto-image reveal">${image(IMAGES.warmHome,'Contemporary home with large dark-framed windows','parallax-image')}</div><div class="manifesto-copy reveal">${eyebrow('The details matter', '03')}<h2>Good design.<br><em>Solid choices.</em></h2><p>From the first conversation to the finishing details, a window or door project is a series of decisions. We make space for those decisions, so you can choose with confidence.</p>${arrowLink('See our services', './services.html', true)}</div></section>
    <section class="process-section section"><div class="section-heading reveal">${eyebrow('A clear way forward', '04')}<h2>From first thought<br>to <em>finished detail.</em></h2></div><div class="process-grid">${[['01','Talk it through','Share what you’re looking to change, what matters to you and the space you’re working with.'],['02','Explore the options','Compare styles, configurations and practical considerations before making a decision.'],['03','Plan the next step','Discuss measuring, product selection and installation details for your project.']].map(x=>`<article class="process-card reveal"><span>${x[0]}</span><div class="process-line"></div><h3>${x[1]}</h3><p>${x[2]}</p></article>`).join('')}</div></section>
    <section class="gallery-tease section section--mist"><div class="gallery-heading reveal">${eyebrow('Materials & atmosphere', '05')}<h2>Find the look<br>that feels <em>like home.</em></h2><p>Explore a few architectural directions for windows, entry doors and garage doors. Images are illustrative inspiration, not a record of 88 project installations.</p></div><div class="gallery-grid"><a class="gallery-item gallery-item--large reveal" href="./windows.html">${image(IMAGES.warmHome,'Expansive glazing on a contemporary home')}<span>01 / Windows</span></a><a class="gallery-item reveal" href="./doors.html">${image(IMAGES.entryAlt,'Modern dark front door in a stone entrance')}<span>02 / Entry doors</span></a><a class="gallery-item reveal" href="./garage-doors.html">${image(IMAGES.garage,'Modern black garage door')}<span>03 / Garage doors</span></a></div>${arrowLink('Explore inspiration', './projects.html')}</section>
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
      <section class="section"><div class="section-heading section-heading--split reveal">${eyebrow('Garage door options','02')}<div><h2>Part of the home.<br><em>Not an afterthought.</em></h2><p>Panel design, colour, windows, insulation and opener choices all shape the finished result.</p></div></div><div class="garage-points">${[['Panel style','Explore contemporary and traditional panel profiles that suit the architecture.'],['Window options','Add daylight and visual detail with available garage door window configurations.'],['Insulation','Ask about insulated door options and the performance details for the specific model.'],['Openers & hardware','Consider access, operation, remote controls and the hardware needed for everyday use.']].map((x,i)=>`<article class="garage-point reveal"><span>0${i+1}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div><b>↗</b></article>`).join('')}</div></section>
      <section class="garage-wide"><div class="garage-wide__image">${image(IMAGES.garage,'Black sectional garage door across a contemporary house')}</div><div class="garage-wide__caption"><span>FORM / FUNCTION / FINISH</span><span>GARAGE DOORS — 88</span></div></section>
      ${faq([['Can a garage door be made to fit a specific opening?','Custom sizing may be possible depending on the product and manufacturer. The opening should be measured and checked before a specification is confirmed.'],['Are insulated garage doors available?','Insulated options exist across many garage door ranges. Ask the 88 team to confirm the available construction and performance details.'],['Can I add windows to a garage door?','Some models offer window inserts and decorative options. Availability depends on the selected door design.']])}${quoteBand('Upgrade the opening that takes up the most space.')}`;
  }
  function projects() {
    return `<section class="page-hero page-hero--simple"><div class="page-hero__content">${eyebrow('Inspiration / 01')}<h1>See the home<br>in a <em>new light.</em></h1><p>Explore architectural inspiration for window, entry door and garage door choices.</p></div><div class="page-hero__side-note">A VISUAL GUIDE<br>TO THE DETAILS</div></section>
      <section class="section inspiration-page"><div class="inspiration-note reveal"><span>01 — IMPORTANT NOTE</span><p>The photographs on this page are illustrative reference imagery from external sources. They are not represented as completed 88 Windows & Doors customer projects.</p></div><div class="inspiration-grid"><figure class="inspiration-card inspiration-card--wide reveal">${image(IMAGES.warmHome,'Modern home exterior with large black-framed glass windows')}<figcaption><span>01 / Architectural glazing</span><b>More light, a wider view</b></figcaption></figure><figure class="inspiration-card reveal">${image(IMAGES.entry,'Modern black entrance door with sidelights')}<figcaption><span>02 / Entry design</span><b>A confident welcome</b></figcaption></figure><figure class="inspiration-card reveal">${image(IMAGES.garage,'Contemporary dark garage door')}<figcaption><span>03 / Garage facade</span><b>A seamless exterior</b></figcaption></figure><figure class="inspiration-card inspiration-card--wide reveal">${image(IMAGES.hero,'Modern residence with expansive windows')}<figcaption><span>04 / Window walls</span><b>Bring the outside in</b></figcaption></figure></div></section>${quoteBand('Found a direction you like? Let’s discuss it.')}`;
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
  app.innerHTML = `<div class="preloader" aria-hidden="true"><div class="preloader__logo">${brand()}</div><div class="preloader__frame"><i></i><i></i><i></i><i></i></div><div class="preloader__bottom"><span>88 WINDOWS & DOORS</span><b data-progress>00</b></div><div class="preloader__bar"><span></span></div></div>${shell(content)}`;

  // Branded intro: a window-frame outline draws in before the page reveals.
  const loader = document.querySelector('.preloader');
  const progress = document.querySelector('[data-progress]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const runIntro = () => {
    let introAlreadySeen = false;
    try { introAlreadySeen = sessionStorage.getItem('88-intro-seen') === '1'; } catch (_) {}
    if (introAlreadySeen || reduceMotion) {
      loader?.classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('page-ready');
      return;
    }
    const start = performance.now();
    const duration = 1250;
    const tick = (now) => {
      const value = Math.min(100, Math.round((now - start) / duration * 100));
      if (progress) progress.textContent = String(value).padStart(2, '0');
      if (value < 100) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    const finish = () => {
      loader?.classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('page-ready');
      try { sessionStorage.setItem('88-intro-seen', '1'); } catch (_) {}
    };
    window.setTimeout(finish, 1650);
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

  // Reveal-on-scroll and image movement use native browser APIs.
  const revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), {threshold:.12, rootMargin:'0px 0px -45px 0px'});
    revealNodes.forEach(node => observer.observe(node));
  } else revealNodes.forEach(node => node.classList.add('is-visible'));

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
