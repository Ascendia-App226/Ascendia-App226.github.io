/* Ascendia - textes FR / EN */
(function () {
  'use strict';

  var T = {
    fr: {
      slogan_intro: 'Toute grande histoire commence par un premier match.',
      slogan_main: 'Chaque match, une marche de plus.',
      create_account: 'Créer un compte',
      sign_in: 'Se connecter',
      back: 'Retour',
      next: 'Suivant',
      start: 'Commencer',
      skip: 'Passer',
      refresh: 'Actualiser',
      sign_out: 'Se déconnecter',
      copy: 'Copier',
      copied: 'Copié',
      share: 'Partager',
      show: 'Afficher',
      hide: 'Masquer',
      footer_note: 'Site indépendant, non affilié à Konami. Réservé aux 18 ans et plus.',
      step_of: 'Étape {n} sur {total}',

      reg1_title: 'Ton compte',
      reg2_title: 'Ton jeu et tes paiements',
      reg3_title: 'Ta preuve de joueur',
      f_pseudo: 'Pseudo Ascendia',
      h_pseudo: '3 à 20 caractères : lettres, chiffres, _ et -',
      f_password: 'Mot de passe',
      h_password: '8 caractères minimum',
      f_password2: 'Confirme le mot de passe',
      f_ef_pseudo: 'Pseudo eFootball',
      f_ef_id: 'ID eFootball',
      h_ef_id: 'Tu le trouves sur ton profil dans eFootball.',
      f_operator: 'Opérateur de paiement',
      wave: 'Wave',
      orange: 'Orange Money',
      f_pay_number: 'Numéro de paiement',
      h_pay_number: 'Le numéro Wave ou Orange Money depuis lequel tu paieras, et sur lequel tu recevras tes gains.',
      same_whatsapp: 'C’est aussi mon numéro WhatsApp',
      f_whatsapp: 'Numéro WhatsApp',
      f_birth: 'Date de naissance',
      h_birth: 'Réservé aux 18 ans et plus.',
      f_lang: 'Langue',
      f_referral: 'Code de parrainage (facultatif)',
      proof_intro: 'Envoie une capture de ton profil eFootball où l’on voit ton ID et ton pseudo. L’organisateur la vérifie pour valider ton compte.',
      choose_proof: 'Choisir une capture',
      change_proof: 'Changer de capture',
      proof_later: 'Je l’enverrai plus tard',
      submit_register: 'Créer mon compte',
      reg_note: 'Le règlement complet sera publié avant l’ouverture des saisons.',
      has_account: 'Déjà un compte ?',
      no_account: 'Pas encore de compte ?',

      login_title: 'Connexion',
      forgot: 'Mot de passe oublié ?',
      forgot_text: 'Contacte l’organisateur avec ton pseudo : il vérifiera ton identité et t’aidera à récupérer ton compte. Les codes de secours arriveront dans une prochaine version.',

      pending_title: 'Ton compte est en cours de validation',
      pending_text: 'L’organisateur vérifie ta capture d’ID. Tu seras prévenu dès que c’est fait.',
      ck_profile: 'Profil créé',
      ck_proof_ok: 'Capture envoyée',
      ck_proof_todo: 'Capture à envoyer',
      ck_validation: 'Validation par l’organisateur',
      proof_sent: 'Capture envoyée. Merci !',
      blocked_title: 'Compte indisponible',
      blocked_text: 'Ton compte est suspendu ou exclu. Contacte l’organisateur.',

      tut1_t: 'Bienvenue dans Ascendia',
      tut1_b: 'La compétition eFootball en 1 contre 1 où seul le niveau compte. Chaque match, une marche de plus.',
      tut2_t: 'Cinq divisions',
      tut2_b: 'Ambre, Jade, Saphir, Rubis, Améthyste. Tu montes d’une division quand tu finis parmi les meilleurs de la saison.',
      tut3_t: 'Une saison, une poule de 8',
      tut3_b: 'Tu affrontes les 7 autres joueurs de ta poule, avec 48 heures par journée. Les trois premiers de chaque poule sont récompensés.',
      tut4_t: 'Paiement et fair-play',
      tut4_b: 'Tu réserves ta place et tu paies depuis ton numéro enregistré. Tu confirmes les scores avec ton adversaire. Le respect passe avant le résultat.',

      hello: 'Salut {pseudo}',
      division_name: 'Division {name}',
      season_none: 'Aucune saison ouverte pour le moment. Les annonces arrivent ici.',
      season_payment: '{name} : la période de paiement est ouverte.',
      season_second_wave: '{name} : dernière vague de paiement.',
      season_playing: '{name} est en cours.',
      season_draft: '{name} se prépare.',
      season_finished: '{name} est terminée.',
      tab_home: 'Accueil',
      tab_profile: 'Profil',
      info: 'Info',
      notifications: 'Notifications',
      no_notifications: 'Aucune notification pour le moment.',
      no_announcements: 'Aucune annonce pour le moment.',
      urgent: 'Urgent',

      profile_title: 'Profil',
      my_code: 'Mon code de parrainage',
      replay_tuto: 'Revoir le didacticiel',
      language: 'Langue',
      change_photo: 'Changer la photo',
      photo_saved: 'Photo enregistrée.',
      photo_error: 'La photo n’a pas pu être enregistrée.',
      version: 'Version {v}',

      diag_title: 'Diagnostic',
      diag_copy: 'Copier le diagnostic',
      diag_clear: 'Effacer',
      diag_none: 'Aucune erreur enregistrée.',

      e_required: 'Complète ce champ.',
      e_pseudo_format: 'Le pseudo doit faire 3 à 20 caractères (lettres, chiffres, _ ou -) et commencer par une lettre ou un chiffre.',
      e_pseudo_taken: 'Ce pseudo est déjà pris. Essaie-en un autre.',
      e_password_short: 'Le mot de passe doit faire au moins 8 caractères.',
      e_password_match: 'Les deux mots de passe sont différents.',
      e_number: 'Entre un numéro valide (8 chiffres au minimum, sans l’indicatif).',
      e_birth: 'Entre ta date de naissance.',
      e_age: 'Ascendia est réservé aux 18 ans et plus.',
      e_referral: 'Ce code de parrainage n’existe pas.',
      e_operator: 'Choisis Wave ou Orange Money.',
      e_network: 'Pas de connexion. Vérifie ton réseau puis réessaie.',
      e_login: 'Pseudo ou mot de passe incorrect.',
      e_confirm_email: 'La création de compte n’est pas encore ouverte. Préviens l’organisateur.',
      e_rate: 'Trop d’essais. Attends quelques minutes puis réessaie.',
      e_generic: 'Une erreur est survenue. Réessaie. Si ça continue, ouvre le diagnostic et envoie-le à l’organisateur.',
      e_upload: 'La capture n’a pas pu être envoyée. Tu pourras la renvoyer depuis l’écran suivant.'
    },

    en: {
      slogan_intro: 'Every great story starts with a first match.',
      slogan_main: 'Every match, one more step.',
      create_account: 'Create an account',
      sign_in: 'Sign in',
      back: 'Back',
      next: 'Next',
      start: 'Start',
      skip: 'Skip',
      refresh: 'Refresh',
      sign_out: 'Sign out',
      copy: 'Copy',
      copied: 'Copied',
      share: 'Share',
      show: 'Show',
      hide: 'Hide',
      footer_note: 'Independent site, not affiliated with Konami. 18 and over only.',
      step_of: 'Step {n} of {total}',

      reg1_title: 'Your account',
      reg2_title: 'Your game and payments',
      reg3_title: 'Your player proof',
      f_pseudo: 'Ascendia username',
      h_pseudo: '3 to 20 characters: letters, digits, _ and -',
      f_password: 'Password',
      h_password: 'At least 8 characters',
      f_password2: 'Confirm password',
      f_ef_pseudo: 'eFootball username',
      f_ef_id: 'eFootball ID',
      h_ef_id: 'You can find it on your eFootball profile.',
      f_operator: 'Payment operator',
      wave: 'Wave',
      orange: 'Orange Money',
      f_pay_number: 'Payment number',
      h_pay_number: 'The Wave or Orange Money number you will pay from, and where you will receive your prizes.',
      same_whatsapp: 'This is also my WhatsApp number',
      f_whatsapp: 'WhatsApp number',
      f_birth: 'Date of birth',
      h_birth: '18 and over only.',
      f_lang: 'Language',
      f_referral: 'Referral code (optional)',
      proof_intro: 'Send a screenshot of your eFootball profile showing your ID and username. The organizer checks it to validate your account.',
      choose_proof: 'Choose a screenshot',
      change_proof: 'Change screenshot',
      proof_later: 'I will send it later',
      submit_register: 'Create my account',
      reg_note: 'The full rules will be published before seasons open.',
      has_account: 'Already have an account?',
      no_account: 'No account yet?',

      login_title: 'Sign in',
      forgot: 'Forgot your password?',
      forgot_text: 'Contact the organizer with your username: they will verify your identity and help you recover your account. Recovery codes are coming in a future version.',

      pending_title: 'Your account is being validated',
      pending_text: 'The organizer is checking your ID screenshot. You will be notified as soon as it is done.',
      ck_profile: 'Profile created',
      ck_proof_ok: 'Screenshot sent',
      ck_proof_todo: 'Screenshot to send',
      ck_validation: 'Validation by the organizer',
      proof_sent: 'Screenshot sent. Thank you!',
      blocked_title: 'Account unavailable',
      blocked_text: 'Your account is suspended or banned. Contact the organizer.',

      tut1_t: 'Welcome to Ascendia',
      tut1_b: 'The 1-vs-1 eFootball competition where only skill counts. Every match, one more step.',
      tut2_t: 'Five divisions',
      tut2_b: 'Amber, Jade, Sapphire, Ruby, Amethyst. You move up a division when you finish among the best of the season.',
      tut3_t: 'One season, one pool of 8',
      tut3_b: 'You face the 7 other players in your pool, with 48 hours per matchday. The top three of each pool are rewarded.',
      tut4_t: 'Payment and fair play',
      tut4_b: 'You reserve your spot and pay from your registered number. You confirm scores with your opponent. Respect comes before the result.',

      hello: 'Hi {pseudo}',
      division_name: '{name} division',
      season_none: 'No season is open right now. Announcements will appear here.',
      season_payment: '{name}: the payment period is open.',
      season_second_wave: '{name}: last payment wave.',
      season_playing: '{name} is under way.',
      season_draft: '{name} is being prepared.',
      season_finished: '{name} is over.',
      tab_home: 'Home',
      tab_profile: 'Profile',
      info: 'Info',
      notifications: 'Notifications',
      no_notifications: 'No notifications yet.',
      no_announcements: 'No announcements yet.',
      urgent: 'Urgent',

      profile_title: 'Profile',
      my_code: 'My referral code',
      replay_tuto: 'Replay the tutorial',
      language: 'Language',
      change_photo: 'Change photo',
      photo_saved: 'Photo saved.',
      photo_error: 'The photo could not be saved.',
      version: 'Version {v}',

      diag_title: 'Diagnostics',
      diag_copy: 'Copy diagnostics',
      diag_clear: 'Clear',
      diag_none: 'No errors recorded.',

      e_required: 'Fill in this field.',
      e_pseudo_format: 'The username must be 3 to 20 characters (letters, digits, _ or -) and start with a letter or digit.',
      e_pseudo_taken: 'This username is taken. Try another one.',
      e_password_short: 'The password must be at least 8 characters.',
      e_password_match: 'The two passwords do not match.',
      e_number: 'Enter a valid number (at least 8 digits, without the country code).',
      e_birth: 'Enter your date of birth.',
      e_age: 'Ascendia is for people aged 18 and over.',
      e_referral: 'This referral code does not exist.',
      e_operator: 'Choose Wave or Orange Money.',
      e_network: 'No connection. Check your network and try again.',
      e_login: 'Wrong username or password.',
      e_confirm_email: 'Account creation is not open yet. Let the organizer know.',
      e_rate: 'Too many attempts. Wait a few minutes and try again.',
      e_generic: 'Something went wrong. Try again. If it keeps happening, open diagnostics and send them to the organizer.',
      e_upload: 'The screenshot could not be sent. You can send it again from the next screen.'
    }
  };

  var lang = 'fr';
  try {
    var saved = localStorage.getItem('asc.lang');
    if (saved === 'fr' || saved === 'en') lang = saved;
    else if ((navigator.language || '').toLowerCase().indexOf('en') === 0) lang = 'en';
  } catch (e) { /* ignoré */ }

  window.I18N = {
    lang: function () { return lang; },
    set: function (l) {
      if (l !== 'fr' && l !== 'en') return;
      lang = l;
      try { localStorage.setItem('asc.lang', l); } catch (e) { /* ignoré */ }
      document.documentElement.lang = l;
    },
    t: function (key, vars) {
      var s = (T[lang] && T[lang][key]) || T.fr[key] || key;
      if (vars) Object.keys(vars).forEach(function (k) { s = s.split('{' + k + '}').join(vars[k]); });
      return s;
    }
  };
  document.documentElement.lang = lang;
})();
/* Ascendia - client Supabase minimal (sans dépendance) */
(function () {
  'use strict';

  var URL_BASE = 'https://dxhthvmubidybjlpjisb.supabase.co';
  var KEY = 'sb_publishable_vQpYAYHbt0NKJ0Eiz2cU2Q_LZPP3Bq_';
  var LS = 'asc.session';

  var session = null;
  try { session = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) { session = null; }

  function save(s) {
    session = s;
    try {
      if (s) localStorage.setItem(LS, JSON.stringify(s));
      else localStorage.removeItem(LS);
    } catch (e) { /* stockage plein ou bloqué */ }
  }

  function ApiError(message, status, code, raw) {
    this.name = 'ApiError';
    this.message = message;
    this.status = status;
    this.code = code;
    this.raw = raw;
  }
  ApiError.prototype = Object.create(Error.prototype);

  function normalize(s) {
    return {
      access_token: s.access_token,
      refresh_token: s.refresh_token,
      expires_at: s.expires_at || (Math.floor(Date.now() / 1000) + (s.expires_in || 3600)),
      user: s.user || (session && session.user) || null
    };
  }

  async function raw(path, opt) {
    opt = opt || {};
    var headers = Object.assign({ apikey: KEY }, opt.headers || {});
    if (opt.token) headers.Authorization = 'Bearer ' + opt.token;
    var body;
    if (opt.body instanceof Blob) {
      body = opt.body;
    } else if (opt.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(opt.body);
    }
    var res;
    try {
      res = await fetch(URL_BASE + path, { method: opt.method || 'GET', headers: headers, body: body });
    } catch (e) {
      throw new ApiError('network', 0, 'network', String(e));
    }
    var text = await res.text();
    var data = null;
    if (text) { try { data = JSON.parse(text); } catch (e) { data = text; } }
    if (!res.ok) {
      var msg = (data && (data.message || data.msg || data.error_description || data.error)) || res.statusText;
      var code = (data && (data.error_code || data.code)) || String(res.status);
      throw new ApiError(msg, res.status, code, data);
    }
    return data;
  }

  async function token() {
    if (!session) return null;
    var now = Math.floor(Date.now() / 1000);
    if (session.expires_at - now < 60) {
      try {
        var s = await raw('/auth/v1/token?grant_type=refresh_token', {
          method: 'POST', body: { refresh_token: session.refresh_token }
        });
        save(normalize(s));
      } catch (e) {
        if (e.status >= 400 && e.status < 500) save(null);
        throw e;
      }
    }
    return session ? session.access_token : null;
  }

  async function authed(path, opt) {
    opt = opt || {};
    opt.token = await token();
    return raw(path, opt);
  }

  var SB = {
    user: function () { return session ? session.user : null; },
    hasSession: function () { return !!session; },

    signUp: async function (email, password, data) {
      var r = await raw('/auth/v1/signup', { method: 'POST', body: { email: email, password: password, data: data } });
      if (r && r.access_token) save(normalize(r));
      return r;
    },
    signIn: async function (email, password) {
      var r = await raw('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: email, password: password } });
      save(normalize(r));
      return r;
    },
    signOut: async function () {
      try { if (session) await raw('/auth/v1/logout', { method: 'POST', token: session.access_token }); } catch (e) { /* ignoré */ }
      save(null);
    },

    select: function (table, query) {
      return authed('/rest/v1/' + table + '?' + (query || ''));
    },
    patch: function (table, filter, values) {
      return authed('/rest/v1/' + table + '?' + filter, {
        method: 'PATCH', body: values, headers: { Prefer: 'return=minimal' }
      });
    },
    rpc: async function (name, args, anonymous) {
      var opt = { method: 'POST', body: args || {} };
      if (anonymous || !session) return raw('/rest/v1/rpc/' + name, opt);
      return authed('/rest/v1/rpc/' + name, opt);
    },

    upload: function (bucket, path, blob, contentType) {
      var safe = path.split('/').map(encodeURIComponent).join('/');
      return authed('/storage/v1/object/' + bucket + '/' + safe, {
        method: 'POST', body: blob, headers: { 'Content-Type': contentType, 'x-upsert': 'true' }
      });
    },
    publicUrl: function (bucket, path) {
      return URL_BASE + '/storage/v1/object/public/' + bucket + '/' + path.split('/').map(encodeURIComponent).join('/');
    }
  };

  window.SB = SB;
  window.ApiError = ApiError;
})();
/* Ascendia - application (version 0.1) */
(function () {
  'use strict';

  var VERSION = '0.1.0';
  var EMAIL_DOMAIN = 'ascendia-app226.github.io';
  var t = function (k, v) { return I18N.t(k, v); };

  var PSEUDO_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{2,19}$/;
  var DIVS = {
    1: { code: 'ambre', fr: 'Ambre', en: 'Amber', color: '#FFB000' },
    2: { code: 'jade', fr: 'Jade', en: 'Jade', color: '#00A878' },
    3: { code: 'saphir', fr: 'Saphir', en: 'Sapphire', color: '#2F6BFF' },
    4: { code: 'rubis', fr: 'Rubis', en: 'Ruby', color: '#E0245E' },
    5: { code: 'amethyste', fr: 'Améthyste', en: 'Amethyst', color: '#9B5DE5' }
  };
  var SHAPES = {
    ambre: '12,2 21,7 21,17 12,22 3,17 3,7',
    jade: '8,3 16,3 21,8 21,16 16,21 8,21 3,16 3,8',
    saphir: '12,2 22,10 12,22 2,10',
    rubis: '12,3 19,6 22,13 16,21 8,21 2,13 5,6',
    amethyste: '12,1 17,7 17,17 12,23 7,17 7,7'
  };
  var ICONS = {
    bell: 'M12 3a6 6 0 0 0-6 6v3.6L4.5 16h15L18 12.6V9a6 6 0 0 0-6-6zm-2 15a2 2 0 0 0 4 0h-4z',
    info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
    home: 'M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3l9-8z',
    user: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4 0-8 2-8 5v2h16v-2c0-3-4-5-8-5z'
  };

  var S = { profile: null, priv: null, unread: 0 };
  var R = null; // état de l'inscription

  /* ---------- utilitaires ---------- */
  function logError(e, ctx) {
    try {
      var list = JSON.parse(localStorage.getItem('asc.errs') || '[]');
      list.push({
        t: new Date().toISOString(), ctx: ctx || '', hash: location.hash,
        msg: String((e && e.message) || e), code: e && e.code, status: e && e.status,
        raw: e && e.raw ? JSON.stringify(e.raw).slice(0, 300) : undefined
      });
      localStorage.setItem('asc.errs', JSON.stringify(list.slice(-20)));
    } catch (x) { /* ignoré */ }
  }
  window.addEventListener('error', function (ev) { logError(ev.error || ev.message, 'window'); });
  window.addEventListener('unhandledrejection', function (ev) { logError(ev.reason, 'promise'); });

  function el(tag, props) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), v);
        else if (k === 'value') n.value = v;
        else if (k === 'checked') n.checked = !!v;
        else if (k === 'disabled') n.disabled = !!v;
        else n.setAttribute(k, v === true ? '' : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(n, arguments[i]);
    return n;
  }
  function append(n, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(n, x); }); return; }
    n.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  var root = document.getElementById('app');
  function mount(node) { root.textContent = ''; root.appendChild(node); window.scrollTo(0, 0); }
  function toast(msg) {
    var n = el('div', { class: 'toast', role: 'status', text: msg });
    document.body.appendChild(n);
    setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 2600);
  }
  function svgEl(name, attrs) {
    var n = document.createElementNS('http://www.w3.org/2000/svg', name);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function gem(code, size) {
    var s = svgEl('svg', { viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': 'true' });
    var color = DIVS[{ ambre: 1, jade: 2, saphir: 3, rubis: 4, amethyste: 5 }[code]].color;
    s.appendChild(svgEl('polygon', { points: SHAPES[code], fill: color }));
    s.appendChild(svgEl('circle', { cx: 9, cy: 8, r: 2.4, fill: '#ffffff', opacity: 0.35 }));
    return s;
  }
  function icon(name, size) {
    var s = svgEl('svg', { viewBox: '0 0 24 24', width: size || 22, height: size || 22, fill: 'currentColor', 'aria-hidden': 'true' });
    s.appendChild(svgEl('path', { d: ICONS[name] }));
    return s;
  }
  function divName(id) { var d = DIVS[id] || DIVS[1]; return d[I18N.lang()] || d.fr; }
  function digits(s) { return String(s || '').replace(/\D/g, ''); }
  function emailOf(pseudo) { return String(pseudo).toLowerCase() + '@' + EMAIL_DOMAIN; }
  function fmtDate(iso) {
    try { return new Date(iso).toLocaleString(I18N.lang() === 'en' ? 'en-GB' : 'fr-FR', { dateStyle: 'short', timeStyle: 'short' }); }
    catch (e) { return iso; }
  }
  function ageOk(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return null;
    var b = new Date(+m[1], +m[2] - 1, +m[3]);
    var lim = new Date(); lim.setFullYear(lim.getFullYear() - 18);
    return b <= lim;
  }
  function maxBirth() {
    var d = new Date(); d.setFullYear(d.getFullYear() - 18);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function humanError(e) {
    logError(e);
    if (!e) return t('e_generic');
    var c = e.code, m = String(e.message || '').toLowerCase();
    if (c === 'network') return t('e_network');
    if (c === 'invalid_credentials' || m.indexOf('invalid login') >= 0) return t('e_login');
    if (c === 'email_not_confirmed' || m.indexOf('not confirmed') >= 0) return t('e_confirm_email');
    if (c === 'over_request_rate_limit' || c === 'over_email_send_rate_limit' || e.status === 429) return t('e_rate');
    if (c === 'user_already_exists' || m.indexOf('already registered') >= 0) return t('e_pseudo_taken');
    if (c === 'weak_password') return t('e_password_short');
    return t('e_generic');
  }
  function withBusy(btn, fn) {
    return async function () {
      if (btn.disabled) return;
      btn.disabled = true;
      try { await fn(); } finally { btn.disabled = false; }
    };
  }

  /* ---------- images : compression côté téléphone ---------- */
  function loadBitmap(file) {
    if (window.createImageBitmap) return createImageBitmap(file);
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), i = new Image();
      i.onload = function () { URL.revokeObjectURL(u); res(i); };
      i.onerror = rej; i.src = u;
    });
  }
  async function compress(file, o) {
    var bmp = await loadBitmap(file);
    var w = bmp.width, h = bmp.height, sx = 0, sy = 0, sw = w, sh = h;
    if (o.square) { var s = Math.min(w, h); sx = (w - s) / 2; sy = (h - s) / 2; sw = s; sh = s; w = s; h = s; }
    var scale = Math.min(1, o.max / Math.max(w, h)), q = 0.8, blob = null;
    for (var i = 0; i < 9; i++) {
      var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
      var c = document.createElement('canvas'); c.width = cw; c.height = ch;
      c.getContext('2d').drawImage(bmp, sx, sy, sw, sh, 0, 0, cw, ch);
      blob = await new Promise(function (r) { c.toBlob(r, 'image/jpeg', q); });
      if (blob && blob.size <= o.bytes) return blob;
      if (q > 0.5) q -= 0.1; else scale *= 0.85;
    }
    return blob;
  }

  /* ---------- données du joueur ---------- */
  async function loadMe() {
    var u = SB.user();
    if (!u) return false;
    var res = await Promise.all([
      SB.select('profiles', 'id=eq.' + u.id + '&select=*'),
      SB.select('profile_private', 'id=eq.' + u.id + '&select=*')
    ]);
    S.profile = res[0][0] || null;
    S.priv = res[1][0] || null;
    if (S.priv && S.priv.lang) I18N.set(S.priv.lang);
    return !!S.profile;
  }
  async function refreshUnread() {
    try {
      var rows = await SB.select('notifications', 'select=id&read_at=is.null&limit=99');
      S.unread = rows.length;
    } catch (e) { logError(e, 'unread'); }
  }
  function landing() {
    var p = S.profile;
    if (!p) return '/connexion';
    if (p.status === 'pending') return '/attente';
    if (p.status === 'suspended' || p.status === 'banned') return '/suspendu';
    if (S.priv && !S.priv.tutorial_done) return '/didacticiel';
    return '/accueil';
  }
  function stateOf() {
    var p = S.profile;
    if (!p) return 'none';
    if (p.status === 'pending') return 'pending';
    if (p.status === 'suspended' || p.status === 'banned') return 'blocked';
    return 'active';
  }

  /* ---------- routage ---------- */
  var routes = {};
  function goto(path) { if (location.hash === '#' + path) route(); else location.hash = '#' + path; }
  async function route() {
    var path = (location.hash || '#/').slice(1) || '/';
    var fn = routes[path] || routes['/'];
    try { await fn(); } catch (e) { logError(e, 'route ' + path); showFatal(e); }
  }
  function showFatal(e) {
    mount(el('main', { class: 'screen' },
      el('div', { class: 'center-col' },
        el('p', { class: 'banner', role: 'alert', text: humanError(e) }),
        el('button', { class: 'btn btn-primary', text: t('refresh'), onclick: function () { location.reload(); } }),
        el('button', { class: 'btn btn-ghost', text: t('diag_title'), onclick: function () { goto('/diag'); } }))));
  }
  function authed(fn, allowed) {
    return async function () {
      if (!SB.user()) { goto('/connexion'); return; }
      if (!S.profile) {
        var ok = false;
        try { ok = await loadMe(); } catch (e) { if (e.status === 401 || e.status === 403) { await SB.signOut(); goto('/connexion'); return; } throw e; }
        if (!ok) { await SB.signOut(); goto('/connexion'); return; }
      }
      var st = stateOf();
      if (allowed.indexOf(st) < 0) { goto(landing()); return; }
      if (st === 'active' && fn.needsTutorial !== false && S.priv && !S.priv.tutorial_done && !fn.allowBeforeTutorial) { goto('/didacticiel'); return; }
      await fn();
    };
  }

  /* ---------- briques d'interface ---------- */
  function langToggle() {
    function btn(code, label) {
      return el('button', {
        type: 'button', 'aria-pressed': String(I18N.lang() === code), text: label,
        onclick: function () { I18N.set(code); route(); }
      });
    }
    return el('div', { class: 'lang-toggle' }, btn('fr', 'FR'), btn('en', 'EN'));
  }
  function field(id, label, o) {
    var input = el('input', {
      class: 'input', id: id, type: o.type || 'text', value: o.value || '', autocomplete: o.autocomplete || 'off',
      inputmode: o.inputmode, placeholder: o.placeholder, maxlength: o.maxlength, max: o.max,
      'aria-invalid': o.error ? 'true' : null, 'aria-describedby': id + '-h',
      oninput: function (e) { if (o.onInput) o.onInput(e.target.value); }
    });
    var control = input;
    if (o.password) {
      var toggle = el('button', {
        type: 'button', class: 'btn btn-ghost btn-small', text: t('show'), 'aria-pressed': 'false',
        onclick: function () {
          var show = input.type === 'password';
          input.type = show ? 'text' : 'password';
          toggle.textContent = show ? t('hide') : t('show');
          toggle.setAttribute('aria-pressed', String(show));
        }
      });
      control = el('div', { class: 'input-row' }, input, toggle);
    }
    if (o.prefix) control = el('div', { class: 'input-row' }, el('span', { class: 'prefix', text: o.prefix }), input);
    return el('div', { class: 'field' },
      el('label', { for: id, text: label }),
      control,
      o.hint ? el('span', { class: 'hint', id: id + '-h', text: o.hint }) : null,
      o.error ? el('span', { class: 'err', role: 'alert', text: t(o.error) }) : null);
  }
  function appHeader() {
    var bell = el('button', { class: 'icon-btn', 'aria-label': t('notifications'), onclick: function () { goto('/notifications'); } },
      icon('bell'), S.unread > 0 ? el('span', { class: 'badge', text: S.unread > 9 ? '9+' : String(S.unread) }) : null);
    var info = el('button', { class: 'icon-btn', 'aria-label': t('info'), onclick: function () { goto('/info'); } }, icon('info'));
    return el('div', { class: 'header' },
      el('div', { class: 'brand' }, el('img', { src: 'logo.png', alt: '', width: 34, height: 34 }), 'Ascendia'),
      el('div', { class: 'header-actions' }, info, bell));
  }
  function tabs(current) {
    function tab(path, name, label, ic) {
      return el('button', { 'aria-current': current === name ? 'page' : null, onclick: function () { goto(path); } }, icon(ic, 22), label);
    }
    return el('nav', { class: 'tabs', 'aria-label': 'Navigation' },
      el('div', { class: 'tabs-inner' }, tab('/accueil', 'home', t('tab_home'), 'home'), tab('/profil', 'profile', t('tab_profile'), 'user')));
  }
  function appScreen(current, title, children) {
    return el('div', null,
      el('main', { class: 'screen app' }, appHeader(), title ? el('h1', { class: 'title', text: title }) : null, children),
      tabs(current));
  }

  /* ---------- accueil visiteur ---------- */
  routes['/'] = async function () {
    if (SB.user()) {
      try { if (!S.profile) await loadMe(); } catch (e) { logError(e, 'boot'); }
      if (S.profile) { goto(landing()); return; }
    }
    mount(el('main', { class: 'screen splash' },
      el('div', { class: 'dawn', 'aria-hidden': 'true' }),
      langToggle(),
      el('div', { class: 'splash-body' },
        el('img', { class: 'splash-logo', src: 'logo.png', alt: 'Ascendia', width: 132, height: 132 }),
        el('div', { class: 'wordmark', text: 'Ascendia' }),
        el('h1', { class: 'slogan', text: t('slogan_intro') }),
        el('div', { class: 'stairs', 'aria-hidden': 'true' }, el('i'), el('i'), el('i'), el('i'), el('i'))),
      el('div', { class: 'splash-actions' },
        el('button', { class: 'btn btn-primary', text: t('create_account'), onclick: function () { R = null; goto('/inscription'); } }),
        el('button', { class: 'btn btn-ghost', text: t('sign_in'), onclick: function () { goto('/connexion'); } })),
      el('p', { class: 'fine', text: t('footer_note') })));
  };

  /* ---------- inscription ---------- */
  function newReg() {
    return {
      step: 1, errors: {}, banner: '',
      d: { pseudo: '', password: '', password2: '', efPseudo: '', efId: '', operator: '', pay: '', sameWa: true, wa: '', birth: '', ref: '', proof: null, proofUrl: null }
    };
  }
  routes['/inscription'] = async function () {
    if (SB.user() && S.profile) { goto(landing()); return; }
    if (!R) R = newReg();
    renderRegister();
  };
  function numOk(v) { var n = digits(v); return n.length >= 8 && n.length <= 12; }

  async function nextStep() {
    var d = R.d, e = {};
    R.banner = '';
    try {
      if (R.step === 1) {
        if (!PSEUDO_RE.test(d.pseudo)) e.pseudo = 'e_pseudo_format';
        if ((d.password || '').length < 8) e.password = 'e_password_short';
        else if (d.password !== d.password2) e.password2 = 'e_password_match';
        if (!e.pseudo) {
          var free = await SB.rpc('pseudo_available', { p_pseudo: d.pseudo }, true);
          if (!free) e.pseudo = 'e_pseudo_taken';
        }
      } else if (R.step === 2) {
        if ((d.efPseudo || '').trim().length < 2) e.efPseudo = 'e_required';
        if ((d.efId || '').trim().length < 3) e.efId = 'e_required';
        if (!d.operator) e.operator = 'e_operator';
        if (!numOk(d.pay)) e.pay = 'e_number';
        if (!d.sameWa && !numOk(d.wa)) e.wa = 'e_number';
        var age = ageOk(d.birth);
        if (age === null) e.birth = 'e_birth'; else if (!age) e.birth = 'e_age';
        if (!e.birth && (d.ref || '').trim()) {
          var valid = await SB.rpc('referral_code_valid', { p_code: d.ref }, true);
          if (!valid) e.ref = 'e_referral';
        }
      }
    } catch (err) { R.banner = humanError(err); renderRegister(); return; }
    R.errors = e;
    if (Object.keys(e).length === 0) R.step += 1;
    renderRegister();
  }

  async function submitRegister() {
    var d = R.d;
    R.banner = '';
    try {
      var email = emailOf(d.pseudo);
      var meta = {
        pseudo: d.pseudo, efootball_pseudo: d.efPseudo.trim(), efootball_id: d.efId.trim(),
        whatsapp: digits(d.sameWa ? d.pay : d.wa), pay_number: digits(d.pay), pay_operator: d.operator,
        birth_date: d.birth, lang: I18N.lang(), referral_code: (d.ref || '').trim()
      };
      await SB.signUp(email, d.password, meta);
      if (!SB.user()) await SB.signIn(email, d.password);
      var uid = SB.user().id;
      if (d.proof) {
        try {
          var blob = await compress(d.proof, { max: 1400, bytes: 300000 });
          await SB.upload('proofs', uid + '/id.jpg', blob, 'image/jpeg');
          await SB.patch('profile_private', 'id=eq.' + uid, { id_proof_path: uid + '/id.jpg' });
        } catch (upErr) { logError(upErr, 'upload'); toast(t('e_upload')); }
      }
      await loadMe();
      R = null;
      goto('/attente');
    } catch (err) {
      R.banner = humanError(err);
      renderRegister();
    }
  }

  function renderRegister() {
    var d = R.d, e = R.errors, step = R.step;
    var kids = [];
    kids.push(el('div', { class: 'topbar' },
      el('button', { class: 'back', text: t('back'), onclick: function () { if (R.step > 1) { R.step -= 1; R.errors = {}; renderRegister(); } else { goto('/'); } } }),
      langToggle()));
    var bars = [];
    for (var i = 1; i <= 3; i++) bars.push(el('i', { class: i <= step ? 'on' : '' }));
    kids.push(el('div', { class: 'progress', 'aria-hidden': 'true' }, bars));
    kids.push(el('div', { class: 'step-label', text: t('step_of', { n: step, total: 3 }) }));
    kids.push(el('h1', { class: 'title', text: t('reg' + step + '_title') }));
    if (R.banner) kids.push(el('p', { class: 'banner', role: 'alert', text: R.banner }));

    var form = el('div', { class: 'form' });
    if (step === 1) {
      form.appendChild(field('f-pseudo', t('f_pseudo'), { value: d.pseudo, hint: t('h_pseudo'), error: e.pseudo, autocomplete: 'username', maxlength: 20, onInput: function (v) { d.pseudo = v.trim(); } }));
      form.appendChild(field('f-pass', t('f_password'), { value: d.password, type: 'password', password: true, hint: t('h_password'), error: e.password, autocomplete: 'new-password', onInput: function (v) { d.password = v; } }));
      form.appendChild(field('f-pass2', t('f_password2'), { value: d.password2, type: 'password', password: true, error: e.password2, autocomplete: 'new-password', onInput: function (v) { d.password2 = v; } }));
    } else if (step === 2) {
      form.appendChild(field('f-efp', t('f_ef_pseudo'), { value: d.efPseudo, error: e.efPseudo, onInput: function (v) { d.efPseudo = v; } }));
      form.appendChild(field('f-efid', t('f_ef_id'), { value: d.efId, hint: t('h_ef_id'), error: e.efId, onInput: function (v) { d.efId = v; } }));
      var wave = el('button', { type: 'button', text: t('wave'), 'aria-pressed': String(d.operator === 'wave') });
      var orange = el('button', { type: 'button', text: t('orange'), 'aria-pressed': String(d.operator === 'orange') });
      function pick(v) { d.operator = v; wave.setAttribute('aria-pressed', String(v === 'wave')); orange.setAttribute('aria-pressed', String(v === 'orange')); }
      wave.addEventListener('click', function () { pick('wave'); });
      orange.addEventListener('click', function () { pick('orange'); });
      form.appendChild(el('div', { class: 'field' }, el('span', { class: 'lbl', text: t('f_operator') }), el('div', { class: 'seg' }, wave, orange),
        e.operator ? el('span', { class: 'err', role: 'alert', text: t(e.operator) }) : null));
      form.appendChild(field('f-pay', t('f_pay_number'), { value: d.pay, prefix: '+226', inputmode: 'numeric', autocomplete: 'tel-national', hint: t('h_pay_number'), error: e.pay, maxlength: 14, onInput: function (v) { d.pay = v; } }));
      var waWrap = el('div', null, field('f-wa', t('f_whatsapp'), { value: d.wa, prefix: '+226', inputmode: 'numeric', error: e.wa, maxlength: 14, onInput: function (v) { d.wa = v; } }));
      waWrap.style.display = d.sameWa ? 'none' : 'block';
      var same = el('input', { type: 'checkbox', id: 'f-same', checked: d.sameWa, onchange: function (ev) { d.sameWa = ev.target.checked; waWrap.style.display = d.sameWa ? 'none' : 'block'; } });
      form.appendChild(el('label', { class: 'check', for: 'f-same' }, same, t('same_whatsapp')));
      form.appendChild(waWrap);
      form.appendChild(field('f-birth', t('f_birth'), { value: d.birth, type: 'date', max: maxBirth(), hint: t('h_birth'), error: e.birth, autocomplete: 'bday', onInput: function (v) { d.birth = v; } }));
      var sel = el('select', { class: 'input', id: 'f-lang', onchange: function (ev) { I18N.set(ev.target.value); renderRegister(); } },
        el('option', { value: 'fr', text: 'Français' }), el('option', { value: 'en', text: 'English' }));
      sel.value = I18N.lang();
      form.appendChild(el('div', { class: 'field' }, el('label', { for: 'f-lang', text: t('f_lang') }), sel));
      form.appendChild(field('f-ref', t('f_referral'), { value: d.ref, error: e.ref, maxlength: 12, onInput: function (v) { d.ref = v.trim().toUpperCase(); } }));
    } else {
      form.appendChild(el('p', { class: 'info-box', text: t('proof_intro') }));
      var fileInput = el('input', { type: 'file', accept: 'image/*', class: 'sr', id: 'f-proof', tabindex: '-1' });
      var previewHolder = el('div');
      function showPreview() {
        previewHolder.textContent = '';
        if (d.proofUrl) previewHolder.appendChild(el('img', { class: 'preview', src: d.proofUrl, alt: '' }));
        pickBtn.textContent = d.proof ? t('change_proof') : t('choose_proof');
      }
      var pickBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: t('choose_proof'), onclick: function () { fileInput.click(); } });
      fileInput.addEventListener('change', function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        if (d.proofUrl) URL.revokeObjectURL(d.proofUrl);
        d.proof = f; d.proofUrl = URL.createObjectURL(f); showPreview();
      });
      form.appendChild(fileInput);
      form.appendChild(pickBtn);
      form.appendChild(previewHolder);
      showPreview();
      form.appendChild(el('p', { class: 'hint', text: t('reg_note') }));
    }
    kids.push(form);

    var actions = el('div', { class: 'actions' });
    if (step < 3) {
      var nb = el('button', { class: 'btn btn-primary', text: t('next') });
      nb.addEventListener('click', withBusy(nb, nextStep));
      actions.appendChild(nb);
    } else {
      var sb = el('button', { class: 'btn btn-primary', text: t('submit_register') });
      sb.addEventListener('click', withBusy(sb, submitRegister));
      actions.appendChild(sb);
      if (!d.proof) actions.appendChild(el('p', { class: 'hint', style: 'text-align:center', text: t('proof_later') }));
    }
    kids.push(actions);
    if (step === 1) {
      kids.push(el('p', { class: 'link-row' }, t('has_account') + ' ', el('button', { text: t('sign_in'), onclick: function () { goto('/connexion'); } })));
    }
    mount(el('main', { class: 'screen' }, kids));
  }

  /* ---------- connexion ---------- */
  routes['/connexion'] = async function () {
    if (SB.user() && S.profile) { goto(landing()); return; }
    var pseudo = '', pass = '', banner = null, forgot = false;
    function draw() {
      var kids = [];
      kids.push(el('div', { class: 'topbar' }, el('button', { class: 'back', text: t('back'), onclick: function () { goto('/'); } }), langToggle()));
      kids.push(el('h1', { class: 'title', text: t('login_title') }));
      if (banner) kids.push(el('p', { class: 'banner', role: 'alert', text: banner }));
      var form = el('div', { class: 'form' });
      form.appendChild(field('l-pseudo', t('f_pseudo'), { value: pseudo, autocomplete: 'username', onInput: function (v) { pseudo = v.trim(); } }));
      form.appendChild(field('l-pass', t('f_password'), { value: pass, type: 'password', password: true, autocomplete: 'current-password', onInput: function (v) { pass = v; } }));
      kids.push(form);
      var go = el('button', { class: 'btn btn-primary', text: t('sign_in') });
      go.addEventListener('click', withBusy(go, async function () {
        banner = null;
        if (!pseudo || !pass) { banner = t('e_login'); draw(); return; }
        try {
          await SB.signIn(emailOf(pseudo), pass);
          S.profile = null;
          if (!(await loadMe())) { await SB.signOut(); banner = t('e_generic'); draw(); return; }
          goto(landing());
        } catch (err) { banner = humanError(err); draw(); }
      }));
      kids.push(el('div', { class: 'actions' }, go,
        el('button', { class: 'btn-text btn', style: 'margin:0 auto', text: t('forgot'), onclick: function () { forgot = !forgot; draw(); } })));
      if (forgot) kids.push(el('p', { class: 'info-box', text: t('forgot_text') }));
      kids.push(el('p', { class: 'link-row' }, t('no_account') + ' ', el('button', { text: t('create_account'), onclick: function () { R = null; goto('/inscription'); } })));
      mount(el('main', { class: 'screen' }, kids));
    }
    draw();
  };

  /* ---------- compte en attente ---------- */
  routes['/attente'] = authed(async function () {
    var priv = S.priv || {};
    var hasProof = !!priv.id_proof_path;
    var kids = [];
    kids.push(el('div', { class: 'topbar' }, el('span'), langToggle()));
    var center = el('div', { class: 'center-col' });
    center.appendChild(el('h1', { class: 'title', style: 'margin:0', text: t('pending_title') }));
    center.appendChild(el('p', { class: 'tuto-text', text: t('pending_text') }));
    function li(done, label) {
      return el('li', { class: done ? 'done' : '' }, el('span', { class: 'dot', 'aria-hidden': 'true', text: done ? '✓' : '' }), label);
    }
    center.appendChild(el('ul', { class: 'checklist' }, li(true, t('ck_profile')), li(hasProof, hasProof ? t('ck_proof_ok') : t('ck_proof_todo')), li(false, t('ck_validation'))));

    if (!hasProof) {
      var fileInput = el('input', { type: 'file', accept: 'image/*', class: 'sr', tabindex: '-1' });
      var pick = el('button', { class: 'btn btn-primary', text: t('choose_proof'), onclick: function () { fileInput.click(); } });
      fileInput.addEventListener('change', async function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        pick.disabled = true;
        try {
          var uid = SB.user().id;
          var blob = await compress(f, { max: 1400, bytes: 300000 });
          await SB.upload('proofs', uid + '/id.jpg', blob, 'image/jpeg');
          await SB.patch('profile_private', 'id=eq.' + uid, { id_proof_path: uid + '/id.jpg' });
          await loadMe();
          toast(t('proof_sent'));
          route();
        } catch (err) { toast(humanError(err)); pick.disabled = false; }
      });
      center.appendChild(fileInput);
      center.appendChild(pick);
    }
    var refresh = el('button', { class: 'btn btn-ghost', text: t('refresh') });
    refresh.addEventListener('click', withBusy(refresh, async function () {
      await loadMe();
      if (stateOf() !== 'pending') goto(landing()); else route();
    }));
    center.appendChild(refresh);
    center.appendChild(el('button', { class: 'btn-text btn', style: 'margin:0 auto', text: t('sign_out'), onclick: logout }));
    kids.push(center);
    mount(el('main', { class: 'screen' }, kids));
  }, ['pending']);

  routes['/suspendu'] = authed(async function () {
    mount(el('main', { class: 'screen' }, el('div', { class: 'center-col' },
      el('h1', { class: 'title', style: 'margin:0', text: t('blocked_title') }),
      el('p', { class: 'tuto-text', text: t('blocked_text') }),
      el('button', { class: 'btn btn-ghost', text: t('sign_out'), onclick: logout }))));
  }, ['blocked']);

  async function logout() {
    await SB.signOut();
    S.profile = null; S.priv = null; S.unread = 0;
    goto('/');
  }

  /* ---------- didacticiel ---------- */
  var tutoFn = async function () {
    var i = 0, total = 4;
    function art(n) {
      if (n === 0) return el('img', { src: 'logo.png', alt: '', width: 120, height: 120 });
      if (n === 1) {
        var wrap = el('div', { class: 'gems' });
        ['ambre', 'jade', 'saphir', 'rubis', 'amethyste'].forEach(function (c, idx) {
          var d = el('div', { style: 'margin-bottom:' + (idx * 8) + 'px' }, gem(c, 40), DIVS[idx + 1][I18N.lang()] || DIVS[idx + 1].fr);
          wrap.appendChild(d);
        });
        return wrap;
      }
      if (n === 2) {
        var pool = el('div', { class: 'pool', 'aria-hidden': 'true' });
        for (var k = 0; k < 8; k++) pool.appendChild(el('i', { class: k < 3 ? 'top' : '' }));
        return pool;
      }
      var s = svgEl('svg', { viewBox: '0 0 64 64', width: 96, height: 96, fill: 'none', stroke: '#F3E9DC', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' });
      s.appendChild(svgEl('circle', { cx: 32, cy: 32, r: 26 }));
      s.appendChild(svgEl('path', { d: 'M20 33l9 9 16-18' }));
      return s;
    }
    function draw() {
      var last = i === total - 1;
      var dots = el('div', { class: 'dots', 'aria-hidden': 'true' });
      for (var k = 0; k < total; k++) dots.appendChild(el('i', { class: k === i ? 'on' : '' }));
      var next = el('button', { class: 'btn btn-primary', text: last ? t('start') : t('next') });
      next.addEventListener('click', withBusy(next, async function () {
        if (!last) { i += 1; draw(); return; }
        try {
          await SB.patch('profile_private', 'id=eq.' + SB.user().id, { tutorial_done: true });
          if (S.priv) S.priv.tutorial_done = true;
        } catch (err) { logError(err, 'tuto'); }
        goto('/accueil');
      }));
      mount(el('main', { class: 'screen tuto' },
        el('div', { class: 'topbar' }, el('button', { class: 'back', text: i > 0 ? t('back') : '', onclick: function () { if (i > 0) { i -= 1; draw(); } } }),
          last ? el('span') : el('button', { class: 'btn-text btn', text: t('skip'), onclick: function () { i = total - 1; draw(); } })),
        el('div', { class: 'tuto-art' }, art(i)),
        el('h1', { class: 'title', style: 'margin-bottom:10px', text: t('tut' + (i + 1) + '_t') }),
        el('p', { class: 'tuto-text', text: t('tut' + (i + 1) + '_b') }),
        dots,
        el('div', { class: 'actions', style: 'margin-top:auto' }, next)));
    }
    draw();
  };
  tutoFn.allowBeforeTutorial = true;
  routes['/didacticiel'] = authed(tutoFn, ['active']);

  /* ---------- accueil joueur ---------- */
  var homeFn = async function () {
    await refreshUnread();
    var p = S.profile;
    var cards = [];
    var code = (DIVS[p.division_id] || DIVS[1]).code;
    cards.push(el('div', { class: 'card division-card' }, gem(code, 56),
      el('div', null, el('div', { class: 'sub', text: t('hello', { pseudo: p.pseudo }) }), el('div', { class: 'name', text: t('division_name', { name: divName(p.division_id) }) }))));
    var seasonCard = el('div', { class: 'card' }, el('p', { text: t('season_none') }));
    cards.push(seasonCard);
    mount(appScreen('home', null, cards));
    try {
      var rows = await SB.select('seasons', 'select=id,number,name,status&order=number.desc&limit=1');
      if (rows.length) {
        var s = rows[0];
        var key = { payment: 'season_payment', second_wave: 'season_second_wave', playing: 'season_playing', draw: 'season_playing', draft: 'season_draft', finished: 'season_finished' }[s.status] || 'season_none';
        seasonCard.textContent = '';
        seasonCard.appendChild(el('p', { text: t(key, { name: s.name || ('#' + s.number) }) }));
      }
    } catch (err) { logError(err, 'seasons'); }
  };
  routes['/accueil'] = authed(homeFn, ['active']);

  routes['/info'] = authed(async function () {
    var list = el('div', { class: 'list' });
    mount(appScreen('home', t('info'), [list, el('div', { class: 'spinner', role: 'status' })]));
    var rows = [];
    try { rows = await SB.select('announcements', 'select=id,title,body,pinned,published_at&order=pinned.desc,published_at.desc&limit=30'); }
    catch (err) { logError(err, 'info'); }
    var holder = root.querySelector('.spinner');
    if (holder) holder.remove();
    if (!rows.length) list.appendChild(el('p', { class: 'info-box', text: t('no_announcements') }));
    rows.forEach(function (a) {
      list.appendChild(el('div', { class: 'item' }, el('div', { class: 't', text: a.title }), el('div', { class: 'b', text: a.body }), el('div', { class: 'd', text: fmtDate(a.published_at) })));
    });
  }, ['active']);

  routes['/notifications'] = authed(async function () {
    var list = el('div', { class: 'list' });
    mount(appScreen('home', t('notifications'), [list, el('div', { class: 'spinner', role: 'status' })]));
    var rows = [];
    try { rows = await SB.select('notifications', 'select=id,title,body,urgent,read_at,created_at&order=created_at.desc&limit=50'); }
    catch (err) { logError(err, 'notifs'); }
    var holder = root.querySelector('.spinner');
    if (holder) holder.remove();
    if (!rows.length) list.appendChild(el('p', { class: 'info-box', text: t('no_notifications') }));
    rows.forEach(function (n) {
      list.appendChild(el('div', { class: 'item' + (n.read_at ? '' : ' unread') + (n.urgent ? ' urgent' : '') },
        el('div', { class: 't', text: n.title }), n.body ? el('div', { class: 'b', text: n.body }) : null, el('div', { class: 'd', text: fmtDate(n.created_at) })));
    });
    if (rows.some(function (n) { return !n.read_at; })) {
      try {
        await SB.patch('notifications', 'user_id=eq.' + SB.user().id + '&read_at=is.null', { read_at: new Date().toISOString() });
        S.unread = 0;
      } catch (err) { logError(err, 'markread'); }
    }
  }, ['active']);

  /* ---------- profil ---------- */
  routes['/profil'] = authed(async function () {
    await refreshUnread();
    var p = S.profile, priv = S.priv || {};
    var avatar = el('div', { class: 'avatar' }, p.photo_url ? el('img', { src: p.photo_url, alt: '' }) : (p.pseudo || '?').charAt(0).toUpperCase());
    var fileInput = el('input', { type: 'file', accept: 'image/*', class: 'sr', tabindex: '-1' });
    fileInput.addEventListener('change', async function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      try {
        var uid = SB.user().id;
        var blob = await compress(f, { max: 320, bytes: 60000, square: true });
        await SB.upload('avatars', uid + '/avatar.jpg', blob, 'image/jpeg');
        var url = SB.publicUrl('avatars', uid + '/avatar.jpg') + '?v=' + Date.now();
        await SB.patch('profiles', 'id=eq.' + uid, { photo_url: url });
        S.profile.photo_url = url;
        toast(t('photo_saved'));
        route();
      } catch (err) { logError(err, 'avatar'); toast(t('photo_error')); }
    });
    var code = p.referral_code || '';
    var copy = el('button', { class: 'btn btn-ghost btn-small', text: t('copy') });
    copy.addEventListener('click', async function () {
      try { await navigator.clipboard.writeText(code); toast(t('copied')); } catch (e) { toast(code); }
    });
    var share = navigator.share ? el('button', { class: 'btn btn-ghost btn-small', text: t('share'), onclick: function () {
      navigator.share({ title: 'Ascendia', text: 'Ascendia - ' + t('slogan_main') + ' ' + code, url: location.origin + location.pathname }).catch(function () {});
    } }) : null;

    var langSel = el('select', { class: 'input', id: 'p-lang', onchange: async function (ev) {
      var v = ev.target.value;
      I18N.set(v);
      try { await SB.patch('profile_private', 'id=eq.' + SB.user().id, { lang: v }); if (S.priv) S.priv.lang = v; } catch (err) { logError(err, 'lang'); }
      route();
    } }, el('option', { value: 'fr', text: 'Français' }), el('option', { value: 'en', text: 'English' }));
    langSel.value = I18N.lang();

    var kids = [
      el('div', { class: 'profile-top' }, avatar,
        el('div', null, el('div', { class: 'name', style: 'font-size:22px;font-weight:700', text: p.pseudo }),
          el('div', { class: 'hint', text: t('division_name', { name: divName(p.division_id) }) }),
          el('button', { class: 'btn btn-ghost btn-small', style: 'margin-top:8px', text: t('change_photo'), onclick: function () { fileInput.click(); } }))),
      fileInput,
      el('div', { class: 'card' }, el('h2', { text: t('my_code') }),
        el('div', { class: 'code-box' }, el('span', { class: 'code', text: code }), el('div', { class: 'row-actions' }, copy, share))),
      el('div', { class: 'card' }, el('div', { class: 'field' }, el('label', { for: 'p-lang', text: t('language') }), langSel)),
      el('div', { class: 'card' },
        el('button', { class: 'btn btn-ghost', text: t('replay_tuto'), onclick: function () { if (S.priv) S.priv.tutorial_done = false; goto('/didacticiel'); } })),
      el('button', { class: 'btn btn-ghost', style: 'margin-top:14px', text: t('sign_out'), onclick: logout }),
      el('p', { class: 'fine', text: t('version', { v: VERSION }) + ' · ' }, el('a', { href: '#/diag', text: t('diag_title') }))
    ];
    mount(appScreen('profile', t('profile_title'), kids));
  }, ['active']);

  /* ---------- diagnostic ---------- */
  routes['/diag'] = async function () {
    var list = [];
    try { list = JSON.parse(localStorage.getItem('asc.errs') || '[]'); } catch (e) { list = []; }
    var info = {
      version: VERSION, lang: I18N.lang(), online: navigator.onLine, ua: navigator.userAgent,
      memory: navigator.deviceMemory || null, session: !!SB.user(), status: S.profile && S.profile.status, hash: location.hash
    };
    var text = JSON.stringify({ info: info, errors: list }, null, 1);
    mount(el('main', { class: 'screen' },
      el('div', { class: 'topbar' }, el('button', { class: 'back', text: t('back'), onclick: function () { history.back(); } }), el('span')),
      el('h1', { class: 'title', text: t('diag_title') }),
      list.length ? el('pre', { class: 'mono info-box', text: text }) : el('p', { class: 'info-box', text: t('diag_none') }),
      el('div', { class: 'actions' },
        el('button', { class: 'btn btn-primary', text: t('diag_copy'), onclick: async function () { try { await navigator.clipboard.writeText(text); toast(t('copied')); } catch (e) { toast('...'); } } }),
        el('button', { class: 'btn btn-ghost', text: t('diag_clear'), onclick: function () { localStorage.removeItem('asc.errs'); route(); } }))));
  };

  /* ---------- démarrage ---------- */
  (function boot() {
    var lite = (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.connection && navigator.connection.saveData);
    if (lite) document.documentElement.classList.add('lite');
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('reduce');
    window.addEventListener('hashchange', route);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && location.hash === '#/attente') {
        loadMe().then(function () { if (stateOf() !== 'pending') goto(landing()); }).catch(function (e) { logError(e, 'visible'); });
      }
    });
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('sw.js').catch(function (e) { logError(e, 'sw'); });
    }
    route();
  })();
})();
