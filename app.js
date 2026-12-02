/* Hope Consultancy – WhatsApp booking MVP
 * No backend: the form builds a message and opens WhatsApp (wa.me) with it pre-filled.
 */
const CONFIG = {
  // WhatsApp number in international format, digits only (237 = Cameroon).
  // Confirmed WhatsApp Business number: +237 694 51 24 98.
  whatsappNumber: '237694512498',
  defaultLang: 'en',
};

const I18N = {
  en: {
    'nav.services': 'Services', 'nav.offers': 'Offers', 'nav.book': 'Book', 'nav.offices': 'Offices',
    'hero.tagline': 'Escape into a world of possibilities',
    'svc.hotel': 'Hotel reservation', 'svc.hotel.desc': 'Hotels booked for your trip, at home or abroad.',
    'svc.pickup': 'Airport pickup', 'svc.pickup.desc': 'A driver waiting for you when you land.',
    'svc.tour': 'Travel & tours', 'svc.tour.desc': 'Holiday packages such as Dubai, planned from start to finish.',
    'dest.luxembourg': 'Luxembourg – work visa', 'dest.schengen': 'Schengen countries – work visa',
    'offers.title': 'Current offers', 'offers.ask': 'Ask about this offer',
    'f.hotelCity': 'City', 'f.guests': 'Guests', 'f.checkIn': 'Check-in', 'f.checkOut': 'Check-out',
    'f.airport': 'Airport', 'f.arrival': 'Arrival date and time', 'f.flightNo': 'Flight number (optional)',
    'offices.wa': 'WhatsApp:', 'offices.follow': 'Follow us',
    'board.title': 'Departures', 'board.status': 'Book',
    'board.hint': 'Tap a destination to start your request.',
    'board.turkey': 'Turkey', 'board.turkey.type': 'Tourist & business visa',
    'board.dubai': 'Dubai', 'board.dubai.type': 'Visit packages',
    'board.uk': 'United Kingdom', 'board.uk.type': 'Study & scholarships',
    'board.canada': 'Canada', 'board.canada.type': 'Visitor & work visa',
    'board.luxembourg': 'Luxembourg', 'board.luxembourg.type': 'Work visa',
    'board.schengen': 'Schengen', 'board.schengen.type': 'Work visa',
    'board.belarus': 'Belarus', 'board.belarus.type': 'Work visa',
    'hero.title': 'Your journey, made effortless.',
    'hero.lead': 'Flight tickets, car rentals, study, work and visit visa assistance, and scholarship guidance – with personal support at every step.',
    'hero.cta': 'Book on WhatsApp', 'hero.secondary': 'See our services',
    'hero.note': 'Offices in Buea, Douala and Yaoundé · English & French',
    'services.title': 'What we do',
    'svc.flight': 'Flight booking', 'svc.flight.desc': 'Local and international tickets at the best available fares.',
    'svc.car': 'Car rental', 'svc.car.desc': 'Reliable cars for city trips, airport transfers and travel between cities.',
    'svc.study': 'Study visa', 'svc.study.desc': 'Admission and student visa application support.',
    'svc.work': 'Work visa', 'svc.work.desc': 'Guidance through work visa applications and documents.',
    'svc.visit': 'Visit visa', 'svc.visit.desc': 'Tourist and family visit visa applications, prepared properly.',
    'svc.scholarship': 'Scholarships', 'svc.scholarship.desc': 'Help finding and applying for funded scholarships abroad.',
    'card.book': 'Book now',
    'dest.title': 'Popular destinations',
    'dest.turkey': 'Turkey – tourist & business visa', 'dest.dubai': 'Dubai – visit packages',
    'dest.uk': 'United Kingdom – study & scholarships', 'dest.canada': 'Canada – visitor visa',
    'dest.belarus': 'Belarus – work visa',
    'disclaimer': 'We do not issue visas. Visas are issued only by embassies and consulates; we help you prepare and submit your application.',
    'book.title': 'Book on WhatsApp',
    'book.lead': 'Fill in the form and tap the button. WhatsApp opens with your request ready to send, and our team replies to confirm.',
    'f.service': 'Service', 'f.choose': 'Choose a service', 'f.choose2': 'Choose',
    'f.name': 'Full name', 'f.office': 'Nearest office',
    'f.from': 'From', 'f.to': 'To', 'f.depart': 'Departure date', 'f.returnOpt': 'Return date (optional)',
    'f.passengers': 'Passengers',
    'f.pickupCity': 'Pick-up city', 'f.pickupDate': 'Pick-up date', 'f.dropoffDate': 'Return date',
    'f.country': 'Destination country', 'f.travelDate': 'Planned travel date (optional)',
    'f.schCountry': 'Country of interest', 'f.level': 'Level of study',
    'lvl.bachelor': "Bachelor's", 'lvl.master': "Master's", 'lvl.phd': 'PhD',
    'f.notes': 'Anything else? (optional)',
    'f.error': 'Please fill in the highlighted fields.',
    'f.dateError': 'The return date must be after the start date.',
    'f.submit': 'Send request on WhatsApp',
    'f.privacy': 'Your details go only to Hope Consultancy through WhatsApp. Nothing is stored on this website.',
    'offices.title': 'Our offices', 'offices.hq': 'Head office', 'offices.call': 'Call:', 'offices.email': 'Email:',
    'msg.greeting': 'Hello Hope Consultancy, I would like to make a booking request.',
    'msg.float': 'Hello Hope Consultancy, I would like some information.',
  },
  fr: {
    'nav.services': 'Services', 'nav.offers': 'Offres', 'nav.book': 'Réserver', 'nav.offices': 'Agences',
    'hero.tagline': "Évadez-vous dans un monde de possibilités",
    'svc.hotel': "Réservation d'hôtel", 'svc.hotel.desc': "Hôtels réservés pour votre voyage, au pays ou à l'étranger.",
    'svc.pickup': 'Accueil aéroport', 'svc.pickup.desc': "Un chauffeur vous attend à votre arrivée.",
    'svc.tour': 'Voyages & circuits', 'svc.tour.desc': "Forfaits vacances comme Dubaï, organisés de A à Z.",
    'dest.luxembourg': 'Luxembourg – visa de travail', 'dest.schengen': 'Pays Schengen – visa de travail',
    'offers.title': 'Offres du moment', 'offers.ask': 'Se renseigner sur cette offre',
    'f.hotelCity': 'Ville', 'f.guests': 'Personnes', 'f.checkIn': 'Arrivée', 'f.checkOut': 'Départ',
    'f.airport': 'Aéroport', 'f.arrival': "Date et heure d'arrivée", 'f.flightNo': 'Numéro de vol (facultatif)',
    'offices.wa': 'WhatsApp :', 'offices.follow': 'Suivez-nous',
    'board.title': 'Départs', 'board.status': 'Réserver',
    'board.hint': 'Touchez une destination pour commencer votre demande.',
    'board.turkey': 'Turquie', 'board.turkey.type': 'Visa touristique & affaires',
    'board.dubai': 'Dubaï', 'board.dubai.type': 'Forfaits visite',
    'board.uk': 'Royaume-Uni', 'board.uk.type': 'Études & bourses',
    'board.canada': 'Canada', 'board.canada.type': 'Visa visiteur & travail',
    'board.luxembourg': 'Luxembourg', 'board.luxembourg.type': 'Visa de travail',
    'board.schengen': 'Schengen', 'board.schengen.type': 'Visa de travail',
    'board.belarus': 'Biélorussie', 'board.belarus.type': 'Visa de travail',
    'hero.title': 'Votre voyage, en toute simplicité.',
    'hero.lead': "Billets d'avion, location de voitures, assistance visa études, travail et visite, et accompagnement pour les bourses – avec un suivi personnalisé à chaque étape.",
    'hero.cta': 'Réserver sur WhatsApp', 'hero.secondary': 'Voir nos services',
    'hero.note': 'Agences à Buea, Douala et Yaoundé · Anglais & Français',
    'services.title': 'Nos services',
    'svc.flight': "Billets d'avion", 'svc.flight.desc': 'Billets locaux et internationaux aux meilleurs tarifs disponibles.',
    'svc.car': 'Location de voiture', 'svc.car.desc': "Véhicules fiables pour la ville, les transferts aéroport et les trajets entre villes.",
    'svc.study': 'Visa études', 'svc.study.desc': "Accompagnement pour l'admission et la demande de visa étudiant.",
    'svc.work': 'Visa de travail', 'svc.work.desc': 'Accompagnement pour les demandes de visa de travail et les documents.',
    'svc.visit': 'Visa visite', 'svc.visit.desc': 'Demandes de visa touristique et visite familiale, bien préparées.',
    'svc.scholarship': 'Bourses', 'svc.scholarship.desc': "Aide pour trouver et postuler à des bourses financées à l'étranger.",
    'card.book': 'Réserver',
    'dest.title': 'Destinations populaires',
    'dest.turkey': 'Turquie – visa touristique & affaires', 'dest.dubai': 'Dubaï – forfaits visite',
    'dest.uk': 'Royaume-Uni – études & bourses', 'dest.canada': 'Canada – visa visiteur',
    'dest.belarus': 'Biélorussie – visa de travail',
    'disclaimer': "Nous ne délivrons pas de visas. Les visas sont délivrés uniquement par les ambassades et consulats ; nous vous aidons à préparer et déposer votre dossier.",
    'book.title': 'Réserver sur WhatsApp',
    'book.lead': "Remplissez le formulaire et appuyez sur le bouton. WhatsApp s'ouvre avec votre demande prête à envoyer, et notre équipe vous répond pour confirmer.",
    'f.service': 'Service', 'f.choose': 'Choisissez un service', 'f.choose2': 'Choisir',
    'f.name': 'Nom complet', 'f.office': 'Agence la plus proche',
    'f.from': 'Départ', 'f.to': 'Destination', 'f.depart': 'Date de départ', 'f.returnOpt': 'Date de retour (facultatif)',
    'f.passengers': 'Passagers',
    'f.pickupCity': 'Ville de prise en charge', 'f.pickupDate': 'Date de prise en charge', 'f.dropoffDate': 'Date de retour',
    'f.country': 'Pays de destination', 'f.travelDate': 'Date de voyage prévue (facultatif)',
    'f.schCountry': "Pays d'intérêt", 'f.level': "Niveau d'études",
    'lvl.bachelor': 'Licence', 'lvl.master': 'Master', 'lvl.phd': 'Doctorat',
    'f.notes': 'Autre chose ? (facultatif)',
    'f.error': 'Veuillez remplir les champs en surbrillance.',
    'f.dateError': 'La date de retour doit être après la date de début.',
    'f.submit': 'Envoyer la demande sur WhatsApp',
    'f.privacy': "Vos informations sont envoyées uniquement à Hope Consultancy via WhatsApp. Rien n'est enregistré sur ce site.",
    'offices.title': 'Nos agences', 'offices.hq': 'Siège', 'offices.call': 'Appel :', 'offices.email': 'E-mail :',
    'msg.greeting': 'Bonjour Hope Consultancy, je souhaite faire une demande de réservation.',
    'msg.float': "Bonjour Hope Consultancy, je souhaite avoir des informations.",
  },
};

let lang = CONFIG.defaultLang;
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;

function waLink(text) {
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.getElementById('langToggle').textContent = lang === 'en' ? 'FR' : 'EN';
  document.getElementById('waFloat').href = waLink(t('msg.float'));
  try { localStorage.setItem('hc-lang', lang); } catch (_) { /* storage unavailable */ }
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
}

/* ---------- Booking form ---------- */
const form = document.getElementById('bookingForm');
const serviceSelect = document.getElementById('service');
const errorBox = document.getElementById('formError');

function showServiceFields() {
  const svc = serviceSelect.value;
  form.querySelectorAll('fieldset[data-for]').forEach((fs) => {
    const active = svc !== '' && fs.dataset.for.split(' ').includes(svc);
    fs.hidden = !active;
    fs.disabled = !active; // disabled fieldsets are skipped by validation and by the message
  });
}

function labelFor(input) {
  const label = form.querySelector(`label[for="${input.id}"]`);
  return label ? label.textContent.replace(/\s*\((optional|facultatif)\)\s*$/i, '') : input.name;
}

function displayValue(input) {
  if (input.tagName === 'SELECT') return input.options[input.selectedIndex].textContent;
  if (input.type === 'date' && input.value) {
    return new Date(input.value + 'T00:00').toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  if (input.type === 'datetime-local' && input.value) {
    return new Date(input.value).toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
  if (input.type === 'month' && input.value) {
    return new Date(input.value + '-01T00:00').toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { month: 'long', year: 'numeric' });
  }
  return input.value.trim();
}

function activeInputs() {
  return [...form.querySelectorAll('input, select, textarea')].filter((el) => !el.closest('fieldset:disabled'));
}

function validate() {
  let ok = true;
  form.querySelectorAll('.field.invalid').forEach((f) => f.classList.remove('invalid'));
  activeInputs().forEach((el) => {
    if (!el.checkValidity() || (el.required && !el.value.trim())) {
      el.closest('.field').classList.add('invalid');
      ok = false;
    }
  });
  errorBox.textContent = t('f.error');

  // Date ranges: end must not be before start.
  const pairs = [['depart', 'return'], ['pickupDate', 'dropoffDate'], ['checkIn', 'checkOut']];
  pairs.forEach(([a, b]) => {
    const start = document.getElementById(a), end = document.getElementById(b);
    if (!start.closest('fieldset:disabled') && start.value && end.value && end.value < start.value) {
      end.closest('.field').classList.add('invalid');
      errorBox.textContent = t('f.dateError');
      ok = false;
    }
  });

  errorBox.hidden = ok;
  return ok;
}

function buildMessage() {
  const lines = [t('msg.greeting'), ''];
  activeInputs().forEach((el) => {
    const value = displayValue(el);
    if (value) lines.push(`*${labelFor(el)}:* ${value}`);
  });
  return lines.join('\n');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validate()) {
    const first = form.querySelector('.field.invalid input, .field.invalid select');
    if (first) first.focus();
    return;
  }
  window.open(waLink(buildMessage()), '_blank', 'noopener');
});

form.addEventListener('input', (e) => {
  const field = e.target.closest('.field');
  if (field) field.classList.remove('invalid');
});

serviceSelect.addEventListener('change', showServiceFields);

// Pre-select a service (and optionally a country), then jump to the form.
function startBooking(service, country) {
  serviceSelect.value = service;
  showServiceFields();
  if (country) document.getElementById('country').value = country;
  document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('name').focus({ preventScroll: true }), 400);
}

document.querySelectorAll('[data-book]').forEach((btn) => {
  btn.addEventListener('click', () => startBooking(btn.dataset.book, btn.dataset.country));
});

// No past dates.
const today = new Date();
const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString();
form.querySelectorAll('input[type="date"]').forEach((el) => { el.min = iso.slice(0, 10); });
form.querySelectorAll('input[type="month"]').forEach((el) => { el.min = iso.slice(0, 7); });
form.querySelectorAll('input[type="datetime-local"]').forEach((el) => { el.min = iso.slice(0, 16); });

document.getElementById('langToggle').addEventListener('click', () => applyLang(lang === 'en' ? 'fr' : 'en'));
document.getElementById('year').textContent = today.getFullYear();

let saved = null;
try { saved = localStorage.getItem('hc-lang'); } catch (_) { /* storage unavailable */ }
const browserFr = (navigator.language || '').toLowerCase().startsWith('fr');
applyLang(saved || (browserFr ? 'fr' : CONFIG.defaultLang));
showServiceFields();
