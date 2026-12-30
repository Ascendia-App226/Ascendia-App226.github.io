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

  Object.assign(T.fr, {
    tab_org: 'Orga',
    channel_title: 'Chaîne WhatsApp Ascendia',
    channel_text: 'Nouveautés, sondages et événements : rejoins la chaîne pour ne rien manquer.',
    channel_btn: 'Rejoindre la chaîne',
    reserve_seat: 'Réserver ma place',
    reserved_pay: 'Place réservée. Paie {amount} FCFA pour la confirmer.',
    pay_how: 'Comment payer',
    pay_steps: 'Envoie {amount} FCFA à l’un des numéros ci-dessous, depuis ton numéro enregistré ({number}), puis remplis le formulaire.',
    deposit_label: '{op} : {n}',
    deposit_missing: 'bientôt disponible',
    f_reference: 'Référence de la transaction',
    h_reference: 'Le code qui apparaît sur le reçu ou le SMS de Wave ou d’Orange Money.',
    f_paid_at: 'Date et heure du paiement',
    f_receipt: 'Capture du reçu (facultatif)',
    i_paid: 'J’ai payé',
    payment_pending: 'Paiement envoyé. L’organisateur doit encore le confirmer.',
    payment_rejected: 'Ton dernier paiement a été refusé. Vérifie la référence et recommence.',
    seat_confirmed: 'Place confirmée. Le tirage aura lieu à la fin de la période de paiement.',
    seat_cancelled: 'Ta réservation a été annulée.',
    no_pool: 'Pas de poule complète cette saison. Tu as reçu un message avec tes options.',
    matches_soon: 'Le tirage est fait. Ta poule et tes matchs s’afficheront bientôt ici.',
    e_sender: 'Le paiement doit venir du numéro enregistré dans ton profil.',
    e_reference_used: 'Cette référence a déjà été utilisée.',
    e_closed: 'Les inscriptions sont fermées pour le moment.',
    e_already: 'Tu as déjà une place pour cette saison.',
    e_inactive: 'Ton compte doit d’abord être validé.',
    e_pending_pay: 'Un paiement est déjà en attente de confirmation.',
    e_not_payable: 'Cette place ne peut plus être payée.',
    e_operator_pay: 'Choisis l’opérateur utilisé pour payer.',
    e_reference_req: 'Entre la référence de la transaction.'
  });
  Object.assign(T.en, {
    tab_org: 'Admin',
    channel_title: 'Ascendia WhatsApp channel',
    channel_text: 'News, polls and events: join the channel so you miss nothing.',
    channel_btn: 'Join the channel',
    reserve_seat: 'Reserve my spot',
    reserved_pay: 'Spot reserved. Pay {amount} FCFA to confirm it.',
    pay_how: 'How to pay',
    pay_steps: 'Send {amount} FCFA to one of the numbers below, from your registered number ({number}), then fill in the form.',
    deposit_label: '{op}: {n}',
    deposit_missing: 'coming soon',
    f_reference: 'Transaction reference',
    h_reference: 'The code shown on the Wave or Orange Money receipt or SMS.',
    f_paid_at: 'Date and time of payment',
    f_receipt: 'Receipt screenshot (optional)',
    i_paid: 'I have paid',
    payment_pending: 'Payment sent. The organizer still has to confirm it.',
    payment_rejected: 'Your last payment was refused. Check the reference and try again.',
    seat_confirmed: 'Spot confirmed. The draw will take place at the end of the payment period.',
    seat_cancelled: 'Your reservation was cancelled.',
    no_pool: 'No full pool this season. You received a message with your options.',
    matches_soon: 'The draw is done. Your pool and matches will appear here soon.',
    e_sender: 'The payment must come from the number saved in your profile.',
    e_reference_used: 'This reference has already been used.',
    e_closed: 'Registration is closed for now.',
    e_already: 'You already have a spot for this season.',
    e_inactive: 'Your account must be validated first.',
    e_pending_pay: 'A payment is already waiting for confirmation.',
    e_not_payable: 'This spot can no longer be paid.',
    e_operator_pay: 'Choose the operator you paid with.',
    e_reference_req: 'Enter the transaction reference.'
  });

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

  // Coordination du renouvellement : une seule requête par onglet,
  // et verrou Web Locks partagé entre les onglets sur les navigateurs compatibles.
  function createSessionRefreshCoordinator() {
    var inFlight = null;
    return async function (options) {
      if (inFlight) return inFlight;
      var pending = (async function () {
        var refreshUnderLock = async function () {
          // Toujours relire le stockage APRÈS avoir obtenu le verrou :
          // un autre onglet a peut-être déjà renouvelé la session.
          var current = options.read();
          if (!current) return null;
          if (Number(current.expires_at) - options.now() >= 60) {
            options.save(current);
            return current;
          }
          try {
            var refreshed = await options.refresh(current.refresh_token);
            // Ne jamais restaurer une session si une déconnexion ou une nouvelle
            // connexion a modifié le stockage pendant la requête réseau.
            var latest = options.read();
            if (!latest) return null;
            if (latest.refresh_token !== current.refresh_token) {
              if (Number(latest.expires_at) - options.now() >= 60) {
                options.save(latest);
                return latest;
              }
              return null;
            }
            var next = options.normalize(refreshed, current);
            options.save(next);
            return next;
          } catch (error) {
            // Si un autre contexte a gagné la course, réutiliser sa session valide.
            var latest = options.read();
            if (latest &&
                latest.refresh_token !== current.refresh_token &&
                Number(latest.expires_at) - options.now() >= 60) {
              options.save(latest);
              return latest;
            }
            // Un refus tardif ne doit invalider que la session qui a échoué.
            // Une connexion plus récente, même encore en renouvellement, reste intacte.
            if (error && error.status >= 400 && error.status < 500 &&
                latest && latest.refresh_token === current.refresh_token) {
              options.save(null);
            }
            throw error;
          }
        };
        if (options.locks && typeof options.locks.request === 'function') {
          return options.locks.request('ascendia-auth-refresh', refreshUnderLock);
        }
        return refreshUnderLock();
      })();
      inFlight = pending;
      try {
        return await pending;
      } finally {
        if (inFlight === pending) inFlight = null;
      }
    };
  }

  var coordinateSessionRefresh = createSessionRefreshCoordinator();

  function readStoredSession() {
    try { return JSON.parse(localStorage.getItem(LS) || 'null'); }
    catch (e) { return session; }
  }

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('storage', function (event) {
      if (event.key !== LS) return;
      try { session = event.newValue ? JSON.parse(event.newValue) : null; }
      catch (e) { session = null; }
    });
  }

  async function token() {
    var stored = readStoredSession();
    if (stored) session = stored;
    else if (!session) return null;
    var current = await coordinateSessionRefresh({
      read: readStoredSession,
      save: save,
      now: function () { return Math.floor(Date.now() / 1000); },
      refresh: function (refreshToken) {
        return raw('/auth/v1/token?grant_type=refresh_token', {
          method: 'POST', body: { refresh_token: refreshToken }
        });
      },
      normalize: function (response, previous) {
        var next = normalize(response);
        if (!next.user && previous && previous.user) next.user = previous.user;
        return next;
      },
      locks: typeof navigator !== 'undefined' ? navigator.locks : null
    });
    return current ? current.access_token : null;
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
    insert: function (table, values) {
      return authed('/rest/v1/' + table, { method: 'POST', body: values, headers: { Prefer: 'return=minimal' } });
    },
    del: function (table, filter) {
      return authed('/rest/v1/' + table + '?' + filter, { method: 'DELETE', headers: { Prefer: 'return=minimal' } });
    },
    signedUrl: async function (bucket, path, seconds) {
      var safe = path.split('/').map(encodeURIComponent).join('/');
      var r = await authed('/storage/v1/object/sign/' + bucket + '/' + safe, { method: 'POST', body: { expiresIn: seconds || 600 } });
      return URL_BASE + '/storage/v1' + r.signedURL;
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

  var VERSION = '0.3.0';
  var EMAIL_DOMAIN = 'ascendia-app226.github.io';
  var CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb9mvim002T2zceiWE2G';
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
    user: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4 0-8 2-8 5v2h16v-2c0-3-4-5-8-5z',
    shield: 'M12 2l8 3v6c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V5l8-3z'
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
  var GEMS = {"ambre":[[-0.22,"32,5 48.8,27.4 49.8,28.9 50.7,30.5 51.5,32.2 52.1,33.9 52.5,35.6 52.8,37.4 53,39.3 53,41.1 52.8,42.9 52.5,44.7 52,46.4 51.4,48.1 50.6,49.8 49.7,51.4 48.6,52.9 47.4,54.3 46.1,55.5 44.7,56.7 43.2,57.7 41.7,58.7 40,59.4 38.3,60 36.5,60.5 34.7,60.8 32.9,61 31.1,61 29.3,60.8 27.5,60.5 25.7,60 24,59.4 22.3,58.7 20.8,57.7 19.3,56.7 17.9,55.5 16.6,54.3 15.4,52.9 14.3,51.4 13.4,49.8 12.6,48.1 12,46.4 11.5,44.7 11.2,42.9 11,41.1 11,39.3 11.2,37.4 11.5,35.6 11.9,33.9 12.5,32.2 13.3,30.5 14.2,28.9 15.2,27.4"],[0.12,"29.5,15.9 41.3,31.6 42,32.7 42.6,33.8 43.1,34.9 43.6,36.1 43.9,37.4 44.1,38.6 44.2,39.9 44.2,41.2 44.1,42.4 43.8,43.7 43.5,44.9 43,46.1 42.5,47.3 41.9,48.4 41.1,49.4 40.3,50.4 39.4,51.3 38.4,52.1 37.4,52.8 36.3,53.5 35.1,54 33.9,54.4 32.7,54.8 31.4,55 30.1,55.1 28.9,55.1 27.6,55 26.3,54.8 25.1,54.4 23.9,54 22.7,53.5 21.6,52.8 20.6,52.1 19.6,51.3 18.7,50.4 17.9,49.4 17.1,48.4 16.5,47.3 16,46.1 15.5,44.9 15.2,43.7 14.9,42.4 14.8,41.2 14.8,39.9 14.9,38.6 15.1,37.4 15.4,36.1 15.9,34.9 16.4,33.8 17,32.7 17.7,31.6"],[0.32,"27.5,26 34.6,35.4 35,36.1 35.4,36.7 35.7,37.4 35.9,38.1 36.1,38.9 36.3,39.6 36.3,40.4 36.3,41.2 36.2,41.9 36.1,42.7 35.9,43.4 35.6,44.1 35.3,44.8 34.9,45.5 34.5,46.1 34,46.7 33.4,47.2 32.8,47.7 32.2,48.2 31.6,48.5 30.9,48.9 30.1,49.1 29.4,49.3 28.6,49.5 27.9,49.5 27.1,49.5 26.4,49.5 25.6,49.3 24.9,49.1 24.1,48.9 23.4,48.5 22.8,48.2 22.2,47.7 21.6,47.2 21,46.7 20.5,46.1 20.1,45.5 19.7,44.8 19.4,44.1 19.1,43.4 18.9,42.7 18.8,41.9 18.7,41.2 18.7,40.4 18.7,39.6 18.9,38.9 19.1,38.1 19.3,37.4 19.6,36.7 20,36.1 20.4,35.4"],[0.88,"23,26.6 24.6,27 25.8,28.1 26.4,29.6 26.2,31.2 25.3,32.5 23.8,33.3 22.2,33.3 20.7,32.5 19.8,31.2 19.6,29.6 20.2,28.1 21.4,27 23,26.6"],[0.55,"38,47.4 39,47.8 39.6,48.7 39.4,49.8 38.5,50.5 37.5,50.5 36.6,49.8 36.4,48.7 37,47.8 38,47.4"]],"jade":[[-0.05,"18,6 46,6 58,18 58,46 46,58 18,58 6,46 6,18"],[0.38,"18,6 46,6 42,14 22,14"],[0.12,"46,6 58,18 50,22 42,14"],[-0.12,"58,18 58,46 50,42 50,22"],[-0.3,"58,46 46,58 42,50 50,42"],[-0.38,"46,58 18,58 22,50 42,50"],[-0.22,"18,58 6,46 14,42 22,50"],[0.05,"6,46 6,18 14,22 14,42"],[0.26,"6,18 18,6 22,14 14,22"],[0.45,"22,14 42,14 38,22 26,22"],[0.2,"42,14 50,22 42,26 38,22"],[-0.02,"50,22 50,42 42,38 42,26"],[-0.18,"50,42 42,50 38,42 42,38"],[-0.26,"42,50 22,50 26,42 38,42"],[-0.1,"22,50 14,42 22,38 26,42"],[0.12,"14,42 14,22 22,26 22,38"],[0.32,"14,22 22,14 26,22 22,26"],[0.52,"26,22 38,22 42,26 42,38 38,42 26,42 22,38 22,26"],[0.85,"28,25 36,25 36,28 28,28"]],"saphir":[[0.46,"18,10 46,10 40,24 24,24"],[0.2,"6,24 18,10 24,24"],[-0.02,"46,10 58,24 40,24"],[-0.18,"6,24 24,24 32,57"],[0.12,"24,24 40,24 32,57"],[-0.38,"40,24 58,24 32,57"],[0.85,"22,14 30,14 27,19 21,19"]],"rubis":[[-0.3,"32,5 36.6,5.4 41,6.5 45.2,8.4 49,11 52.3,14.2 55,17.8 57.1,21.9 58.4,26.3 59,30.9 58.8,35.4 57.8,39.9 56.1,44.2 53.7,48.1 50.7,51.5 47.1,54.4 43.1,56.6 38.8,58.1 34.3,58.9 29.7,58.9 25.2,58.1 20.9,56.6 16.9,54.4 13.3,51.5 10.3,48.1 7.9,44.2 6.2,39.9 5.2,35.4 5,30.9 5.6,26.3 6.9,21.9 9,17.8 11.7,14.2 15,11 18.8,8.4 23,6.5 27.4,5.4 32,5"],[0.24,"32,5 37.3,5.5 42.3,7.1 47,9.6 51.1,12.9 42.6,21.4 40.3,19.5 37.7,18.1 34.9,17.3 32,17"],[-0.24,"51.1,12.9 54.4,17 56.9,21.7 58.5,26.7 59,32 47,32 46.7,29.1 45.9,26.3 44.5,23.7 42.6,21.4"],[-0.23,"59,32 58.5,37.3 56.9,42.3 54.4,47 51.1,51.1 42.6,42.6 44.5,40.3 45.9,37.7 46.7,34.9 47,32"],[-0.43,"51.1,51.1 47,54.4 42.3,56.9 37.3,58.5 32,59 32,47 34.9,46.7 37.7,45.9 40.3,44.5 42.6,42.6"],[-0.04,"32,59 26.7,58.5 21.7,56.9 17,54.4 12.9,51.1 21.4,42.6 23.7,44.5 26.3,45.9 29.1,46.7 32,47"],[0.04,"12.9,51.1 9.6,47 7.1,42.3 5.5,37.3 5,32 17,32 17.3,34.9 18.1,37.7 19.5,40.3 21.4,42.6"],[0.43,"5,32 5.5,26.7 7.1,21.7 9.6,17 12.9,12.9 21.4,21.4 19.5,23.7 18.1,26.3 17.3,29.1 17,32"],[0.23,"12.9,12.9 17,9.6 21.7,7.1 26.7,5.5 32,5 32,17 29.1,17.3 26.3,18.1 23.7,19.5 21.4,21.4"],[0.12,"37.7,18.1 41.1,20.1 43.9,22.9 45.9,26.3 39.4,28.9 38.3,27.1 36.9,25.7 35.1,24.6"],[-0.33,"45.9,26.3 46.9,30 46.9,34 45.9,37.7 39.4,35.1 39.9,33 39.9,31 39.4,28.9"],[-0.28,"45.9,37.7 43.9,41.1 41.1,43.9 37.7,45.9 35.1,39.4 36.9,38.3 38.3,36.9 39.4,35.1"],[-0.33,"37.7,45.9 34,46.9 30,46.9 26.3,45.9 28.9,39.4 31,39.9 33,39.9 35.1,39.4"],[0.12,"26.3,45.9 22.9,43.9 20.1,41.1 18.1,37.7 24.6,35.1 25.7,36.9 27.1,38.3 28.9,39.4"],[0.23,"18.1,37.7 17.1,34 17.1,30 18.1,26.3 24.6,28.9 24.1,31 24.1,33 24.6,35.1"],[0.52,"18.1,26.3 20.1,22.9 22.9,20.1 26.3,18.1 28.9,24.6 27.1,25.7 25.7,27.1 24.6,28.9"],[0.23,"26.3,18.1 30,17.1 34,17.1 37.7,18.1 35.1,24.6 33,24.1 31,24.1 28.9,24.6"],[0.5,"35.1,24.6 39.1,28.3 39.8,33.7 36.9,38.3 31.7,40 26.6,37.9 24.1,33 25.3,27.7 29.6,24.4 35.1,24.6"],[0.9,"28,26 33,25 32,29 27,30"]],"amethyste":[[-0.32,"6,58 6,40 13,36 13,58"],[0.0,"13,58 13,36 20,40 20,58"],[0.32,"6,40 13,28 20,40 13,36"],[-0.26,"44,58 44,42 51,38 51,58"],[0.06,"51,58 51,38 58,42 58,58"],[0.26,"44,42 51,30 58,42 51,38"],[-0.2,"22,26 32,22 32,58 22,58"],[0.12,"32,22 42,26 42,58 32,58"],[0.42,"22,26 32,6 32,22"],[0.22,"32,6 42,26 32,22"],[0.5,"25,32 28,30 28,46 25,48"]]};
  function shade(hex, f) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    var t0 = f >= 0 ? 255 : 0, k = Math.abs(f);
    return 'rgb(' + Math.round(r + (t0 - r) * k) + ',' + Math.round(g + (t0 - g) * k) + ',' + Math.round(b + (t0 - b) * k) + ')';
  }
  function gem(code, size) {
    var s = svgEl('svg', { viewBox: '0 0 64 64', width: size, height: size, 'aria-hidden': 'true' });
    var color = DIVS[{ ambre: 1, jade: 2, saphir: 3, rubis: 4, amethyste: 5 }[code]].color;
    (GEMS[code] || []).forEach(function (sh) { s.appendChild(svgEl('polygon', { points: sh[1], fill: shade(color, sh[0]) })); });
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
    if (c === 'P0001') {
      var MAP = { REGISTRATION_CLOSED: 'e_closed', ALREADY_RESERVED: 'e_already', ACCOUNT_NOT_ACTIVE: 'e_inactive', SENDER_MISMATCH: 'e_sender',
        REFERENCE_ALREADY_USED: 'e_reference_used', PAYMENT_ALREADY_PENDING: 'e_pending_pay', ENTRY_NOT_PAYABLE: 'e_not_payable',
        BAD_OPERATOR: 'e_operator_pay', REFERENCE_REQUIRED: 'e_reference_req', ORGANIZER_CANNOT_PLAY: 'e_inactive' };
      return MAP[e.message] ? t(MAP[e.message]) : 'Erreur : ' + e.message;
    }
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
      SB.select('profile_private', 'id=eq.' + u.id + '&select=lang,tutorial_done')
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
    if (p.role === 'organizer') return '/org';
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
      if (st === 'active' && S.profile.role !== 'organizer' && S.priv && !S.priv.tutorial_done && !fn.allowBeforeTutorial) { goto('/didacticiel'); return; }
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
      el('div', { class: 'tabs-inner' },
        (S.profile && S.profile.role === 'organizer') ? tab('/org', 'org', t('tab_org'), 'shield') : tab('/accueil', 'home', t('tab_home'), 'home'),
        tab('/profil', 'profile', t('tab_profile'), 'user')));
  }
  function appScreen(current, title, children) {
    return el('div', null,
      el('main', { class: 'screen app' }, appHeader(), title ? el('h1', { class: 'title', text: title }) : null, children),
      tabs(current));
  }

  function channelCard() {
    return el('div', { class: 'card channel' }, el('h2', { text: t('channel_title') }), el('p', { text: t('channel_text') }),
      el('a', { class: 'btn btn-ghost', style: 'margin-top:12px', href: CHANNEL_URL, target: '_blank', rel: 'noopener', text: t('channel_btn') }));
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
    if (S.profile.role === 'organizer') { goto('/org'); return; }
    await refreshUnread();
    var p = S.profile;
    var cards = [];
    var code = (DIVS[p.division_id] || DIVS[1]).code;
    cards.push(el('div', { class: 'card division-card', style: '--dv:' + (DIVS[p.division_id] || DIVS[1]).color }, gem(code, 64),
      el('div', null, el('div', { class: 'sub', text: t('hello', { pseudo: p.pseudo }) }), el('div', { class: 'name', text: t('division_name', { name: divName(p.division_id) }) }))));
    var seasonCard = el('div', { class: 'card' }, el('p', { text: t('season_none') }));
    cards.push(seasonCard);
    cards.push(el('div', { class: 'card' },
      el('h2', { text: 'Compétition' }),
      el('div', { class: 'btn-row' },
        el('button', { class: 'btn btn-ghost', text: 'Ma poule', onclick: function () { goto('/poule'); } }),
        el('button', { class: 'btn btn-primary', text: 'Mes matchs', onclick: function () { goto('/matchs'); } }),
        el('button', { class: 'btn btn-ghost', text: 'Mes gains', onclick: function () { goto('/gains'); } }),
        el('button', { class: 'btn btn-ghost', text: 'Événements', onclick: function () { goto('/evenements'); } }))));
    cards.push(channelCard());
    mount(appScreen('home', null, cards));
    try { await renderSeasonPanel(seasonCard); } catch (err) { logError(err, 'seasons'); }
  };
  routes['/accueil'] = authed(homeFn, ['active']);


  /* ---------- événements : démonstration locale ---------- */
  var EVENT_DEMO_KEY = 'asc.events.demo.v1';
  function readDemoEvents() {
    try {
      var data = JSON.parse(localStorage.getItem(EVENT_DEMO_KEY) || '[]');
      return Array.isArray(data) ? data : [];
    } catch (e) { logError(e, 'events-demo-read'); return []; }
  }
  function writeDemoEvents(rows) {
    localStorage.setItem(EVENT_DEMO_KEY, JSON.stringify(rows));
  }
  function demoEventDate(value) {
    if (!value) return 'Non définie';
    return fmtDate(value);
  }
  function eventViewerId() {
    return S.profile && S.profile.role === 'organizer' ? 'demo-player-preview' : SB.user().id;
  }
  function eventViewerPseudo() {
    return S.profile && S.profile.role === 'organizer' ? 'Joueur test' : S.profile.pseudo;
  }
  function demoEventCard(event, registration, isOrganizer) {
    var snapshot = AscendiaEventsCore.capacitySnapshot(event, event.registrations || []);
    var card = el('div', { class: 'card' },
      el('div', { class: 'row-actions' },
        el('h2', { text: event.title }),
        el('span', { class: 'tag', text: event.status === 'open' ? 'Inscriptions ouvertes' :
          event.status === 'registration_closed' ? 'Inscriptions fermées' :
          event.status === 'draw_published' ? 'Tirage publié' :
          event.status === 'finished' ? 'Terminé' : event.status })),
      el('p', { text: event.description || 'Aucune description.' }),
      kv([['Places', snapshot.confirmed + ' / ' + snapshot.capacity + ' confirmées'],
        ['En attente', snapshot.pending], ['Début', demoEventDate(event.starts_at)],
        ['Clôture des inscriptions', demoEventDate(event.registration_closes_at)]]));
    if (!isOrganizer) {
      if (!registration && AscendiaEventsCore.canRegister(event, Date.now()) && !snapshot.full) {
        card.appendChild(act(el('button', { class: 'btn btn-primary', text: 'Demander une inscription' }), async function () {
          var all = readDemoEvents(), target = all.find(function (x) { return x.id === event.id; });
          if (!target || !AscendiaEventsCore.canRegister(target, Date.now())) { toast('Les inscriptions sont fermées.'); return false; }
          target.registrations = target.registrations || [];
          if (target.registrations.some(function (r) { return r.player_id === eventViewerId() && r.status !== 'cancelled'; })) {
            toast('Tu as déjà une inscription pour cet événement.'); return false;
          }
          target.registrations.push({ player_id: eventViewerId(), pseudo: eventViewerPseudo(), status: 'pending', created_at: new Date().toISOString() });
          writeDemoEvents(all);
        }));
      } else if (registration) {
        card.appendChild(el('p', { class: registration.status === 'confirmed' ? 'ok' : 'info-box',
          text: registration.status === 'confirmed' ? 'Inscription confirmée.' :
            registration.status === 'pending' ? 'Inscription en attente de validation.' :
            registration.status === 'rejected' ? 'Inscription refusée.' : 'Inscription annulée.' }));
        if (registration.status === 'confirmed' && event.status === 'draw_published') {
          card.appendChild(el('h3', { text: 'Ton tirage et ton calendrier' }));
          (event.draw || []).forEach(function (match, index) {
            if (match.player_a === eventViewerId() || match.player_b === eventViewerId()) {
              var opponent = match.player_a === eventViewerId() ? match.pseudo_b : match.pseudo_a;
              card.appendChild(el('div', { class: 'item' },
                el('div', { class: 't', text: 'Rencontre ' + (index + 1) + ' : ' + eventViewerPseudo() + ' vs ' + opponent }),
                el('div', { class: 'd', text: 'Échéance : ' + demoEventDate(match.deadline_at) })));
            }
          });
        }
      } else {
        card.appendChild(el('p', { class: 'hint', text: snapshot.full ? 'Toutes les places sont confirmées.' : 'Les inscriptions ne sont pas ouvertes.' }));
      }
    } else {
      var pending = (event.registrations || []).filter(function (r) { return r.status === 'pending'; });
      if (pending.length) {
        card.appendChild(el('h3', { text: 'Demandes à examiner (' + pending.length + ')' }));
        pending.forEach(function (r) {
          card.appendChild(el('div', { class: 'item' },
            el('div', { class: 't', text: r.pseudo }),
            el('div', { class: 'btn-row' },
              act(el('button', { class: 'btn btn-primary btn-small', text: 'Confirmer' }), async function () {
                var all = readDemoEvents(), target = all.find(function (x) { return x.id === event.id; });
                var current = target && target.registrations.find(function (x) { return x.player_id === r.player_id; });
                if (!target || !current || !AscendiaEventsCore.canConfirmRegistration(target, target.registrations, current)) {
                  toast('Plus de place disponible ou demande déjà traitée.'); return false;
                }
                var updated = AscendiaEventsCore.transitionRegistration(current, 'confirmed', 'organizer');
                Object.assign(current, updated); writeDemoEvents(all);
              }),
              act(el('button', { class: 'btn btn-ghost btn-small', text: 'Refuser' }), async function () {
                var all = readDemoEvents(), target = all.find(function (x) { return x.id === event.id; });
                var current = target && target.registrations.find(function (x) { return x.player_id === r.player_id; });
                if (!current) return false;
                Object.assign(current, AscendiaEventsCore.transitionRegistration(current, 'rejected', 'organizer'));
                writeDemoEvents(all);
              }))));
        });
      }
      if (event.status === 'open') {
        card.appendChild(act(el('button', { class: 'btn btn-ghost', text: 'Fermer les inscriptions' }), async function () {
          var all = readDemoEvents(), target = all.find(function (x) { return x.id === event.id; });
          if (!target || target.status !== 'open') return false;
          target.status = 'registration_closed'; writeDemoEvents(all);
        }));
      }
      if (event.status === 'registration_closed') {
        card.appendChild(act(el('button', { class: 'btn btn-primary', text: 'Publier le tirage' }), async function () {
          var all = readDemoEvents(), target = all.find(function (x) { return x.id === event.id; });
          var confirmed = (target && target.registrations || []).filter(function (r) { return r.status === 'confirmed'; });
          if (!target || confirmed.length < 2) { toast('Il faut au moins deux participants confirmés.'); return false; }
          for (var i = confirmed.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1)), temp = confirmed[i]; confirmed[i] = confirmed[j]; confirmed[j] = temp;
          }
          var draw = [];
          for (var k = 0; k + 1 < confirmed.length; k += 2) {
            draw.push({ player_a: confirmed[k].player_id, player_b: confirmed[k + 1].player_id,
              pseudo_a: confirmed[k].pseudo, pseudo_b: confirmed[k + 1].pseudo,
              deadline_at: new Date(Date.parse(target.starts_at) + 48 * 60 * 60 * 1000).toISOString() });
          }
          target.draw = draw; target.status = 'draw_published'; writeDemoEvents(all);
        }));
      }
    }
    return card;
  }

  routes['/evenements'] = authed(async function () {
    var preview = S.profile.role === 'organizer';
    var body = el('div', { class: 'list' });
    mount(appScreen('home', 'Événements', [
      el('p', { class: 'info-box', text: preview ? 'Aperçu joueur simulé : les inscriptions sont locales et utilisent le profil fictif « Joueur test ». Aucun compte ni paiement réel.' : 'Mode démonstration : les données restent uniquement sur cet appareil. Aucun paiement réel.' }),
      preview ? el('button', { class: 'btn btn-ghost', text: 'Retour à la gestion', onclick: function () { goto('/org/evenements'); } }) : null,
      body
    ]));
    var rows = readDemoEvents().filter(function (e) { return e.status !== 'cancelled'; });
    if (!rows.length) body.appendChild(el('p', { class: 'info-box', text: 'Aucun événement disponible pour le moment.' }));
    rows.forEach(function (event) {
      var registration = (event.registrations || []).find(function (r) { return r.player_id === eventViewerId(); });
      body.appendChild(demoEventCard(event, registration, false));
    });
  }, ['active']);

  routes['/org/evenements'] = authedOrg(async function () {
    var body = el('div', { class: 'list' });
    var form = el('div', { class: 'form' });
    mount(orgShell('Gestion des événements', [
      el('p', { class: 'info-box', text: 'Mode démonstration local : les événements et inscriptions ne sont pas encore synchronisés entre les appareils.' }),
      el('button', { class: 'btn btn-ghost', text: 'Aperçu côté joueur', onclick: function () { goto('/evenements'); } }),
      el('div', { class: 'card' }, el('h2', { text: 'Créer un événement gratuit' }), form),
      body
    ]));
    var d = { title: '', description: '', capacity: '8',
      opens: new Date(Date.now() - 60000).toISOString().slice(0, 16),
      closes: new Date(Date.now() + 86400000).toISOString().slice(0, 16),
      starts: new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 16) };
    form.appendChild(field('ev-title', 'Nom de l’événement', { maxlength: 70, onInput: function (v) { d.title = v; } }));
    form.appendChild(field('ev-desc', 'Description', { onInput: function (v) { d.description = v; } }));
    form.appendChild(field('ev-capacity', 'Nombre de places', { type: 'number', value: d.capacity, inputmode: 'numeric', onInput: function (v) { d.capacity = v; } }));
    form.appendChild(field('ev-opens', 'Ouverture des inscriptions', { type: 'datetime-local', value: d.opens, onInput: function (v) { d.opens = v; } }));
    form.appendChild(field('ev-closes', 'Clôture des inscriptions', { type: 'datetime-local', value: d.closes, onInput: function (v) { d.closes = v; } }));
    form.appendChild(field('ev-starts', 'Début de l’événement', { type: 'datetime-local', value: d.starts, onInput: function (v) { d.starts = v; } }));
    form.appendChild(act(el('button', { class: 'btn btn-primary', text: 'Créer l’événement' }), async function () {
      var capacity = Number(d.capacity);
      var opens = Date.parse(d.opens), closes = Date.parse(d.closes), starts = Date.parse(d.starts);
      if (!d.title.trim() || !Number.isInteger(capacity) || capacity < 2 || capacity > 64 ||
          !Number.isFinite(opens) || !Number.isFinite(closes) || !Number.isFinite(starts) ||
          opens >= closes || closes >= starts) {
        toast('Vérifie le nom, les places (2 à 64) et l’ordre des dates.'); return false;
      }
      var all = readDemoEvents();
      all.unshift({ id: 'demo-' + Date.now(), title: d.title.trim(), description: d.description.trim(),
        capacity: capacity, status: 'open', registration_opens_at: new Date(opens).toISOString(),
        registration_closes_at: new Date(closes).toISOString(), starts_at: new Date(starts).toISOString(),
        registrations: [], draw: [], created_at: new Date().toISOString() });
      writeDemoEvents(all);
    }));
    var rows = readDemoEvents();
    if (!rows.length) body.appendChild(el('p', { class: 'info-box', text: 'Tu n’as encore créé aucun événement.' }));
    rows.forEach(function (event) {
      body.appendChild(demoEventCard(event, null, true));
    });
  });

  /* ---------- compétition : vues joueur en lecture seule ---------- */
  async function currentPaidEntry() {
    var seasons = await SB.select('seasons', 'select=id&status=eq.playing&order=number.desc&limit=1');
    if (!seasons.length) return null;
    var rows = await SB.select('season_entries',
      'select=id,season_id,pool_id,division_id,status&season_id=eq.' + seasons[0].id +
      '&player_id=eq.' + SB.user().id + '&status=eq.paid&limit=1');
    return rows[0] || null;
  }
  function matchCountdownLabel(deadlineAt, nowMs) {
    var deadlineMs = deadlineAt ? Date.parse(deadlineAt) : NaN;
    if (!Number.isFinite(deadlineMs)) return 'Temps restant : échéance indisponible';
    var remaining = deadlineMs - nowMs;
    if (remaining <= 0) return 'Temps restant : délai écoulé';
    var totalSeconds = Math.floor(remaining / 1000);
    var days = Math.floor(totalSeconds / 86400);
    var hours = Math.floor((totalSeconds % 86400) / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    return 'Temps restant : ' + (days ? days + ' j ' : '') +
      String(hours).padStart(2, '0') + ' h ' +
      String(minutes).padStart(2, '0') + ' min ' +
      String(seconds).padStart(2, '0') + ' s';
  }
  function competitionError(box, err) {
    logError(err, 'competition');
    box.appendChild(el('p', { class: 'banner', role: 'alert', text: humanError(err) }));
  }
  async function uploadMatchProof(file, matchId) {
    var allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!file || allowed.indexOf(file.type) === -1 || file.size > 10 * 1024 * 1024) {
      throw new Error('Choisis une capture JPEG, PNG ou WebP de moins de 10 Mo.');
    }
    var uid = SB.user().id;
    var blob = await compress(file, { max: 1600, bytes: 500000 });
    var path = uid + '/match-' + matchId + '-' + Date.now() + '.jpg';
    await SB.upload('proofs', path, blob, 'image/jpeg');
    return path;
  }
  routes['/poule'] = authed(async function () {
    var body = el('div', { class: 'list' });
    mount(appScreen('home', 'Ma poule', [body, el('div', { class: 'spinner', role: 'status' })]));
    try {
      var entry = await currentPaidEntry();
      if (!entry || !entry.pool_id) {
        body.appendChild(el('p', { class: 'info-box', text: 'Aucune poule ne t’est encore attribuée pour la saison en cours.' }));
      } else {
        var poolRows = await SB.select('pools',
          'select=id,number,division_id,season_id&id=eq.' + entry.pool_id);
        var pool = poolRows[0] || {};
        var standings = await SB.rpc('pool_standings', { p_pool: entry.pool_id });
        body.appendChild(el('div', { class: 'card' },
          el('h2', { text: 'Poule ' + (pool.number || '') }),
          el('p', { class: 'hint', text: divName(entry.division_id) + ' · Saison ' + entry.season_id })));
        if (!standings || !standings.length) {
          body.appendChild(el('p', { class: 'info-box', text: 'Le classement sera disponible dès que les premiers résultats seront confirmés.' }));
        } else {
          standings.forEach(function (r, i) {
            body.appendChild(el('div', { class: 'item' },
              el('div', { class: 'row-actions' },
                el('div', { class: 't', text: (i + 1) + '. ' + r.pseudo + (r.player_id === SB.user().id ? ' · Toi' : '') }),
                el('b', { text: String(r.points) + ' pts' })),
              el('div', { class: 'd', text: r.played + ' MJ · ' + r.wins + ' V · ' + r.draws + ' N · ' + r.losses + ' D · Diff. ' + r.goal_diff })));
          });
        }
      }
    } catch (err) { competitionError(body, err); }
    var holder = root.querySelector('.spinner');
    if (holder) holder.remove();
  }, ['active']);

  routes['/matchs'] = authed(async function () {
    var body = el('div', { class: 'list' });
    mount(appScreen('home', 'Mes matchs', [body, el('div', { class: 'spinner', role: 'status' })]));
    try {
      var entry = await currentPaidEntry();
      if (!entry || !entry.pool_id) {
        body.appendChild(el('p', { class: 'info-box', text: 'Tes matchs apparaîtront ici lorsqu’une poule te sera attribuée.' }));
      } else {
        var uid = SB.user().id;
        var rows = await SB.select('matches',
          'select=id,round,deadline_at,status,score_a,score_b,player_a,player_b,entered_by,proof_path,proof_path_b,extension_requested_by,extended_by,' +
          'playerA:profiles!matches_player_a_fkey(pseudo),playerB:profiles!matches_player_b_fkey(pseudo)' +
          '&pool_id=eq.' + entry.pool_id + '&or=(player_a.eq.' + uid + ',player_b.eq.' + uid + ')' +
          '&order=round.asc');
        if (!rows.length) body.appendChild(el('p', { class: 'info-box', text: 'Aucun match n’est encore disponible.' }));
        rows.forEach(function (m) {
          var mineA = m.player_a === SB.user().id;
          var opponent = mineA ? m.playerB : m.playerA;
          var score = m.score_a === null || m.score_b === null ? 'Score non saisi' :
            String(mineA ? m.score_a : m.score_b) + ' - ' + String(mineA ? m.score_b : m.score_a);
          var status = {
            scheduled: 'À jouer',
            score_pending: 'Score à confirmer',
            confirmed: 'Score confirmé',
            disputed: 'Litige en cours',
            forfeit: 'Forfait',
            resolved: 'Décision rendue'
          }[m.status] || m.status;
          var matchItem = el('div', { class: 'item' },
            el('div', { class: 'btn-row' },
              el('div', { class: 't', text: 'Journée ' + m.round }),
              el('span', { class: 'tag', text: status })),
            el('div', { class: 'name', text: 'vs ' + ((opponent && opponent.pseudo) || 'Adversaire') }),
            el('div', { class: 't', text: score }),
            el('div', { class: 'd', text: 'Date limite : ' + fmtDate(m.deadline_at) }));
          var countdown = el('div', { class: 'd', role: 'timer', 'aria-live': 'off' });
          var deadlineMs = m.deadline_at ? Date.parse(m.deadline_at) : NaN;
          var countdownTimer = null;
          function updateMatchCountdown() {
            if (!matchItem.isConnected) {
              if (countdownTimer !== null) window.clearInterval(countdownTimer);
              countdownTimer = null;
              return;
            }
            countdown.textContent = matchCountdownLabel(m.deadline_at, Date.now());
            if (deadlineMs <= Date.now()) {
              if (countdownTimer !== null) window.clearInterval(countdownTimer);
              countdownTimer = null;
            }
          }
          matchItem.appendChild(countdown);

          var actions = el('div', { class: 'btn-row' });
          if (m.status === 'scheduled') {
            if (m.extension_requested_by && m.extension_requested_by !== uid) {
              actions.appendChild(act(el('button', { class: 'btn btn-primary btn-small', text: 'Accepter le report' }), async function () {
                await SB.rpc('accept_extension', { p_match: m.id });
              }));
              actions.appendChild(act(el('button', { class: 'btn btn-ghost btn-small', text: 'Refuser' }), async function () {
                await SB.rpc('decline_extension', { p_match: m.id });
              }));
            } else if (m.extension_requested_by === uid) {
              actions.appendChild(el('span', { class: 'hint', text: 'Demande de report envoyée.' }));
            } else if (!m.extended_by) {
              actions.appendChild(act(el('button', { class: 'btn btn-ghost btn-small', text: 'Demander un report' }), async function () {
                await SB.rpc('request_extension', { p_match: m.id });
              }));
            }
            var scorePanel = el('div', { class: 'score-entry', hidden: true });
            var myScoreInput = el('input', { class: 'input', type: 'number', min: '0', max: '30', step: '1', inputmode: 'numeric', placeholder: 'Tes buts', 'aria-label': 'Tes buts' });
            var opponentScoreInput = el('input', { class: 'input', type: 'number', min: '0', max: '30', step: '1', inputmode: 'numeric', placeholder: 'Buts adversaire', 'aria-label': 'Buts adversaire' });
            var proofInput = el('input', { class: 'input', type: 'file', accept: 'image/jpeg,image/png,image/webp', 'aria-label': 'Capture obligatoire du résultat' });
            var submitScoreButton = el('button', { class: 'btn btn-primary btn-small', text: 'Envoyer le score et la capture' });
            scorePanel.appendChild(el('p', { class: 'hint', text: 'Saisis le score vu depuis ton équipe et joins la capture du résultat. Seul le vainqueur peut déclarer.' }));
            scorePanel.appendChild(myScoreInput);
            scorePanel.appendChild(opponentScoreInput);
            scorePanel.appendChild(proofInput);
            scorePanel.appendChild(submitScoreButton);
            actions.appendChild(el('button', { class: 'btn btn-primary btn-small', text: 'Déclarer le score', 'aria-expanded': 'false' , onclick: function (event) {
              scorePanel.hidden = !scorePanel.hidden;
              this.setAttribute('aria-expanded', String(!scorePanel.hidden));
            }}));
            submitScoreButton.addEventListener('click', async function () {
              var myRaw = myScoreInput.value.trim(), oppRaw = opponentScoreInput.value.trim();
              if (!/^(?:[0-9]|[12][0-9]|30)$/.test(myRaw) || !/^(?:[0-9]|[12][0-9]|30)$/.test(oppRaw)) {
                toast('Entre deux scores entiers compris entre 0 et 30.');
                return false;
              }
              var myScore = Number(myRaw), oppScore = Number(oppRaw);
              if (myScore < oppScore) {
                toast('Seul le gagnant peut déclarer le score. En cas de nul, les deux joueurs peuvent le faire.');
                return false;
              }
              var file = proofInput.files && proofInput.files[0];
              if (!file) { toast('Ajoute la capture du résultat avant l’envoi.'); return false; }
              submitScoreButton.disabled = true;
              submitScoreButton.textContent = 'Envoi en cours…';
              try {
                var proofPath = await uploadMatchProof(file, m.id);
                await SB.rpc('submit_score', {
                  p_match: m.id,
                  p_score_a: mineA ? myScore : oppScore,
                  p_score_b: mineA ? oppScore : myScore,
                  p_proof: proofPath
                });
                toast('Score envoyé. En attente de la validation adverse.');
                goto('/poule');
              } catch (err) {
                submitScoreButton.disabled = false;
                submitScoreButton.textContent = 'Envoyer le score et la capture';
                toast(humanError(err));
                return false;
              }
            });
            matchItem.appendChild(scorePanel);
          } else if (m.status === 'score_pending') {
            if (m.proof_path) {
              var proofBox = el('div');
              actions.appendChild(el('button', { class: 'btn btn-ghost btn-small', text: 'Voir la capture', onclick: function () { showProof(proofBox, m.proof_path); } }));
              matchItem.appendChild(proofBox);
            }
            if (m.entered_by !== uid) {
              actions.appendChild(act(el('button', { class: 'btn btn-primary btn-small', text: 'Confirmer le score' }), async function () {
                await SB.rpc('confirm_score', { p_match: m.id });
              }));
              actions.appendChild(act(el('button', { class: 'btn btn-ghost btn-small', text: 'Contester' }), async function () {
                var reason = window.prompt('Explique brièvement pourquoi tu contestes ce score (3 caractères minimum) :');
                if (reason === null) return false;
                if (reason.trim().length < 3) { toast('Le motif doit contenir au moins 3 caractères.'); return false; }
                await SB.rpc('dispute_score', { p_match: m.id, p_reason: reason.trim(), p_proof: null });
              }));
            } else {
              actions.appendChild(el('span', { class: 'hint', text: 'En attente de la validation de ton adversaire.' }));
            }
          } else if (m.status === 'disputed') {
            actions.appendChild(el('span', { class: 'hint', text: 'Le litige est transmis à l’organisateur.' }));
            if (m.proof_path) {
              var disputedProofBox = el('div');
              actions.appendChild(el('button', { class: 'btn btn-ghost btn-small', text: 'Voir la capture', onclick: function () { showProof(disputedProofBox, m.proof_path); } }));
              matchItem.appendChild(disputedProofBox);
            }
            if (m.proof_path_b) {
              var counterProofBox = el('div');
              actions.appendChild(el('button', { class: 'btn btn-ghost btn-small', text: 'Voir la preuve de contestation', onclick: function () { showProof(counterProofBox, m.proof_path_b); } }));
              matchItem.appendChild(counterProofBox);
            }
          }
          var chatPanel = el('div', { class: 'card', id: 'match-chat-' + m.id, role: 'region', 'aria-label': 'Chat du match', style: 'display:none;margin-top:10px' });
          var chatMessages = el('div', { class: 'list', 'aria-live': 'polite', 'aria-relevant': 'additions text' });
          var chatInput = el('input', { class: 'input', type: 'text', maxlength: 500, placeholder: 'Écris un message à ton adversaire…', 'aria-label': 'Message à envoyer', autocomplete: 'off' });
          var chatSend = el('button', { class: 'btn btn-primary btn-small', text: 'Envoyer', 'aria-label': 'Envoyer le message' });
          async function refreshMatchChat() {
            try {
              var messages = await SB.select('match_messages',
                'select=id,sender,body,created_at,senderProfile:profiles!match_messages_sender_fkey(pseudo)' +
                '&match_id=eq.' + m.id + '&order=created_at.desc&limit=40');
              chatMessages.textContent = '';
              if (!messages.length) {
                chatMessages.appendChild(el('p', { class: 'hint', text: 'Aucun message pour le moment. Échangez ici pour confirmer votre présence.' }));
              }
              messages.reverse().forEach(function (message) {
                var sender = one(message.senderProfile) || {};
                chatMessages.appendChild(el('div', { class: 'item' },
                  el('div', { class: 't', text: message.sender === uid ? 'Toi' : (sender.pseudo || 'Adversaire') }),
                  el('div', { class: 'b', text: message.body }),
                  el('div', { class: 'd', text: fmtDate(message.created_at) })));
              });
            } catch (err) { competitionError(chatMessages, err); }
          }
          chatSend.addEventListener('click', withBusy(chatSend, async function () {
            var message = chatInput.value.trim();
            if (!message) { toast('Écris un message avant de l’envoyer.'); return; }
            try {
              await SB.rpc('send_match_message', { p_match: m.id, p_body: message });
              chatInput.value = '';
              await refreshMatchChat();
              toast('Message envoyé.');
            } catch (err) { toast(humanError(err)); }
          }));
          chatInput.addEventListener('keydown', function (event) {
            if (event.key === 'Enter') {
              event.preventDefault();
              chatSend.click();
            }
          });
          chatPanel.appendChild(chatMessages);
          chatPanel.appendChild(el('div', { class: 'row-actions' }, chatInput, chatSend));
          var chatToggle = el('button', { class: 'btn btn-ghost btn-small', text: 'Chat du match', 'aria-expanded': 'false', 'aria-controls': 'match-chat-' + m.id });
          chatToggle.addEventListener('click', async function () {
            var opening = chatPanel.style.display === 'none';
            chatPanel.style.display = opening ? 'block' : 'none';
            chatToggle.setAttribute('aria-expanded', String(opening));
            if (opening) {
              chatInput.focus();
              await refreshMatchChat();
            }
          });
          actions.appendChild(chatToggle);
          if (actions.childNodes.length) matchItem.appendChild(actions);
          matchItem.appendChild(chatPanel);
          body.appendChild(matchItem);
          updateMatchCountdown();
          if (Number.isFinite(deadlineMs) && deadlineMs > Date.now()) {
            countdownTimer = window.setInterval(updateMatchCountdown, 1000);
          }
        });
      }
    } catch (err) { competitionError(body, err); }
    var holder = root.querySelector('.spinner');
    if (holder) holder.remove();
  }, ['active']);

  routes['/info'] = authed(async function () {
    var list = el('div', { class: 'list' });
    mount(appScreen('home', t('info'), [channelCard(), el('div', { style: 'height:14px' }), list, el('div', { class: 'spinner', role: 'status' })]));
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

  routes['/gains'] = authed(async function () {
    var body = el('div', { class: 'list' });
    var holder = el('div', { class: 'spinner', role: 'status' });
    mount(appScreen('home', 'Mes gains', [body, holder]));
    try {
      var rows = await SB.select('payouts',
        'select=id,rank,amount,status,reference,sent_at,received_at,created_at&player_id=eq.' + encodeURIComponent(SB.user().id) + '&order=created_at.desc&limit=100');
      holder.remove();
      if (!rows.length) {
        body.appendChild(el('p', { class: 'info-box', text: 'Aucun gain enregistré pour le moment.' }));
      }
      rows.forEach(function (payout) {
        var state = {
          to_pay: 'En attente de versement',
          sent: 'Versement envoyé, réception à confirmer',
          received: 'Réception confirmée',
          disputed: 'Versement signalé comme non reçu',
          withheld: 'Versement retenu'
        }[payout.status] || payout.status;
        var actions = el('div', { class: 'btn-row' });
        if (payout.status === 'sent') {
          actions.appendChild(act(el('button', { class: 'btn btn-primary btn-small', text: 'Confirmer la réception' }), async function () {
            if (!window.confirm('Confirmer que tu as bien reçu ' + payout.amount + ' FCFA ?')) return false;
            await SB.rpc('confirm_payout_received', { p_payout: payout.id });
          }));
          actions.appendChild(act(el('button', { class: 'btn btn-ghost btn-small', text: 'Signaler un problème' }), async function () {
            if (!window.confirm('Tu n’as pas reçu ce versement ? Le signaler ouvrira une vérification par l’organisateur.')) return false;
            await SB.rpc('report_payout_missing', { p_payout: payout.id });
          }));
        }
        body.appendChild(el('div', { class: 'card' },
          el('h2', { text: payout.amount + ' FCFA' }),
          kv([
            ['Place', payout.rank + (payout.rank === 1 ? 're' : 'e')],
            ['Statut', state],
            ['Envoyé le', payout.sent_at ? fmtDate(payout.sent_at) : ''],
            ['Référence', payout.reference || '']
          ]),
          payout.status === 'sent' ? el('p', { class: 'hint', text: 'Confirme la réception uniquement après avoir vérifié ton compte de paiement. Si le versement manque, signale-le avant la confirmation automatique.' }) : null,
          actions));
      });
    } catch (err) {
      holder.remove();
      competitionError(body, err);
    }
  }, ['active']);

  /* ---------- profil ---------- */
  routes['/profil'] = authed(async function () {
    await refreshUnread();
    var p = S.profile, priv = S.priv || {};
    var isOrg0 = p.role === 'organizer';
    var avatar = el('div', { class: 'avatar' }, p.photo_url ? el('img', { src: p.photo_url, alt: '' }) : (p.pseudo || '?').charAt(0).toUpperCase());
    var fileInput = el('input', { type: 'file', accept: 'image/*', class: 'sr', tabindex: '-1' });
    fileInput.addEventListener('change', async function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      try {
        var allowedAvatarTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (allowedAvatarTypes.indexOf(f.type) === -1) {
          toast(t('photo_error'));
          fileInput.value = '';
          return;
        }
        if (f.size > 10 * 1024 * 1024) {
          toast(t('photo_error'));
          fileInput.value = '';
          return;
        }
        var uid = SB.user().id;
        var blob = await compress(f, { max: 320, bytes: 60000, square: true });
        await SB.upload('avatars', uid + '/avatar.jpg', blob, 'image/jpeg');
        var url = SB.publicUrl('avatars', uid + '/avatar.jpg') + '?v=' + Date.now();
        await SB.patch('profiles', 'id=eq.' + uid, { photo_url: url });
        S.profile.photo_url = url;
        toast(t('photo_saved'));
        route();
      } catch (err) { logError(err, 'avatar'); toast(t('photo_error') + ' (' + String((err && err.message) || err).slice(0, 60) + ')'); }
    });
    var isOrg = p.role === 'organizer';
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
          el('div', { class: 'hint', text: isOrg ? 'Organisateur' : t('division_name', { name: divName(p.division_id) }) }),
          el('button', { class: 'btn btn-ghost btn-small', style: 'margin-top:8px', text: t('change_photo'), onclick: function () { fileInput.click(); } }))),
      fileInput,
      isOrg ? null : el('div', { class: 'card' }, el('h2', { text: t('my_code') }),
        el('div', { class: 'code-box' }, el('span', { class: 'code', text: code }), el('div', { class: 'row-actions' }, copy, share))),
      el('div', { class: 'card' }, el('div', { class: 'field' }, el('label', { for: 'p-lang', text: t('language') }), langSel)),
      isOrg ? null : el('div', { class: 'card' },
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

  /* ---------- paiement du joueur ---------- */
  function localNow() {
    var d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  }
  async function paymentForm(card, e, again) {
    var uid = SB.user().id, priv = S.priv || {};
    var pays = await SB.select('payments', 'select=id,status&entry_id=eq.' + e.id + '&order=created_at.desc&limit=1');
    var last = pays[0];
    card.appendChild(el('p', { style: 'margin-top:8px', text: t('reserved_pay', { amount: e.fee_due }) }));
    if (last && last.status === 'pending') {
      card.appendChild(el('p', { class: 'info-box', style: 'margin-top:12px', text: t('payment_pending') }));
      return;
    }
    if (last && last.status === 'rejected') {
      card.appendChild(el('p', { class: 'banner', role: 'alert', style: 'margin-top:12px', text: t('payment_rejected') }));
    }
    var info = {};
    try { info = (await SB.rpc('deposit_info', {})) || {}; } catch (err) { logError(err, 'deposit'); }
    function dep(v) { return (typeof v === 'string' && v) ? v : t('deposit_missing'); }
    card.appendChild(el('h2', { style: 'margin-top:16px', text: t('pay_how') }));
    card.appendChild(el('p', { text: t('pay_steps', { amount: e.fee_due, number: '+226 ' + (priv.pay_number || '') }) }));
    card.appendChild(el('div', { class: 'kv' },
      el('b', { text: t('deposit_label', { op: t('wave'), n: dep(info.wave) }) }),
      el('b', { text: t('deposit_label', { op: t('orange'), n: dep(info.orange) }) })));

    var f = { operator: priv.pay_operator || '', reference: '', paidAt: localNow(), file: null };
    var form = el('div', { class: 'form', style: 'margin-top:8px' });
    var wave = el('button', { type: 'button', text: t('wave'), 'aria-pressed': String(f.operator === 'wave') });
    var orange = el('button', { type: 'button', text: t('orange'), 'aria-pressed': String(f.operator === 'orange') });
    function pick(v) { f.operator = v; wave.setAttribute('aria-pressed', String(v === 'wave')); orange.setAttribute('aria-pressed', String(v === 'orange')); }
    wave.addEventListener('click', function () { pick('wave'); });
    orange.addEventListener('click', function () { pick('orange'); });
    form.appendChild(el('div', { class: 'field' }, el('span', { class: 'lbl', text: t('f_operator') }), el('div', { class: 'seg' }, wave, orange)));
    form.appendChild(field('p-ref', t('f_reference'), { hint: t('h_reference'), onInput: function (v) { f.reference = v; } }));
    form.appendChild(field('p-when', t('f_paid_at'), { type: 'datetime-local', value: f.paidAt, onInput: function (v) { f.paidAt = v; } }));
    var fileInput = el('input', { type: 'file', accept: 'image/*', class: 'sr', tabindex: '-1' });
    var fileBtn = el('button', { type: 'button', class: 'btn btn-ghost', text: t('f_receipt'), onclick: function () { fileInput.click(); } });
    fileInput.addEventListener('change', function () {
      f.file = fileInput.files && fileInput.files[0];
      if (f.file) fileBtn.textContent = f.file.name;
    });
    form.appendChild(fileInput);
    form.appendChild(fileBtn);
    var errBox = el('div');
    form.appendChild(errBox);
    var go = el('button', { class: 'btn btn-primary', text: t('i_paid') });
    go.addEventListener('click', withBusy(go, async function () {
      errBox.textContent = '';
      function bad(k) { errBox.appendChild(el('p', { class: 'err', role: 'alert', text: t(k) })); }
      if (!f.operator) { bad('e_operator_pay'); return; }
      if (!f.reference.trim()) { bad('e_reference_req'); return; }
      try {
        var path = null;
        if (f.file) {
          try {
            var blob = await compress(f.file, { max: 1400, bytes: 300000 });
            path = uid + '/pay-' + Date.now() + '.jpg';
            await SB.upload('proofs', path, blob, 'image/jpeg');
          } catch (upErr) { logError(upErr, 'receipt'); path = null; }
        }
        var when = f.paidAt ? new Date(f.paidAt).toISOString() : new Date().toISOString();
        await SB.rpc('declare_payment', {
          p_entry: e.id, p_operator: f.operator, p_reference: f.reference.trim(),
          p_sender: priv.pay_number, p_paid_at: when, p_screenshot: path
        });
        toast(t('payment_pending'));
        await again();
      } catch (err) { errBox.appendChild(el('p', { class: 'err', role: 'alert', text: humanError(err) })); }
    }));
    form.appendChild(go);
    card.appendChild(form);
  }

  async function renderSeasonPanel(card) {
    var rows = await SB.select('seasons', 'select=id,number,name,status&order=number.desc&limit=1');
    if (!rows.length) return;
    var s = rows[0], uid = SB.user().id;
    var key = { payment: 'season_payment', second_wave: 'season_second_wave', playing: 'season_playing', draw: 'season_playing', draft: 'season_draft', finished: 'season_finished' }[s.status] || 'season_none';
    card.textContent = '';
    card.appendChild(el('p', { text: t(key, { name: s.name || ('#' + s.number) }) }));
    var open = s.status === 'payment' || s.status === 'second_wave';
    if (!open && s.status !== 'playing') return;
    var entries = await SB.select('season_entries', 'select=id,status,fee_due,pool_id&season_id=eq.' + s.id + '&player_id=eq.' + uid);
    var e = entries[0];
    function again() { return renderSeasonPanel(card); }
    if (open) {
      if (!e) {
        var b = el('button', { class: 'btn btn-primary', style: 'margin-top:12px', text: t('reserve_seat') });
        b.addEventListener('click', withBusy(b, async function () {
          try { await SB.rpc('reserve_seat', { p_season: s.id }); await again(); } catch (err) { toast(humanError(err)); }
        }));
        card.appendChild(b);
      } else if (e.status === 'reserved') {
        await paymentForm(card, e, again);
      } else if (e.status === 'paid') {
        card.appendChild(el('p', { class: 'ok', style: 'margin-top:10px', text: t('seat_confirmed') }));
      } else if (e.status === 'cancelled') {
        card.appendChild(el('p', { class: 'info-box', style: 'margin-top:10px', text: t('seat_cancelled') }));
      }
    } else if (e && e.status === 'paid') {
      card.appendChild(el('p', { class: 'info-box', style: 'margin-top:10px', text: e.pool_id ? t('matches_soon') : t('no_pool') }));
    }
  }

  /* ---------- espace organisateur ---------- */
  function authedOrg(fn) {
    return authed(async function () {
      if (!S.profile || S.profile.role !== 'organizer') { goto('/accueil'); return; }
      await fn();
    }, ['active']);
  }
  function orgShell(title, body) {
    return appScreen('org', title, [el('button', { class: 'org-back', text: '‹ Espace organisateur', onclick: function () { goto('/org'); } }), body]);
  }
  function kv(rows) {
    var box = el('div', { class: 'kv' });
    rows.forEach(function (r) {
      if (r[1] === null || r[1] === undefined || r[1] === '') return;
      box.appendChild(el('div', null, r[0] + ' : ', el('b', { text: String(r[1]) })));
    });
    return box;
  }
  function act(btn, fn) {
    btn.addEventListener('click', withBusy(btn, async function () {
      try {
        var res = await fn();
        if (res === false) return;
        toast('OK');
        route();
      } catch (err) { toast(humanError(err)); }
    }));
    return btn;
  }
  function one(x) { return Array.isArray(x) ? x[0] : x; }
  async function orgList(title, loader, render, empty) {
    var list = el('div', { class: 'list' });
    var holder = el('div', { class: 'spinner', role: 'status' });
    mount(orgShell(title, [list, holder]));
    var rows = [];
    try { rows = await loader(); } catch (err) { list.appendChild(el('p', { class: 'banner', role: 'alert', text: humanError(err) })); }
    holder.remove();
    if (!rows.length) list.appendChild(el('p', { class: 'info-box', text: empty }));
    rows.forEach(function (r) { list.appendChild(render(r)); });
  }
  async function showProof(box, path) {
    if (!path) { toast('Aucune capture envoyée'); return; }
    try {
      var u = await SB.signedUrl('proofs', path, 600);
      box.textContent = '';
      box.appendChild(el('img', { class: 'preview', src: u, alt: '' }));
    } catch (err) { toast(humanError(err)); }
  }

  routes['/org'] = authedOrg(async function () {
    mount(orgScreen0([el('div', { class: 'spinner', role: 'status' })]));
    var q = await Promise.all([
      SB.select('profiles', 'select=id&status=eq.pending&limit=100'),
      SB.select('payments', 'select=id&status=eq.pending&limit=100'),
      SB.select('disputes', 'select=id&status=eq.open&limit=100'),
      SB.select('payouts', 'select=id&status=in.(to_pay,disputed)&limit=100'),
      SB.select('season_entries', 'select=id&status=eq.refund_requested&limit=100')
    ]);
    function tile(n, label, path, urgent, color) {
      return el('button', { class: 'tile' + (urgent && n > 0 ? ' alert' : ''), style: 'border-top:3px solid ' + color, onclick: function () { goto(path); } },
        el('span', { class: 'n', text: String(n) }), el('span', { class: 'l', text: label }));
    }
    function plain(label, path, color) {
      return el('button', { class: 'tile', style: 'border-top:3px solid ' + color, onclick: function () { goto(path); } }, el('span', { class: 'l', text: label }));
    }
    mount(orgScreen0([
      el('div', { class: 'tiles' },
        tile(q[0].length, 'Comptes à valider', '/org/comptes', true, '#FFB000'),
        tile(q[1].length, 'Paiements à confirmer', '/org/paiements', true, '#00A878'),
        tile(q[3].length + q[4].length, 'Gains et remboursements', '/org/gains', true, '#2F6BFF'),
        tile(q[2].length, 'Litiges ouverts', '/org/litiges', true, '#E0245E'),
        plain('Saisons', '/org/saisons', '#9B5DE5'),
        plain('Réglages et tarifs', '/org/reglages', '#FFB000'),
        plain('Annonces', '/org/annonces', '#00A878'),
        plain('Événements', '/org/evenements', '#00D4FF'))
    ]));
  });
  function orgScreen0(body) { return appScreen('org', 'Espace organisateur', body); }

  routes['/org/comptes'] = authedOrg(function () {
    return orgList('Comptes à valider', function () {
      return SB.select('profiles', 'select=id,pseudo,efootball_pseudo,created_at,profile_private!profile_private_id_fkey(efootball_id,whatsapp,pay_number,pay_operator,birth_date,id_proof_path)&status=eq.pending&order=created_at.asc');
    }, function (a) {
      var pr = one(a.profile_private) || {};
      var box = el('div');
      var view = el('button', { class: 'btn btn-ghost btn-small', text: 'Voir la capture' });
      view.addEventListener('click', function () { showProof(box, pr.id_proof_path); });
      var ok = act(el('button', { class: 'btn btn-primary btn-small', text: 'Valider' }), async function () {
        await SB.rpc('set_player_status', { p_player: a.id, p_status: 'active', p_reason: null });
      });
      var no = act(el('button', { class: 'btn btn-ghost btn-small', text: 'Refuser' }), async function () {
        var r = window.prompt('Motif du refus (le joueur le verra) :');
        if (r === null) return false;
        await SB.rpc('set_player_status', { p_player: a.id, p_status: 'suspended', p_reason: r });
      });
      return el('div', { class: 'card' }, el('h2', { text: a.pseudo }),
        kv([['eFootball', a.efootball_pseudo], ['ID eFootball', pr.efootball_id], ['Paiement', (pr.pay_operator || '') + ' ' + (pr.pay_number || '')],
          ['WhatsApp', pr.whatsapp], ['Naissance', pr.birth_date], ['Inscrit le', fmtDate(a.created_at)], ['Capture', pr.id_proof_path ? 'envoyée' : 'manquante']]),
        box, el('div', { class: 'btn-row' }, view, ok, no));
    }, 'Aucun compte en attente.');
  });

  routes['/org/litiges'] = authedOrg(function () {
    return orgList('Litiges à examiner', function () {
      return SB.select('disputes',
        'select=id,match_id,opened_by,reason,created_at,' +
        'match:matches!disputes_match_id_fkey(id,round,status,score_a,score_b,player_a,player_b,proof_path,proof_path_b,' +
        'playerA:profiles!matches_player_a_fkey(pseudo),playerB:profiles!matches_player_b_fkey(pseudo))' +
        '&status=eq.open&order=created_at.asc');
    }, function (d) {
      var m = one(d.match) || {};
      var pa = one(m.playerA) || {}, pb = one(m.playerB) || {};
      var proofBox = el('div');
      var evidenceButtons = el('div', { class: 'btn-row' });
      if (m.proof_path) {
        evidenceButtons.appendChild(el('button', { class: 'btn btn-ghost btn-small', text: 'Voir la capture du score', onclick: function () { showProof(proofBox, m.proof_path); } }));
      }
      if (m.proof_path_b) {
        evidenceButtons.appendChild(el('button', { class: 'btn btn-ghost btn-small', text: 'Voir la preuve de contestation', onclick: function () { showProof(proofBox, m.proof_path_b); } }));
      }
      var decideScore = act(el('button', { class: 'btn btn-primary btn-small', text: 'Valider / corriger le score' }), async function () {
        var a = window.prompt('Score du joueur A (' + (pa.pseudo || 'Joueur A') + ') :');
        if (a === null) return false;
        var b = window.prompt('Score du joueur B (' + (pb.pseudo || 'Joueur B') + ') :');
        if (b === null) return false;
        if (!/^(?:[0-9]|[12][0-9]|30)$/.test(a.trim()) || !/^(?:[0-9]|[12][0-9]|30)$/.test(b.trim())) {
          toast('Entre deux scores entiers compris entre 0 et 30.');
          return false;
        }
        var note = window.prompt('Note de décision (facultatif) :');
        if (note === null) return false;
        await SB.rpc('resolve_dispute', {
          p_dispute: d.id, p_decision: 'score',
          p_score_a: Number(a), p_score_b: Number(b),
          p_winner: null, p_note: note.trim() || null
        });
      });
      var forfeit = act(el('button', { class: 'btn btn-ghost btn-small', text: 'Attribuer un forfait' }), async function () {
        var choice = window.prompt('Entre 1 pour ' + (pa.pseudo || 'Joueur A') + ' ou 2 pour ' + (pb.pseudo || 'Joueur B') + ' :');
        if (choice === null) return false;
        if (choice.trim() !== '1' && choice.trim() !== '2') { toast('Choisis 1 ou 2.'); return false; }
        var winner = choice.trim() === '1' ? m.player_a : m.player_b;
        var note = window.prompt('Motif de la décision (facultatif) :');
        if (note === null) return false;
        await SB.rpc('resolve_dispute', {
          p_dispute: d.id, p_decision: 'forfeit',
          p_score_a: null, p_score_b: null,
          p_winner: winner, p_note: note.trim() || null
        });
      });
      var replay = act(el('button', { class: 'btn btn-ghost btn-small', text: 'Faire rejouer le match' }), async function () {
        if (!window.confirm('Confirmer la remise à zéro du match et le lancement d’un nouveau délai ?')) return false;
        var note = window.prompt('Motif du replay (facultatif) :');
        if (note === null) return false;
        await SB.rpc('resolve_dispute', {
          p_dispute: d.id, p_decision: 'replay',
          p_score_a: null, p_score_b: null,
          p_winner: null, p_note: note.trim() || null
        });
      });
      return el('div', { class: 'card' },
        el('h2', { text: 'Journée ' + (m.round || '?') + ' · Litige #' + d.id }),
        kv([
          ['Joueur A', pa.pseudo || m.player_a],
          ['Joueur B', pb.pseudo || m.player_b],
          ['Score déclaré', m.score_a === null || m.score_b === null ? 'Aucun' : m.score_a + ' - ' + m.score_b],
          ['Motif', d.reason || 'Aucun motif fourni'],
          ['Ouvert le', fmtDate(d.created_at)]
        ]),
        proofBox, evidenceButtons,
        el('div', { class: 'btn-row' }, decideScore, forfeit, replay));
    }, 'Aucun litige ouvert.');
  });

  routes['/org/paiements'] = authedOrg(function () {
    return orgList('Paiements à confirmer', function () {
      return SB.select('payments', 'select=id,amount,operator,reference,sender_number,declared_paid_at,screenshot_path,created_at,player:profiles!payments_player_id_fkey(pseudo)&status=eq.pending&order=created_at.asc');
    }, function (p) {
      var box = el('div');
      var view = el('button', { class: 'btn btn-ghost btn-small', text: 'Voir le reçu' });
      view.addEventListener('click', function () { showProof(box, p.screenshot_path); });
      var ok = act(el('button', { class: 'btn btn-primary btn-small', text: 'Confirmer' }), async function () {
        if (!window.confirm('Tu as bien reçu ' + p.amount + ' FCFA de ' + p.sender_number + ' (réf. ' + p.reference + ') ?')) return false;
        await SB.rpc('confirm_payment', { p_payment: p.id });
      });
      var no = act(el('button', { class: 'btn btn-ghost btn-small', text: 'Refuser' }), async function () {
        var r = window.prompt('Motif du refus (le joueur le verra) :');
        if (r === null) return false;
        await SB.rpc('reject_payment', { p_payment: p.id, p_reason: r });
      });
      var who = one(p.player) || {};
      return el('div', { class: 'card' }, el('h2', { text: (who.pseudo || '?') + ' : ' + p.amount + ' FCFA' }),
        kv([['Opérateur', p.operator], ['Depuis le numéro', p.sender_number], ['Référence', p.reference], ['Payé le', p.declared_paid_at ? fmtDate(p.declared_paid_at) : ''], ['Déclaré le', fmtDate(p.created_at)], ['Reçu joint', p.screenshot_path ? 'oui' : 'non']]),
        box, el('p', { class: 'hint', text: 'Vérifie le paiement dans ton appli Wave ou Orange Money avant de confirmer.' }),
        el('div', { class: 'btn-row' }, view, ok, no));
    }, 'Aucun paiement en attente.');
  });

  routes['/org/gains'] = authedOrg(async function () {
    var box = el('div', { class: 'list' });
    var holder = el('div', { class: 'spinner', role: 'status' });
    mount(orgShell('Gains et remboursements', [box, holder]));
    var pay = [], ref = [];
    try {
      var res = await Promise.all([
        SB.select('payouts', 'select=id,amount,rank,status,player:profiles!payouts_player_id_fkey(pseudo,profile_private!profile_private_id_fkey(pay_number,pay_operator))&status=in.(to_pay,disputed)&order=created_at.asc'),
        SB.select('season_entries', 'select=id,fee_due,player:profiles!season_entries_player_id_fkey(pseudo,profile_private!profile_private_id_fkey(pay_number,pay_operator))&status=eq.refund_requested')
      ]);
      pay = res[0]; ref = res[1];
    } catch (err) { box.appendChild(el('p', { class: 'banner', role: 'alert', text: humanError(err) })); }
    holder.remove();
    if (!pay.length && !ref.length) box.appendChild(el('p', { class: 'info-box', text: 'Rien à verser ni à rembourser.' }));
    pay.forEach(function (g) {
      var who = one(g.player) || {}, pr = one(who.profile_private) || {};
      var sent = act(el('button', { class: 'btn btn-primary btn-small', text: 'Marquer envoyé' }), async function () {
        var r = window.prompt('Référence de ton envoi (facultatif) :');
        if (r === null) return false;
        await SB.rpc('mark_payout_sent', { p_payout: g.id, p_reference: r });
      });
      var hold = act(el('button', { class: 'btn btn-ghost btn-small', text: 'Retenir' }), async function () {
        var r = window.prompt('Motif (le joueur le verra) :');
        if (r === null) return false;
        await SB.rpc('withhold_payout', { p_payout: g.id, p_reason: r });
      });
      box.appendChild(el('div', { class: 'card' }, el('h2', { text: (who.pseudo || '?') + ' : ' + g.amount + ' FCFA' }),
        kv([['Place', g.rank + (g.rank === 1 ? 'er' : 'e')], ['Envoyer à', (pr.pay_operator || '') + ' ' + (pr.pay_number || '')], ['Statut', g.status === 'disputed' ? 'le joueur dit ne pas avoir reçu' : 'à payer']]),
        el('div', { class: 'btn-row' }, sent, hold)));
    });
    ref.forEach(function (r) {
      var who = one(r.player) || {}, pr = one(who.profile_private) || {};
      var go = act(el('button', { class: 'btn btn-primary btn-small', text: 'Marquer remboursé' }), async function () {
        var x = window.prompt('Référence de ton envoi (facultatif) :');
        if (x === null) return false;
        await SB.rpc('refund_entry', { p_entry: r.id, p_reference: x });
      });
      box.appendChild(el('div', { class: 'card' }, el('h2', { text: 'Remboursement : ' + (who.pseudo || '?') }),
        kv([['Montant', r.fee_due + ' FCFA'], ['Envoyer à', (pr.pay_operator || '') + ' ' + (pr.pay_number || '')]]),
        el('div', { class: 'btn-row' }, go)));
    });
  });

  routes['/org/saisons'] = authedOrg(async function () {
    var box = el('div', { class: 'list' });
    var holder = el('div', { class: 'spinner', role: 'status' });
    mount(orgShell('Saisons', [box, holder]));
    var s = null, entries = [], unfinished = [];
    try {
      var rows = await SB.select('seasons', 'select=*&order=number.desc&limit=1');
      s = rows[0] || null;
      if (s) {
        entries = await SB.select('season_entries', 'select=status,division_id,pool_id&season_id=eq.' + s.id + '&limit=1000');
        if (s.status === 'playing') unfinished = await SB.select('matches', 'select=id,status,pools!inner(season_id)&pools.season_id=eq.' + s.id + '&status=in.(scheduled,score_pending,disputed)&limit=100');
      }
    } catch (err) { box.appendChild(el('p', { class: 'banner', role: 'alert', text: humanError(err) })); }
    holder.remove();

    if (!s || s.status === 'finished') {
      var nextNum = s ? s.number + 1 : 0, name = '';
      var numIn = field('s-num', 'Numéro de la saison', { value: String(nextNum), inputmode: 'numeric', hint: 'La Saison 0 sert à classer les joueurs au départ.', onInput: function (v) { nextNum = parseInt(v, 10); } });
      var nameIn = field('s-name', 'Nom (facultatif)', { onInput: function (v) { name = v; } });
      var go = act(el('button', { class: 'btn btn-primary', text: 'Ouvrir la période de paiement' }), async function () {
        if (isNaN(nextNum)) { toast('Entre un numéro valide'); return false; }
        if (!window.confirm('Ouvrir la saison ' + nextNum + ' ? Les joueurs de la saison précédente seront prévenus.')) return false;
        await SB.rpc('create_season', { p_number: nextNum, p_name: name });
      });
      box.appendChild(el('div', { class: 'card' }, el('h2', { text: s ? 'Saison ' + s.number + ' terminée' : 'Aucune saison' }), el('div', { class: 'form' }, numIn, nameIn, go)));
      return;
    }

    var labels = { draft: 'Brouillon', payment: 'Période de paiement', second_wave: 'Seconde vague', draw: 'Tirage', playing: 'En cours' };
    var tally = {}, paidByDiv = {};
    entries.forEach(function (e) {
      tally[e.status] = (tally[e.status] || 0) + 1;
      if (e.status === 'paid') paidByDiv[e.division_id] = (paidByDiv[e.division_id] || 0) + 1;
    });
    var divLines = Object.keys(paidByDiv).sort().map(function (id) {
      var n = paidByDiv[id];
      return [divName(+id), n + ' payés, ' + Math.floor(n / 8) + ' poule(s) complète(s)' + (n % 8 ? ', ' + (n % 8) + ' sans poule' : '')];
    });
    var card = el('div', { class: 'card' }, el('h2', { text: (s.name || 'Saison ' + s.number) }), el('span', { class: 'tag', text: labels[s.status] || s.status }),
      kv([['Places réservées', tally.reserved || 0], ['Payées', tally.paid || 0], ['Annulées', tally.cancelled || 0]].concat(divLines)));
    box.appendChild(card);

    if (s.status === 'payment') {
      card.appendChild(act(el('button', { class: 'btn btn-ghost', text: 'Fermer la période de paiement' }), async function () {
        if (!window.confirm('Les places non payées seront annulées, et les anciens joueurs concernés descendront d’une division. Continuer ?')) return false;
        await SB.rpc('close_payment_window', { p_season: s.id });
      }));
    }
    if (s.status === 'payment' || s.status === 'second_wave') {
      card.appendChild(el('hr', { class: 'sep' }));
      card.appendChild(act(el('button', { class: 'btn btn-primary', text: 'Lancer le tirage' }), async function () {
        if (!window.confirm('Lancer le tirage ? Les places encore non payées seront annulées et le calendrier sera créé.')) return false;
        await SB.rpc('run_draw', { p_season: s.id });
      }));
    }
    if (s.status === 'playing') {
      card.appendChild(el('p', { class: 'hint', text: unfinished.length ? unfinished.length + ' match(s) pas encore terminés.' : 'Tous les matchs sont terminés.' }));
      var fin = act(el('button', { class: 'btn btn-primary', text: 'Clôturer la saison' }), async function () {
        if (!window.confirm('Clôturer la saison ? Les gains seront calculés et les montées/descentes appliquées. Cette action est définitive.')) return false;
        await SB.rpc('finish_season', { p_season: s.id });
      });
      if (unfinished.length) fin.disabled = true;
      card.appendChild(fin);
    }
  });

  routes['/org/reglages'] = authedOrg(async function () {
    var body = el('div', { class: 'form' });
    mount(orgShell('Réglages et tarifs', [body, el('div', { class: 'spinner', role: 'status' })]));
    var st = await SB.select('app_settings', 'select=key,value&key=in.(deposit_number_wave,deposit_number_orange,commission_percent)');
    var divs = await SB.select('divisions', 'select=id,name,base_fee&order=id');
    var v = {}; st.forEach(function (r) { v[r.key] = r.value; });
    var f = { wave: v.deposit_number_wave || '', orange: v.deposit_number_orange || '', commission: String(v.commission_percent == null ? 20 : v.commission_percent), fees: {} };
    divs.forEach(function (d) { f.fees[d.id] = String(d.base_fee); });
    var holder = root.querySelector('.spinner'); if (holder) holder.remove();
    body.appendChild(field('r-wave', 'Numéro Wave de dépôt', { value: f.wave, inputmode: 'numeric', hint: 'Affiché aux joueurs qui ont réservé une place.', onInput: function (x) { f.wave = x.trim(); } }));
    body.appendChild(field('r-orange', 'Numéro Orange Money de dépôt', { value: f.orange, inputmode: 'numeric', onInput: function (x) { f.orange = x.trim(); } }));
    body.appendChild(field('r-comm', 'Commission (%)', { value: f.commission, inputmode: 'numeric', hint: 'Part de chaque poule que tu gardes. Le reste va aux gains.', onInput: function (x) { f.commission = x; } }));
    divs.forEach(function (d) {
      body.appendChild(field('r-fee-' + d.id, 'Frais ' + d.name + ' (FCFA, par joueur)', { value: f.fees[d.id], inputmode: 'numeric', onInput: function (x) { f.fees[d.id] = x; } }));
    });
    var save = act(el('button', { class: 'btn btn-primary', text: 'Enregistrer' }), async function () {
      var c = Number(f.commission);
      if (isNaN(c) || c < 0 || c > 60) { toast('Commission entre 0 et 60'); return false; }
      var now = new Date().toISOString();
      await SB.patch('app_settings', 'key=eq.deposit_number_wave', { value: f.wave, updated_at: now });
      await SB.patch('app_settings', 'key=eq.deposit_number_orange', { value: f.orange, updated_at: now });
      await SB.patch('app_settings', 'key=eq.commission_percent', { value: c, updated_at: now });
      for (var i = 0; i < divs.length; i++) {
        var fee = parseInt(f.fees[divs[i].id], 10);
        if (isNaN(fee) || fee < 0) { toast('Frais invalides : ' + divs[i].name); return false; }
        await SB.patch('divisions', 'id=eq.' + divs[i].id, { base_fee: fee });
      }
    });
    body.appendChild(save);
  });

  routes['/org/annonces'] = authedOrg(async function () {
    var form = el('div', { class: 'form' }), list = el('div', { class: 'list' });
    mount(orgShell('Annonces', [el('div', { class: 'card' }, form), el('div', { style: 'height:14px' }), list]));
    var d = { title: '', body: '', pinned: false };
    form.appendChild(field('a-title', 'Titre', { onInput: function (x) { d.title = x; } }));
    var ta = el('textarea', { class: 'input', id: 'a-body', oninput: function (e) { d.body = e.target.value; } });
    form.appendChild(el('div', { class: 'field' }, el('label', { for: 'a-body', text: 'Message' }), ta));
    form.appendChild(el('label', { class: 'check', for: 'a-pin' }, el('input', { type: 'checkbox', id: 'a-pin', onchange: function (e) { d.pinned = e.target.checked; } }), 'Épingler en haut'));
    form.appendChild(act(el('button', { class: 'btn btn-primary', text: 'Publier' }), async function () {
      if (!d.title.trim() || !d.body.trim()) { toast('Titre et message requis'); return false; }
      await SB.insert('announcements', { title: d.title.trim(), body: d.body.trim(), pinned: d.pinned, author: SB.user().id });
    }));
    var rows = [];
    try { rows = await SB.select('announcements', 'select=id,title,published_at&order=published_at.desc&limit=20'); } catch (err) { logError(err, 'ann'); }
    rows.forEach(function (a) {
      list.appendChild(el('div', { class: 'item' }, el('div', { class: 't', text: a.title }), el('div', { class: 'd', text: fmtDate(a.published_at) }),
        el('div', { class: 'btn-row' }, act(el('button', { class: 'btn btn-ghost btn-small', text: 'Supprimer' }), async function () {
          if (!window.confirm('Supprimer cette annonce ?')) return false;
          await SB.del('announcements', 'id=eq.' + a.id);
        }))));
    });
  });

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