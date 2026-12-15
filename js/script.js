/* =============================================
   SCRIPT.JS - Portfolio grupp 16

   Så här hänger HTML och JavaScript ihop:
   - ACTION: data-js-action="..." på elementet man klickar på
             eller skriver i. Namnet kopplas till en funktion
             i objekten clickActions och inputActions längre ner.
   - DATA:   data-...-attribut med extra information,
             t.ex. data-email eller data-project-id.
             Läses med element.dataset.
   - TARGET: data-js-target="..." på elementet där resultatet
             ska synas.

   Krokar i HTML:
     toggle-menu      – visa/dölj menyn (alla sidor)
     copy-email       – kopiera e-postadressen (sidfoten)
     toggle-details   – visa/dölj mer om ett projekt (projekt.html)
     count-characters – räkna tecken i meddelandet (kontakt.html)
   ============================================= */


/* ---------- ACTION: toggle-menu ----------
   DATA:   data-menu-name="main"
   TARGET: data-js-target="nav-list" */
function toggleMenu(button) {
  const menuName = button.dataset.menuName;
  const navList = document.querySelector('[data-js-target="nav-list"]');

  if (!navList) {
    console.warn('Hittade ingen meny för: ' + menuName);
    return;
  }

  // aria-expanded säger om menyn är öppen ("true") eller stängd ("false")
  const isOpen = button.getAttribute('aria-expanded') === 'true';

  button.setAttribute('aria-expanded', String(!isOpen));
  navList.hidden = isOpen; // var den öppen döljs den, och tvärtom
}


/* ---------- ACTION: copy-email ----------
   DATA:   data-email="ms.x@example.com"
   TARGET: data-js-target="copy-status" */
async function copyEmail(button) {
  const email = button.dataset.email;
  const status = document.querySelector('[data-js-target="copy-status"]');

  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'E-postadressen ' + email + ' är kopierad.';
  } catch (error) {
    // T.ex. om webbläsaren inte tillåter kopiering
    status.textContent = 'Det gick inte att kopiera. Adressen är ' + email + '.';
  }
}


/* ---------- ACTION: toggle-details ----------
   DATA:   data-project-id="1"
   TARGET: data-js-target="project-details" (med id="details-1") */
function toggleDetails(button) {
  const projectId = button.dataset.projectId;
  const details = document.querySelector(
    '#details-' + projectId + '[data-js-target="project-details"]'
  );

  if (!details) {
    console.warn('Hittade ingen beskrivning för projekt ' + projectId);
    return;
  }

  const isOpen = button.getAttribute('aria-expanded') === 'true';

  button.setAttribute('aria-expanded', String(!isOpen));
  details.hidden = isOpen;

  // Byter knapptexten mellan "Visa mer ..." och "Visa mindre ..."
  if (isOpen) {
    button.textContent = button.textContent.replace('Visa mindre', 'Visa mer');
  } else {
    button.textContent = button.textContent.replace('Visa mer', 'Visa mindre');
  }
}


/* ---------- ACTION: count-characters ----------
   DATA:   data-max-length="500"
   TARGET: data-js-target="char-count" */
function countCharacters(textarea) {
  const maxLength = Number(textarea.dataset.maxLength);
  const counter = document.querySelector('[data-js-target="char-count"]');

  if (!counter) {
    return;
  }

  counter.textContent = textarea.value.length + ' av ' + maxLength + ' tecken';
}


/* =============================================
   KOPPLINGEN: ACTION-namn -> funktion
   Namnet till vänster är samma som i data-js-action i HTML.
   ============================================= */

// Händer när man klickar
const clickActions = {
  'toggle-menu': toggleMenu,
  'copy-email': copyEmail,
  'toggle-details': toggleDetails
};

// Händer när man skriver
const inputActions = {
  'count-characters': countCharacters
};

/* Läser data-js-action på elementet och anropar rätt funktion.
   En lyssnare på hela dokumentet räcker för alla knappar
   (det kallas event delegation). */
function runAction(event, actions) {
  const element = event.target.closest('[data-js-action]');

  if (!element) {
    return;
  }

  const actionName = element.dataset.jsAction;
  const actionFunction = actions[actionName];

  if (actionFunction) {
    actionFunction(element, event);
  }
}

document.addEventListener('click', function (event) {
  runAction(event, clickActions);
});

document.addEventListener('input', function (event) {
  runAction(event, inputActions);
});


/* =============================================
   START: när sidan laddas
   ============================================= */

/* Menyn är stängd på mobil och alltid öppen på dator.
   768px är samma brytpunkt som i style.css. */
const mobileScreen = window.matchMedia('(max-width: 767px)');

function updateMenuForScreen() {
  const button = document.querySelector('[data-js-action="toggle-menu"]');
  const navList = document.querySelector('[data-js-target="nav-list"]');

  if (!button || !navList) {
    return;
  }

  const isMobile = mobileScreen.matches;

  button.setAttribute('aria-expanded', String(!isMobile));
  navList.hidden = isMobile;
}

mobileScreen.addEventListener('change', updateMenuForScreen);
updateMenuForScreen();

// Visar rätt antal tecken direkt om webbläsaren har sparat text i fältet
document.querySelectorAll('[data-js-action="count-characters"]').forEach(countCharacters);
