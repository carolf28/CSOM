// ---------------------
// TRANSLATIONS
// ---------------------
const translations = {
  en: {
    mobile_loading_message: "If you're on mobile,<br>unmute or use 🎧",

    // Navigation translations
    menu_button: "Menu",
    nav_quemsomos: "About Us",
    nav_barulhario: "Barulhário",
    nav_oficinascsom: "CSOM Workshops",
    nav_criacoescsom: "CSOM Creations",
    nav_tshirts: "T-Shirts",
    nav_contacto: "Contact",

    // INDEX HTML
    sidebar_upcoming_events: "UPCOMING EVENTS",




   
    events_upcoming_title: "Upcoming Events",

    // Event 1
// Event 11
event10_title: "After a well-spent summer ؛ଓ⋆.ೃ𐦍*:･⋆𐦍.ೃ࿔:･, we're back with our workshops and we've invited our friend Felice Furioso to make a Bed of Nails (*)",

event10_date: "17/10/2026",

event10_location: "Paço de Arcos",

event10_desc1: "This circuit explores the positive feedback of an LM358 operational amplifier to generate oscillations and noise. When you touch certain nails, you are introducing the electrical resistance of your body into the circuit.<br><br>Age: +14<br>Duration: 4h<br>Time: 2–6pm<br>Price: 25 🦋<br><br>(*) Bed of Nails is a creation by Dirty Electronics.",

event10_highlight: "<strong>More info and workshop registration:</strong> <a href=\"mailto:csom@riseup.net\" target=\"_blank\">csom@riseup.net</a>",

    start_button_text: "[click the copper stripes]",

    // ABOUT PAGE
    page_title_about: "About Us",
    csom_team_caption: "© Photo by Vera Marmelo",

    about_intro: "<strong>CSOM</strong> is a sound and electronics project that promotes autonomous and inclusive pedagogies, sharing tools, and demystifying knowledge. Through workshops and various gatherings, we aim to create spaces for listening, experimentation, and collective learning.",
    history_intro: "Since the beginning of 2025, we have organized a series of workshops and moments of sound experimentation. We held some activities in our studio in Almada, as well as in spaces, cultural associations, and festivals in Lisbon, Sintra, Coimbra, Porto, and Cape Verde.",
    history_barulhario: "In September we inaugurated BARULHÁRIO, which integrates CSOM activities as an educational proposal for sound exploration for children and teenagers.",
    history_team: "The CSOM team consists of: <br> <strong>Mariana Pinho</strong> <br> <strong>Miguel Limão</strong>",
    
    contact_title: "Contact",
    contact_form_title: "Want to get in touch?<br>Send us a message.",
    contact_form_subtitle: "We will respond as soon as possible.",
    form_name: "Name",
    form_email: "Email",
    form_message: "Message",
    form_submit: "Send",

    // OFICINAS PAGE

    workshop_asmr_title: "CSOM WORKSHOP “ASMR (AMIGAS DO SOM MEGA RADICAL)”",
    workshop_asmr_credits: "5 December 2026<br>Festival Cometa at ZABRA",
    workshop_asmr_desc: "In this workshop we will solder and build contact microphones (piezos) and explore the resonances of different instruments, surfaces and sound objects. At the end, we will try out the microphones with different effects and pedals, and discover new possibilities for mega radical listening and sound-making 🧚‍♀️〰️🎶.",

    workshop_bednails_title: "CSOM WORKSHOP “BED OF NAILS”",
    workshop_bednails_credits: "17 October 2026<br>Paço de Arcos",
    workshop_bednails_desc: "After a well-spent summer ଓ⋆.ೃ𐦍*:･⋆𐦍.ೃ࿔*:･, we came back to our workshops and invited our friend Felice Furioso to make a Bed of Nails (*).<br><br>This circuit explores the positive feedback of an LM358 operational amplifier to generate oscillations and noise. When you touch certain nails, you introduce your body's electrical resistance into the circuit.<br><br>We learned a new circuit, hammered, painted and put everything together among new and old friends :) and at the end we tried everything out before heading to the Acampada no Rossio!<br><br>(*) Bed of Nails is a creation by Dirty Electronics.",

    workshop_build_title_cabos: "CABLE WORKSHOP (=^-ω-^=)",
    workshop_build_credits_cabos: "9 May 2026<br>União Setubalense, Setúbal",
    workshop_build_desc_cabos: "Documentation from the CSOM – C(ABL)ES workshop at the 2nd Popular Technology Festival, held at União Setubalense. In this workshop we learned how to make a variety of practical and stylish cables! Long live autonomy and popular self-organization!<br><br>Congratulations to the festival team for putting together this incredible gathering ｡.•¨•♬✧<br>𝟙𝟛𝟙𝟚 🔥",

    workshop_sampler_title: "Build a Sampler",
    workshop_sampler_credits: "7 February 2026<br>Damas, Lisbon",
    workshop_sampler_desc: "Using a module with an integrated circuit and a microphone, we will solder several components and build a UOꙨOU Sampler. It has two mini-jack IN/OUT outputs that you can connect to another audio source or directly to a speaker. It has non-volatile memory, which means that if you turn it off and on again, the sample will remain stored. It is powered by a 9-volt battery.",


    workshops_title: "CSOM Workshops",
    workshops_about_title: "About the CSOM workshops",
    workshops_about_desc: "CSOM workshops are spaces for learning, sharing, and experimentation. Open to everyone, whether you have experience in electronics or not.",

    workshop_build_title: "Build Your Own Electro-Acoustic Box",
    workshop_build_credits: "14 September 2025<br>Escola do Povo at Festival Clarão, Sintra",
    workshop_build_desc: "In this workshop we will learn how to solder and build an electro-acoustic box made with piezo microphones and springs. It has a mini-jack audio output so you can connect it directly to a speaker or to effects pedals.",

    workshop_photosynth_title: "Build a PHOTOSYNTH",
    workshop_photosynth_credits: "23 August 2025<br>Casa das Artes Bissaya Barreto, Coimbra",
    workshop_photosynth_desc: "In this workshop, we’ll learn to build a PHOTOSYNTH 𓆙𓆙𓆙 — a synthesizer that works with photosensitive cells. These cells convert light intensity into an electrical signal that controls the frequency and modulation of the generated sound. You can play it with your hand by moving closer or farther to let in more or less light. You can also use a flashlight or other light source to create different sounds.",

    toke_title: "SYNTH TOKE",
    toke_credits: "6 August 2025<br>Armazém Pedreira, Porto",
    toke_description: "TOKE is a synth played by connecting two or more copper strips, with your body acting as the electrical conductor. The more skin contact you have with TOKE, the stronger the sound becomes. Using copper tape, we will design different circuits and explore various tones and volumes. You can also experiment with friends, forming a resistance chain where bodies conduct sound. With a CMOS chip, capacitors, and copper tape, we will solder and build the TOKE. It is powered by a 9-Volt battery and has a mini-jack output so you can plug it directly into a speaker or effects pedals.",

    toke_july_title: "SYNTH TOKE",
    toke_july_credits: "6 July 2025<br>Atelier Formigueiro, Almada",
    toke_july_description: "TOKE is a synth played by connecting two or more copper strips, with your body acting as the electrical conductor. The more skin contact you have with TOKE, the stronger the sound becomes. Using copper tape, we design different circuits and explore various tones and volumes. You can also experiment with friends and form a resistance chain where bodies conduct sound.",

    mixer_title: "Build Your Own Mixer",
    mixer_credits: "25 May 2025<br>Atelier Formigueiro, Almada",
    mixer_description: "In this workshop, we will learn to build a 4-channel passive mixer. A passive mixer does not require a power supply and allows you to combine multiple audio signals into a single output. Using resistors and potentiometers, we will solder and build a portable mixer that you can take anywhere.",

    workshop_build_title_funchal: "Build a Synth!",
    workshop_build_credits_funchal: "3 April 2026<br>Rua do Quebra Costas 33, Funchal",
    workshop_build_desc_funchal: "In this workshop, we learn how to solder and build a PHOTOSYNTH, a synthesizer that works with photosensitive cells. These cells transform light intensity into an electrical signal, which then controls the frequency and modulation of the generated sound. You can modulate the sound with a knob or with your hand, by moving closer or further away to let in more or less light. You can also use a flashlight or another light source to create different sounds.",

     // BARULHARIO PAGE

    barulhario_line1: "collective listening",
    barulhario_line2: "collecting sounds",
    barulhario_line3: "sound experimentation",
    barulhario_line4: "self-built musical instruments",
    barulhario_line5: "DIY school",

    barulhario_title: "What is Barulhário?",
    barulhario_description: "Barulhário is part of CSOM as an educational program focused on sound for children and teenagers. Collective listening, sound experimentation, self-built musical instruments, and much more.",

    barulhario_estrela_title: "BARULHÁRIO WORKSHOP “𝑒𝓈𝓉𝓇𝑒𝓁𝒶 𝒹𝑜 𝓃𝑜𝒾𝓈𝑒”",
    barulhario_estrela_credits: "19 and 20 June 2026<br>Interzona Festival, Faro",
    barulhario_estrela_description: "CSOM was at the Interzona festival in Faro to present the 𝑒𝓈𝓉𝓇𝑒𝓁𝒶 𝒹𝑜 𝓃𝑜𝒾𝓈𝑒 ＊•̩̩͙✩•̩̩͙˚ a portable synthesizer with 2 oscillators and a built-in speaker. We started by decorating the synth box with paint, coloured pens, glitter and anything goooes.<br><br>Then we discovered how sound and electricity work while building an electronic circuit on a breadboard. In the end, everyone took home a portable synthesizer powered by a 9V battery — ready for loooots of csonic experiments!",

    barulhario_funchal_title: "Noise Painting",
    barulhario_funchal_credits: "4 April 2026<br>Rua do Quebra Costas 33, Funchal",
    barulhario_funchal_description: "In this workshop, painting turned into noise! We talked about sound and electricity, and learned how to assemble an electronic circuit on a breadboard. Then, inspired by Ana Silva’s exhibition, we transformed our brushstrokes into a collective sound painting.",

    barulhario_instrumentos_title: "Sound Instrument Building",
    barulhario_instrumentos_credits: "26 October 2025<br>Municipality of Tarrafal de Santiago, Cape Verde",
    barulhario_instrumentos_description: "In October, we held a workshop to build a collective sound instrument in collaboration with the Municipality of Tarrafal (Santiago, Cape Verde). We talked about some concepts of sound and electronics and learned how to solder cables and piezo microphones. Then we assembled everything onto a metal plate using bottle caps, springs, and other objects. It was sabiiii dimas!",

    barulhario_desenho_title: "Sound Drawing",
    barulhario_desenho_credits: "11 October 2025<br>Lisboa Soa Festival",
    barulhario_desenho_description: "In this Barulhário workshop, we explored sound and electricity, assembling our first electronic circuit on a breadboard. At the end, all the circuits come together to create a collective sound drawing.",

    barulhario_alfabeto_title: "Sound Exploration - Sonic Alphabet",
    barulhario_alfabeto_credits: "27 September 2025<br>Bairro dos Museus Festival, Cascais",
    barulhario_alfabeto_description: "Through a game of interpretation and association, we will draw and create a collective alphabet of sounds and images to tell a drawn and musical story.",
     
    
    // Criassons PAGE
    creations_title: "CSOM Creations",
    tshirts_title: "T-Shirts",
    tshirts_intro_title: "CSOM T-shirts",
    tshirts_intro_desc: "ºººººººººº We're sooooo happy to announce the new CSOM t-shirts designed by <strong>Elliot Charrua</strong> !!! They come in white, pink and jade green 🌟📯<br><br>If you want to show off this t-shirt and support CSOM, send us a message or an email at <a href=\"mailto:csom@riseup.net\">csom@riseup.net</a> 💌",
    tshirts_price: "Price: 20 sons 🎶",
    tshirts_rosa: "Pink",
    tshirts_verde: "Jade green",
    tshirts_branco: "White",
    tshirts_costas: "Back",
    tshirts_desenho: "Drawing by Elliot Charrua",
    mixer_legend: "4-CHANNEL MIXER"



  }
};

























// ---------------------
// LANGUAGE SWITCHING
// ---------------------
let currentLang = "pt"; 
const originalText = {};
const originalPlaceholder = {};

// ---------------------
// Initialize language and store PT text
// ---------------------
export function initLanguage(buttonSelector = "#lang-btn") {
  const buttonElement = document.querySelector(buttonSelector);

  // Store PT text at page load (use innerHTML to keep HTML like <br>)
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) {
      originalText[key] = el.innerHTML;
    }
  });

  // Store PT placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key) {
      originalPlaceholder[key] = el.placeholder;
    }
  });

  // Determine current language: saved or browser
  const savedLang = localStorage.getItem("siteLang");
  if (savedLang && (savedLang === "pt" || savedLang === "en")) {
    currentLang = savedLang;
  } else {
    const browserLang = navigator.language || navigator.userLanguage;
    currentLang = browserLang.startsWith("en") ? "en" : "pt";
  }

  // Apply language to page
  applyLanguage();

  // Setup button click
  if (buttonElement) {
    buttonElement.textContent = currentLang === "pt" ? "EN" : "PT";
    buttonElement.addEventListener("click", () => toggleLanguage(buttonElement));
  }
}

// ---------------------
// Apply current language to all elements
// ---------------------
function applyLanguage() {
  document.documentElement.lang = currentLang;

  // Translate innerHTML elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!key) return;

    if (currentLang === "en" && translations.en[key]) {
      el.innerHTML = translations.en[key]; // keep <br> if present
    } else {
      el.innerHTML = originalText[key]; // restore PT
    }
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (!key) return;

    if (currentLang === "en" && translations.en[key]) {
      el.placeholder = translations.en[key];
    } else {
      el.placeholder = originalPlaceholder[key]; // restore PT
    }
  });
}

// ---------------------
// Toggle language
// ---------------------
export function toggleLanguage(buttonElement) {
  currentLang = currentLang === "pt" ? "en" : "pt";

  applyLanguage();

  if (buttonElement) {
    buttonElement.textContent = currentLang === "pt" ? "EN" : "PT";
  }

  localStorage.setItem("siteLang", currentLang);
}
