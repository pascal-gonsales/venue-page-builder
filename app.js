// ============================================================
// Northstar Demo Bistro - app.js
// Interactive behaviors: language toggle, sticky bar, gallery,
// package modal, capacity tabs, guest slider, Flatpickr,
// date chips, URL-param pre-fill, Formspree submit, hero reveal.
// All content is synthetic demo data for a fictional venue.
// ============================================================

// ----------- Bilingual EN/FR copy (one language at a time) -----------
const I18N = {
  en: {
    'qb.guests': 'guests max (sample)',
    'qb.packages': 'Four event packages',
    'qb.cta': 'Check availability',
    'hero.line1': 'The table set for many.',
    'hero.line2': 'The room held just for you.',
    'hero.line3': 'Your group.',
    'hero.sub': 'Private dining . Group bookings . Seasonal kitchen<br>Demo City',
    'hero.cta': 'Check availability',
    'hero.avail': '<strong>Several dates open</strong> this season (sample)',
    'gallery.title': 'The Rooms',
    'gallery.sub': 'Spaces and table',
    'gallery.s1': 'The Main Room . up to 80 guests (sample)',
    'gallery.s2': 'The Loft . 12 to 16 guests (sample)',
    'gallery.s3': 'Shared plates',
    'gallery.s4': 'Tasting course',
    'gallery.s5': 'Group service',
    'pkg.title': 'Packages',
    'pkg.sub': 'Event tiers',
    'pkg.hint': 'Click a package to see the full detail. Prices vary by season (sample).',
    'pkg.more': 'Details ->',
    'pkg.ribbon': 'MOST POPULAR',
    'pkg.reception.name': 'Reception',
    'pkg.reception.price': 'Cocktail style',
    'pkg.reception.b1': 'Passed canapes, five bites per guest',
    'pkg.reception.b2': 'From 20 guests, up to 80 in reception (sample)',
    'pkg.reception.b3': 'Great for launches and mixers',
    'pkg.seated.name': 'Seated Dinner',
    'pkg.seated.price': 'Three courses',
    'pkg.seated.b1': 'Three shared courses, seasonal menu',
    'pkg.seated.b2': 'Up to 60 guests, Main Room (sample)',
    'pkg.seated.b3': 'The essentials, generously served',
    'pkg.tasting.name': 'Tasting',
    'pkg.tasting.price': 'Four courses',
    'pkg.tasting.b1': 'Four-course signature journey',
    'pkg.tasting.b2': 'Up to 40 guests, Main Room (sample)',
    'pkg.tasting.b3': 'Chef selection, seasonal ingredients',
    'pkg.private.name': 'Private Room',
    'pkg.private.price': 'The Loft',
    'pkg.private.b1': 'Six courses, hosted at the table',
    'pkg.private.b2': '12 to 16 guests, The Loft (sample)',
    'pkg.private.b3': 'A continuous three-hour experience',
    'enh.title': 'Signature add-ons',
    'enh.a': 'Seafood platter',
    'enh.b': 'Premium main',
    'enh.c': 'Cheese course',
    'enh.d': 'Pairing flight',
    'enh.add': 'add-on',
    'cap.title': 'Capacity',
    'cap.sub': 'Sample numbers',
    'cap.tab.seated': 'Seated',
    'cap.tab.cocktail': 'Cocktail',
    'cap.tab.private': 'Private Room',
    'cap.main': 'The Main Room',
    'cap.loft': 'The Loft',
    'cap.seated.main': 'Seated dinner . long tables . course service (sample)',
    'cap.seated.loft': 'Intimate . tasting . executive meetings (sample)',
    'cap.cocktail.main': 'Reception . canapes . bar service (sample)',
    'cap.cocktail.loft': 'Welcome drinks . intimate mingling (sample)',
    'cap.private.loft': 'Host at the table . pairing . three-hour experience (sample)',
    'inq.title': 'Event inquiry',
    'inq.sub': 'Tell us about your evening',
    'inq.sla': 'We reply the same business day (sample SLA).',
    'ad.kicker': 'Quick pick (sample)',
    'ad.sub': 'Tap a date to pre-fill the form',
    'ad.note': 'None of these fit? Add your date in the form below.',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.date': 'Event date',
    'form.guests': 'Guests',
    'form.occasion': 'Occasion',
    'form.occasion.choose': 'Choose...',
    'form.occasion.birthday': 'Birthday',
    'form.occasion.wedding': 'Wedding / Rehearsal',
    'form.occasion.engagement': 'Engagement',
    'form.occasion.corporate': 'Corporate dinner',
    'form.occasion.graduation': 'Graduation',
    'form.occasion.retirement': 'Retirement',
    'form.occasion.celebration': 'Life milestone',
    'form.occasion.other': 'Other',
    'form.package': 'Package preference (optional)',
    'form.package.discuss': 'Let us discuss',
    'form.package.reception': 'Reception . cocktail style',
    'form.package.seated': 'Seated Dinner . three courses',
    'form.package.tasting': 'Tasting . four courses',
    'form.package.private': 'Private Room . six courses',
    'form.message': 'Message (optional)',
    'form.message.ph': 'Dietary needs, allergies, the mood you are after, etc.',
    'form.submit': 'Send my inquiry ->',
    'form.privacy': 'Your details stay private. A human replies, not a bot.',
    'form.success.h': 'Inquiry sent',
    'form.success.p': 'We reply the same business day.',
    'form.error.h': 'Something went wrong',
    'form.error.p': 'The form could not send. Email us at events@northstar-demo.example.',
    'foot.tag': 'Private dining . group bookings . Demo City',
    'foot.demo': 'Demo built with the WwithAI venue page builder.',
    'foot.contact': 'Direct contact',
    'foot.location': 'Location',
    'foot.transit': 'Transit and street parking nearby (sample)',
    'modal.select': 'Choose this package ->',
  },
  fr: {
    'qb.guests': 'invites max (exemple)',
    'qb.packages': 'Quatre forfaits',
    'qb.cta': 'Verifier la disponibilite',
    'hero.line1': 'La table dressee pour tous.',
    'hero.line2': 'La salle reservee pour vous.',
    'hero.line3': 'Votre groupe.',
    'hero.sub': 'Salle privee . Reservations de groupe . Cuisine de saison<br>Demo City',
    'hero.cta': 'Verifier la disponibilite',
    'hero.avail': '<strong>Plusieurs dates libres</strong> cette saison (exemple)',
    'gallery.title': 'Les salles',
    'gallery.sub': 'Espaces et table',
    'gallery.s1': 'La grande salle . jusqu a 80 invites (exemple)',
    'gallery.s2': 'Le Loft . 12 a 16 invites (exemple)',
    'gallery.s3': 'Plats a partager',
    'gallery.s4': 'Service degustation',
    'gallery.s5': 'Service de groupe',
    'pkg.title': 'Forfaits',
    'pkg.sub': 'Formules evenement',
    'pkg.hint': 'Cliquez sur un forfait pour voir le detail complet. Prix variables selon la saison (exemple).',
    'pkg.more': 'Details ->',
    'pkg.ribbon': 'LE PLUS CHOISI',
    'pkg.reception.name': 'Reception',
    'pkg.reception.price': 'Style cocktail',
    'pkg.reception.b1': 'Canapes passes, cinq bouchees par invite',
    'pkg.reception.b2': 'Des 20 invites, jusqu a 80 en reception (exemple)',
    'pkg.reception.b3': 'Ideal pour lancements et 5 a 7',
    'pkg.seated.name': 'Repas assis',
    'pkg.seated.price': 'Trois services',
    'pkg.seated.b1': 'Trois services a partager, menu de saison',
    'pkg.seated.b2': "Jusqu a 60 invites, grande salle (exemple)",
    'pkg.seated.b3': 'Les essentiels, servis genereusement',
    'pkg.tasting.name': 'Degustation',
    'pkg.tasting.price': 'Quatre services',
    'pkg.tasting.b1': 'Parcours signature en quatre services',
    'pkg.tasting.b2': "Jusqu a 40 invites, grande salle (exemple)",
    'pkg.tasting.b3': 'Selection du chef, produits de saison',
    'pkg.private.name': 'Salle privee',
    'pkg.private.price': 'Le Loft',
    'pkg.private.b1': 'Six services, accompagnes a la table',
    'pkg.private.b2': '12 a 16 invites, Le Loft (exemple)',
    'pkg.private.b3': 'Une experience continue de trois heures',
    'enh.title': 'Suppléments signature',
    'enh.a': 'Plateau de fruits de mer',
    'enh.b': 'Plat principal premium',
    'enh.c': 'Service de fromages',
    'enh.d': 'Accord mets et vins',
    'enh.add': 'option',
    'cap.title': 'Capacite',
    'cap.sub': 'Chiffres exemples',
    'cap.tab.seated': 'Assis',
    'cap.tab.cocktail': 'Cocktail',
    'cap.tab.private': 'Salle privee',
    'cap.main': 'La grande salle',
    'cap.loft': 'Le Loft',
    'cap.seated.main': 'Repas assis . tables longues . service par service (exemple)',
    'cap.seated.loft': 'Intime . degustation . reunions executives (exemple)',
    'cap.cocktail.main': 'Reception . canapes . service au bar (exemple)',
    'cap.cocktail.loft': "Cocktail d accueil . echanges intimes (exemple)",
    'cap.private.loft': 'Chef a la table . accords . experience de trois heures (exemple)',
    'inq.title': 'Demande de soiree',
    'inq.sub': 'Parlez-nous de votre soiree',
    'inq.sla': 'Reponse le jour ouvrable meme (SLA exemple).',
    'ad.kicker': 'Selection rapide (exemple)',
    'ad.sub': 'Touchez une date pour pre-remplir le formulaire',
    'ad.note': 'Aucune ne convient ? Indiquez votre date dans le formulaire ci-dessous.',
    'form.name': 'Nom',
    'form.email': 'Courriel',
    'form.phone': 'Telephone',
    'form.date': "Date de l evenement",
    'form.guests': "Nombre d invites",
    'form.occasion': 'Occasion',
    'form.occasion.choose': 'Choisir...',
    'form.occasion.birthday': 'Anniversaire',
    'form.occasion.wedding': 'Mariage / Repetition',
    'form.occasion.engagement': 'Fiancailles',
    'form.occasion.corporate': 'Soiree corporative',
    'form.occasion.graduation': 'Remise de diplome',
    'form.occasion.retirement': 'Retraite',
    'form.occasion.celebration': 'Celebration de vie',
    'form.occasion.other': 'Autre',
    'form.package': 'Forfait souhaite (optionnel)',
    'form.package.discuss': 'A discuter',
    'form.package.reception': 'Reception . style cocktail',
    'form.package.seated': 'Repas assis . trois services',
    'form.package.tasting': 'Degustation . quatre services',
    'form.package.private': 'Salle privee . six services',
    'form.message': 'Message (optionnel)',
    'form.message.ph': "Regimes, allergies, ambiance souhaitee, etc.",
    'form.submit': 'Envoyer ma demande ->',
    'form.privacy': 'Vos informations restent confidentielles. Un humain repond, pas un robot.',
    'form.success.h': 'Demande envoyee',
    'form.success.p': 'Nous repondons le jour ouvrable meme.',
    'form.error.h': "Une erreur s est produite",
    'form.error.p': "L envoi a echoue. Ecrivez-nous a events@northstar-demo.example.",
    'foot.tag': 'Salle privee . reservations de groupe . Demo City',
    'foot.demo': 'Demo construite avec le constructeur de pages venue WwithAI.',
    'foot.contact': 'Contact direct',
    'foot.location': 'Localisation',
    'foot.transit': 'Transport et stationnement de rue a proximite (exemple)',
    'modal.select': 'Choisir ce forfait ->',
  },
};

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = (lang === 'fr') ? 'fr' : 'en';
  document.body.setAttribute('data-lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] != null) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] != null) el.setAttribute('placeholder', dict[key]);
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('lang-active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
  try { localStorage.setItem('demoLang', lang); } catch (e) { /* ignore */ }
}

(function initLangToggle() {
  let lang = 'en';
  try { lang = localStorage.getItem('demoLang') || 'en'; } catch (e) { /* ignore */ }
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (urlLang === 'fr' || urlLang === 'en') lang = urlLang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });
  applyLang(lang);
})();

// ----------- Sticky quick-bar reveal on scroll past hero -----------
const quickBar = document.getElementById('quickBar');
const hero = document.getElementById('hero');
window.addEventListener('scroll', () => {
  const heroBottom = hero.getBoundingClientRect().bottom;
  quickBar.classList.toggle('show', heroBottom < 60);
});

// ----------- Gallery carousel (Swiper) + lightbox (GLightbox) -----
new Swiper('.gallery-swiper', {
  slidesPerView: 'auto',
  spaceBetween: 20,
  grabCursor: true,
  freeMode: true,
  centeredSlides: false,
  pagination: { el: '.swiper-pagination', clickable: true },
  navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
});
GLightbox({ selector: '.glightbox', loop: true });

// ----------- Capacity tabs (a11y: roving tabindex + aria-selected + hidden) -----------
(function initCapacityTabs() {
  const tabs = document.querySelectorAll('.cap-tab');
  const panels = document.querySelectorAll('.cap-panel');
  function activate(tab) {
    const key = tab.dataset.cap;
    tabs.forEach(t => {
      const isActive = (t === tab);
      t.classList.toggle('cap-active', isActive);
      t.setAttribute('aria-selected', isActive ? 'true' : 'false');
      t.setAttribute('tabindex', isActive ? '0' : '-1');
    });
    panels.forEach(p => {
      const isActive = (p.dataset.panel === key);
      p.classList.toggle('cap-active', isActive);
      if (isActive) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => { activate(tab); tab.focus(); });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const dir = (e.key === 'ArrowRight') ? 1 : -1;
        const next = tabs[(i + dir + tabs.length) % tabs.length];
        activate(next);
        next.focus();
      }
    });
  });
})();

// ----------- Guest slider output -----------
const guestSlider = document.getElementById('guestSlider');
const guestOutput = document.getElementById('guestOutput');
guestSlider.addEventListener('input', () => { guestOutput.textContent = guestSlider.value; });

// ----------- Date picker (Flatpickr) -----------
const datePicker = flatpickr('#datePicker', {
  minDate: 'today',
  dateFormat: 'Y-m-d',
  altInput: true,
  altFormat: 'l j F Y',
  // Force tabindex=0 on the alt-input (Flatpickr defaults to 1, fails a11y audit)
  onReady: function (_, _b, instance) {
    if (instance.altInput) instance.altInput.setAttribute('tabindex', '0');
    if (instance.mobileInput) instance.mobileInput.setAttribute('tabindex', '0');
  },
});

// ----------- Available date chips -> Flatpickr pre-fill -----------
(function initDateChips() {
  const chips = document.querySelectorAll('.date-chip');
  if (!chips.length) return;
  const form = document.getElementById('inquireForm');
  const slider = document.getElementById('guestSlider');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const date = chip.dataset.date;
      if (!date) return;
      chips.forEach(c => c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'));
      if (datePicker && datePicker.setDate) datePicker.setDate(date, true);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      form.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      setTimeout(() => { if (slider) slider.focus({ preventScroll: true }); }, reduced ? 0 : 420);
    });
    chip.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const dir = (e.key === 'ArrowRight') ? 1 : -1;
      const arr = Array.from(chips);
      const i = arr.indexOf(chip);
      const next = arr[(i + dir + arr.length) % arr.length];
      next.focus();
    });
  });
})();

// ----------- URL param pre-fill + UTM capture -----------
// Support: ?date=2026-09-19&guests=30&occasion=wedding&package=tasting
// UTM: ?utm_source=instagram&utm_medium=bio&utm_campaign=fall-launch
(function prefillFromURL() {
  const params = new URLSearchParams(window.location.search);
  const form = document.getElementById('inquireForm');
  ['name', 'email', 'phone', 'date', 'occasion', 'package', 'message'].forEach(k => {
    const v = params.get(k);
    if (v && form.elements[k]) form.elements[k].value = v;
  });
  const guests = params.get('guests');
  if (guests) {
    guestSlider.value = guests;
    guestOutput.textContent = guests;
  }
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(k => {
    const v = params.get(k);
    const el = document.getElementById(k);
    if (v && el) el.value = v;
  });
})();

// ----------- Formspree submit handler (success state without page leave) -----------
document.getElementById('inquireForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('.inq-submit');
  const originalLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = '...';
  document.getElementById('inqError').hidden = true;

  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && (json.ok || json.success !== false)) {
      form.style.display = 'none';
      const success = document.getElementById('inqSuccess');
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      throw new Error((json && json.error) || 'Submission failed');
    }
  } catch (err) {
    console.error('[inquire] submit error:', err);
    document.getElementById('inqError').hidden = false;
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});

// ============================================================
// PACKAGE MODAL - click card = full detail + "select" CTA
// Demo content only. Swap PACKAGE_DETAILS to rebrand (see CUSTOMIZE.md).
// ============================================================

const PACKAGE_DETAILS = {
  en: {
    reception: {
      name: 'Reception',
      price: 'Cocktail style (sample)',
      pitch: 'A standing reception. Five passed bites per guest, served around the room. Great for launches and mixers.',
      sections: [
        { title: 'Bites (a selection of five)', items: [
          'Seasonal spoon canape',
          'Skewer with house sauce',
          'Steamed bun with braised filling',
          'Fresh garden roll',
          'Mini grilled main',
          'Vegetarian pastry',
          'Sweet bite in a glass',
        ] },
        { title: 'Format', items: [
          'Cocktail style, passed service',
          'From 20 guests, up to 80 in reception, Main Room (sample)',
          'Runs two to three hours',
        ] },
      ],
    },
    seated: {
      name: 'Seated Dinner',
      price: 'Three courses (sample)',
      pitch: 'The essentials of the seasonal menu. Three shared courses, generously served.',
      sections: [
        { title: 'Courses (shared, two guests)', items: [
          'Starter, seasonal salad',
          'Main, grilled centerpiece with sides',
          'Dessert, house selection',
        ] },
        { title: 'Format', items: [
          'Shared style, two guests per course',
          'Up to 60 guests, Main Room (sample)',
          'Runs two hours',
        ] },
      ],
    },
    tasting: {
      name: 'Tasting',
      price: 'Four courses (sample)',
      pitch: 'A four-course signature journey, convivial and seasonal.',
      sections: [
        { title: 'Courses (shared, two guests)', items: [
          'Warm starter, chef selection',
          'Salad and a small plate',
          'Main, seasonal centerpiece with sides',
          'House dessert',
        ] },
        { title: 'Format', items: [
          'Shared style, two guests per course',
          'Up to 40 guests, Main Room (sample)',
          'Runs two and a half hours',
        ] },
      ],
    },
    'private-room': {
      name: 'Private Room',
      price: 'The Loft (sample)',
      pitch: 'An intimate experience in The Loft. Six curated courses, hosted at the table.',
      sections: [
        { title: 'Courses', items: [
          'Welcome bite, signature canape',
          'Cold starter',
          'Warm starter',
          'Main, premium centerpiece',
          'Soup or palate course',
          'Dessert, house signature',
        ] },
        { title: 'Included', items: [
          'Host at the table for each course',
          'Pairing flight available as an add-on',
          'A continuous three-hour experience',
          'Capacity 12 to 16 guests (sample)',
        ] },
      ],
    },
  },
  fr: {
    reception: {
      name: 'Reception',
      price: 'Style cocktail (exemple)',
      pitch: 'Une reception debout. Cinq bouchees passees par invite, servies dans la salle. Ideal pour lancements et 5 a 7.',
      sections: [
        { title: 'Bouchees (selection de cinq)', items: [
          'Canape de saison en cuillere',
          'Brochette, sauce maison',
          'Petit pain vapeur, garniture braisee',
          'Rouleau frais du jardin',
          'Mini plat grille',
          'Feuillete vegetarien',
          'Bouchee sucree en verrine',
        ] },
        { title: 'Format', items: [
          'Style cocktail, service passe',
          'Des 20 invites, jusqu a 80 en reception, grande salle (exemple)',
          'Duree deux a trois heures',
        ] },
      ],
    },
    seated: {
      name: 'Repas assis',
      price: 'Trois services (exemple)',
      pitch: 'Les essentiels du menu de saison. Trois services a partager, servis genereusement.',
      sections: [
        { title: 'Services (partage, deux invites)', items: [
          'Entree, salade de saison',
          'Plat principal, piece grillee et accompagnements',
          'Dessert, selection maison',
        ] },
        { title: 'Format', items: [
          'Style partage, deux invites par service',
          'Jusqu a 60 invites, grande salle (exemple)',
          'Duree deux heures',
        ] },
      ],
    },
    tasting: {
      name: 'Degustation',
      price: 'Quatre services (exemple)',
      pitch: 'Un parcours signature en quatre services, convivial et de saison.',
      sections: [
        { title: 'Services (partage, deux invites)', items: [
          'Entree tiede, selection du chef',
          'Salade et petite assiette',
          'Plat principal, piece de saison et accompagnements',
          'Dessert maison',
        ] },
        { title: 'Format', items: [
          'Style partage, deux invites par service',
          'Jusqu a 40 invites, grande salle (exemple)',
          'Duree deux heures trente',
        ] },
      ],
    },
    'private-room': {
      name: 'Salle privee',
      price: 'Le Loft (exemple)',
      pitch: 'Une experience intime au Loft. Six services curates, accompagnes a la table.',
      sections: [
        { title: 'Services', items: [
          'Bouchee de bienvenue, canape signature',
          'Entree froide',
          'Entree tiede',
          'Plat principal, piece premium',
          'Soupe ou service pour rafraichir le palais',
          'Dessert, signature maison',
        ] },
        { title: 'Inclus', items: [
          'Hote a la table pour chaque service',
          'Accord mets et vins disponible en option',
          'Une experience continue de trois heures',
          'Capacite 12 a 16 invites (exemple)',
        ] },
      ],
    },
  },
};

const modal = document.getElementById('pkgModal');
const modalContent = document.getElementById('pkgModalContent');
const modalSelectBtn = document.getElementById('pkgModalSelect');
let currentPkg = null;
let lastFocused = null;

// Selector for the focusable elements inside the dialog (the trap cycles through these).
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function getFocusable() {
  // Only visible, focusable elements inside the dialog body.
  return Array.from(modal.querySelectorAll(FOCUSABLE_SELECTOR))
    .filter(el => el.offsetParent !== null || el === document.activeElement);
}

// Real focus trap: Tab / Shift+Tab cycle only within the dialog; Escape closes.
function trapKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal();
    return;
  }
  if (e.key !== 'Tab') return;
  const focusable = getFocusable();
  if (!focusable.length) {
    e.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (e.shiftKey) {
    if (active === first || !modal.contains(active)) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (active === last || !modal.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  }
}

function openModal(pkgKey) {
  const lang = document.body.getAttribute('data-lang') || 'en';
  const set = PACKAGE_DETAILS[lang] || PACKAGE_DETAILS.en;
  const d = set[pkgKey];
  if (!d) return;
  currentPkg = pkgKey;
  lastFocused = document.activeElement;
  const sectionsHtml = d.sections.map(s => `
    <h4>${s.title}</h4>
    <ul>${s.items.map(i => `<li>${i}</li>`).join('')}</ul>
  `).join('');
  modalContent.innerHTML = `
    <h3 id="pkgModalTitle">${d.name}</h3>
    <div class="pm-price">${d.price}</div>
    <p>${d.pitch}</p>
    ${sectionsHtml}
  `;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.addEventListener('keydown', trapKeydown);
  modal.querySelector('.pkg-modal-close').focus();
}

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  modal.removeEventListener('keydown', trapKeydown);
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}

// Wire package cards
document.querySelectorAll('.pkg-card').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.pkg));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card.dataset.pkg); }
  });
});
// Close handlers
modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));

// Modal "select this package" -> set the form select + scroll to form + close
modalSelectBtn.addEventListener('click', () => {
  if (currentPkg) {
    const select = document.getElementById('packageSelect');
    if (select && [...select.options].some(o => o.value === currentPkg)) {
      select.value = currentPkg;
    }
  }
  closeModal();
  document.getElementById('inquire').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ============================================================
// HERO - Scroll-scrubbed word-by-word fade reveal (GSAP + ScrollTrigger)
// ============================================================
(function heroScrollReveal() {
  // Safety: if GSAP did not load, reveal hero text (CSS hides it via .js class)
  if (!window.gsap || !window.ScrollTrigger) {
    document.querySelectorAll('.hero-tagline .char-line').forEach(l => { l.style.opacity = '1'; });
    return;
  }

  function splitWords(line) {
    const text = line.textContent;
    line.textContent = '';
    const chunks = text.split(/(\s+)/);
    const wordEls = [];
    chunks.forEach(chunk => {
      if (/^\s+$/.test(chunk)) {
        line.appendChild(document.createTextNode(chunk));
      } else if (chunk.length) {
        const span = document.createElement('span');
        span.className = 'word';
        span.textContent = chunk;
        line.appendChild(span);
        wordEls.push(span);
      }
    });
    return wordEls;
  }

  const lines = document.querySelectorAll('.hero-tagline .char-line');
  if (!lines.length) return;

  const allWords = [];
  lines.forEach(l => allWords.push(...splitWords(l)));
  lines.forEach(l => { l.style.opacity = '1'; });

  gsap.registerPlugin(ScrollTrigger);
  gsap.set(allWords, { opacity: 0, y: 20 });

  const STAGGER = 0.08;
  const WORD_DUR = 0.5;
  const count = allWords.length;
  const totalDur = (count - 1) * STAGGER + WORD_DUR;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: '+=800',
      scrub: 0.5,
      pin: true,
    },
  });

  allWords.forEach((w, i) => {
    tl.to(w, { opacity: 1, y: 0, duration: WORD_DUR, ease: 'power2.out' }, i * STAGGER);
  });
  tl.totalDuration(totalDur);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (tl.scrollTrigger) tl.scrollTrigger.kill();
    gsap.set(allWords, { opacity: 1, y: 0 });
  }
})();
