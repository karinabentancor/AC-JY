(function(){

  // ---------- Translations ----------
  const translations = {
    es: {
      navJoyeria:"Joyería", navAccesorios:"Accesorios", navTaller:"Taller", navDisenamos:"Diseñamos para vos",
      heroTitle:"Joyería contemporánea<br><em>uruguaya</em>.",
      ctaVer:"Ver joyería",
      manifesto:"No hacemos joyas para<br>pasar desapercibidas.",
      formTitle:"Contanos tu idea",
      labelNombre:"Nombre", labelEmail:"Email", labelMensaje:"Mensaje",
      placeholderIdea:"Forma, tamaño, referencias...",
      btnEnviar:"Enviar",
      footerTagline:"Joyería contemporánea. Hecha a mano.",
      footerContacto:"Contacto",
      j1Tag:"Anillos", j1Name:"Anillo Filo", j1Meta:"Plata 925 · ajustable",
      j2Tag:"Aros", j2Name:"Aros Fractura", j2Meta:"Plata 925 · par",
      j3Tag:"Collares", j3Name:"Collar Línea", j3Meta:"Plata 925 · 45cm",
      j4Tag:"Pulseras", j4Name:"Pulsera Cruda", j4Meta:"Plata 925 · rígida",
      j5Tag:"Anillos", j5Name:"Anillo Bruta", j5Meta:"Plata 925 · textura",
      j6Tag:"Set", j6Name:"Set Base", j6Meta:"Plata 925 · 3 piezas combinables",
      a1Tag:"Cuero", a1Name:"Bolso Talco", a1Meta:"Cuero natural",
      a2Tag:"Aros", a2Name:"Aros Gota", a2Meta:"Cuero + metal",
      a3Tag:"Estuches", a3Name:"Estuche AC", a3Meta:"Para guardar",
      formSending:"Abriendo tu cliente de correo…",
      formFallback:"Si no se abrió, escribinos directo a ",
      mailSubjectPrefix:"Diseño a medida — "
    },
    en: {
      navJoyeria:"Jewelry", navAccesorios:"Accessories", navTaller:"Workshop", navDisenamos:"Custom design",
      heroTitle:"Contemporary<br><em>Uruguayan</em> jewelry.",
      ctaVer:"See jewelry",
      manifesto:"We don't make jewelry<br>to go unnoticed.",
      formTitle:"Tell us your idea",
      labelNombre:"Name", labelEmail:"Email", labelMensaje:"Message",
      placeholderIdea:"Shape, size, references...",
      btnEnviar:"Send",
      footerTagline:"Contemporary jewelry. Handmade.",
      footerContacto:"Contact",
      j1Tag:"Rings", j1Name:"Filo Ring", j1Meta:"Silver 925 · adjustable",
      j2Tag:"Earrings", j2Name:"Fractura Earrings", j2Meta:"Silver 925 · pair",
      j3Tag:"Necklaces", j3Name:"Línea Necklace", j3Meta:"Silver 925 · 45cm",
      j4Tag:"Bracelets", j4Name:"Cruda Bracelet", j4Meta:"Silver 925 · rigid",
      j5Tag:"Rings", j5Name:"Bruta Ring", j5Meta:"Silver 925 · textured",
      j6Tag:"Set", j6Name:"Base Set", j6Meta:"Silver 925 · 3 mix-and-match pieces",
      a1Tag:"Leather", a1Name:"Talco Bag", a1Meta:"Natural leather",
      a2Tag:"Earrings", a2Name:"Gota Earrings", a2Meta:"Leather + metal",
      a3Tag:"Cases", a3Name:"AC Case", a3Meta:"For storage",
      formSending:"Opening your email client…",
      formFallback:"If it didn't open, write to us directly at ",
      mailSubjectPrefix:"Custom design — "
    }
  };

  let currentLang = 'es';

  function applyLanguage(lang){
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if(dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if(dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.dataset.i18nPlaceholder;
      if(dict[key] !== undefined) el.placeholder = dict[key];
    });

    document.querySelectorAll('[data-uyu]').forEach(el => {
      el.textContent = lang === 'en' ? el.dataset.usd : el.dataset.uyu;
    });

    // Muestra el nombre completo del idioma al que se puede cambiar
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      btn.textContent = lang === 'es' ? 'English' : 'Español';
    });
  }

  document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
      placeIndicator();
    });
  });

  applyLanguage('es');

  // ---------- Nav solid on scroll ----------
  const nav = document.getElementById('siteNav');
  const onScroll = () => {
    nav.classList.toggle('solid', window.scrollY > 40);
  };
  document.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // ---------- Mobile drawer ----------
  const drawer = document.getElementById('mobileDrawer');
  document.getElementById('menuToggle').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('closeDrawer').addEventListener('click', () => drawer.classList.remove('open'));

  // ---------- Tabs ----------
  const navLinks = document.querySelectorAll('.navlink[data-tab]');
  const panels = document.querySelectorAll('.panel');
  const allTabTriggers = document.querySelectorAll('[data-tab]');

  function activateTab(name, opts){
    opts = opts || {};
    navLinks.forEach(b => b.classList.toggle('active', b.dataset.tab === name));
    panels.forEach(p => p.classList.toggle('active', p.id === 'panel-' + name));
    if(opts.scroll !== false){
      const catalog = document.querySelector('.catalog');
      const y = catalog.getBoundingClientRect().top + window.scrollY - 0;
      window.scrollTo({top: Math.max(y,0), behavior: 'smooth'});
    }
  }

  allTabTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      const name = el.dataset.tab;
      if(!name) return;
      e.preventDefault();
      drawer.classList.remove('open');
      activateTab(name);
    });
  });

  activateTab('joyeria', {scroll:false});

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if(en.isIntersecting){
        en.target.classList.add('in-view');
        io.unobserve(en.target);
      }
    });
  }, {threshold:0.15});
  document.querySelectorAll('.tile').forEach(t => io.observe(t));

  // ---------- Commission form -> mailto ----------
  const CONTACT_EMAIL = 'hola@azulcurtojoyas.com';
  const form = document.getElementById('commissionForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = translations[currentLang];
    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const idea = form.idea.value.trim();

    const subject = `${dict.mailSubjectPrefix}${nombre}`;
    const body =
`${currentLang === 'es' ? 'Hola Azul Curto,' : 'Hi Azul Curto,'}

${currentLang === 'es' ? 'Mi nombre es' : 'My name is'} ${nombre}.
${currentLang === 'es' ? 'Email de contacto' : 'Contact email'}: ${email}

${idea}

—
${currentLang === 'es' ? 'Enviado desde el sitio de Azul Curto Joyas' : 'Sent from the Azul Curto Joyas site'}`;

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    status.textContent = dict.formSending;
    setTimeout(() => { status.textContent = dict.formFallback + CONTACT_EMAIL; }, 2500);
  });
})();

(function(){
  const lightbox = document.getElementById('lightbox');
  if(!lightbox) return;
  const lbImgs = lightbox.querySelectorAll('.lb-img');
  const lbDots = lightbox.querySelectorAll('.lb-dot');
  const lbTag  = lightbox.querySelector('.lb-tag');
  const lbName = lightbox.querySelector('.lb-name');
  const lbMeta = lightbox.querySelector('.lb-meta');
  const lbDesc = lightbox.querySelector('.lb-desc');
  const lbPrice= lightbox.querySelector('.lb-price');

  function openLightbox(tile){
    const imgs = [tile.dataset.img1, tile.dataset.img2, tile.dataset.img3].filter(Boolean);
    lbImgs.forEach((img,i)=>{
      img.src = imgs[i] || imgs[0] || '';
      img.classList.toggle('active', i===0);
    });
    lbDots.forEach((dot,i)=>{
      dot.classList.toggle('active', i===0);
      dot.style.display = imgs[i] ? '' : 'none';
    });
    lbTag.textContent   = tile.querySelector('.tag')?.textContent || '';
    lbName.textContent  = tile.querySelector('.name')?.textContent || '';
    lbMeta.textContent  = tile.querySelector('.meta')?.textContent || '';
    lbPrice.textContent = tile.querySelector('.price')?.textContent || '';
    lbDesc.textContent  = tile.dataset.desc || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox(){
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('#panel-joyeria .tile, #panel-accesorios .tile').forEach(tile=>{
    tile.addEventListener('click', function(e){
      e.preventDefault();
      openLightbox(tile);
    });
  });

  lightbox.querySelectorAll('[data-close]').forEach(el=>{
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', e=>{
    if(e.key === 'Escape') closeLightbox();
  });

  lbDots.forEach(dot=>{
    dot.addEventListener('click', ()=>{
      const idx = +dot.dataset.idx;
      lbImgs.forEach((img,i)=> img.classList.toggle('active', i===idx));
      lbDots.forEach((d,i)=> d.classList.toggle('active', i===idx));
    });
  });
})();