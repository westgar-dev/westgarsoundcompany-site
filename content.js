/*
  Westgar Sound Company: page content
  -----------------------------------
  All text for westgarsoundcompany.com lives here. Edit, save, push.

  Credits:
    featured - shown large with posters (images in images/posters/)
    list     - every credit, newest first. The first `creditsShown` rows show
               until a visitor clicks "Show all".
  Clients: names shown as text.
  Reel: leave `reel` as null to hide the section. When the reel is ready, set it to
        { type: "reelcrafter", id: "..." }, { type: "vimeo", id: "..." } or { type: "youtube", id: "..." }

  Languages work like the other Westgar pages: copy the `en` block, rename it,
  translate, and add the code to `languages`.
*/

window.WSC = {
  defaultLang: "en",
  languages: ["en"],

  // TODO: create this address (or an alias) in Google Workspace before launch
  email: "jestrada@westgar.net",

  reel: null,

  // Hero and title style: "original" (tall condensed), "fader" (letters swell like a level meter)
  // or "scope" (soft serif with a scrubbing playhead). Preview any with ?hero=fader etc.
  heroStyle: "scope",

  featured: [
    { title: "Driver Ed", year: 2026, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer, Dialogue Editor",
      poster: "/images/posters/driver-ed.jpg",
      laurels: [{ src: "/images/laurel-pittsburgh.png", alt: "Best Picture Winner, The Pittsburgh Moving Picture Festival: Thriller Picture Show 2026" }, { src: "/images/laurel-fantasy.png", alt: "Winner, Best Feature Film, Fantasy/Sci-Fi Film & Screenplay Festival 2026" }] },
    { title: "Mendocino", year: 2026, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer",
      poster: "/images/posters/mendocino.jpg" },
    { title: "Contact Tracing", year: 2025, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer",
      poster: "/images/posters/contact-tracing.jpg",
      laurels: [{ src: "/images/laurel-ct-awareness-best-acting-ensemble.png", alt: "Best Acting Ensemble, Awareness Film Festival 2025" }, { src: "/images/laurel-ct-culver-city-best-feature-screenplay.png", alt: "Best Feature Screenplay, Culver City Film Festival 2025" }, { src: "/images/laurel-ct-indiewood-best-actress.png", alt: "Best Actress, Indiewood Film Festival Hollywood 2026" }, { src: "/images/laurel-ct-dciff-official-selection.png", alt: "Official Selection, DC Independent Film Festival 2026" }, { src: "/images/laurel-ct-love-and-hope-official-selection.png", alt: "Official Selection, Love & Hope International Film Festival, Barcelona 2026" }] },
    { title: "Love and Communication", year: 2022, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer",
      poster: "/images/posters/love-and-communication.jpg" }
  ],

  creditsShown: 10,
  credits: [
    { title: "Driver Ed", year: 2026, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer, Dialogue Editor" },
    { title: "Mendocino", year: 2026, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "Contact Tracing", year: 2025, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "Dark Berry", year: 2025, format: "Short", role: "Audio Post-Production Supervisor" },
    { title: "Final Vows", year: 2024, format: "Feature", role: "Supervising Sound Editor" },
    { title: "Dragonfly", year: 2023, format: "Short", role: "Sound Mixer" },
    { title: "Cinturón negro", year: 2023, format: "Short", role: "Supervising Sound Editor" },
    { title: "Solitary", year: 2022, format: "Short", role: "Sound Editor, Re-Recording Mixer" },
    { title: "Love and Communication", year: 2022, format: "Feature", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "Riding Scooters", year: 2021, format: "Short", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "And So Fell the Sky", year: 2021, format: "Short", role: "Supervising Sound Editor, Sound Designer, Re-Recording Mixer" },
    { title: "Fruitless", year: 2020, format: "Short", role: "Re-Recording Mixer" },
    { title: "Placeholder Title", year: 2020, format: "Short", role: "Sound Effects Editor" },
    { title: "Blind", year: 2020, format: "Short", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "Brave Ones", year: 2020, format: "Short", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "Return to Sender", year: 2019, format: "Short", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "Scum", year: 2019, format: "Short", role: "Re-Recording Mixer" },
    { title: "Fleck", year: 2019, format: "Short", role: "Supervising Sound Editor, Re-Recording Mixer, ADR Recordist" },
    { title: "Camping", year: 2019, format: "Short", role: "Re-Recording Mixer" },
    { title: "In This Land We're Briefly Ghosts", year: 2019, format: "Short", role: "Supervising Sound Editor, Re-Recording Mixer" },
    { title: "You Up?", year: 2019, format: "Short", role: "Re-Recording Mixer" },
    { title: "Ringmen", year: 2019, format: "Short", role: "Post-Production Sound" },
    { title: "Cul-de-Sac", year: 2018, format: "Short", role: "Supervising Sound Editor, Sound Editor, Re-Recording Mixer" },
    { title: "Jalogüin", year: 2018, format: "Short", role: "Supervising Sound Editor" },
    { title: "The Countries We Love", year: 2018, format: "Short", role: "Sound Editor, Sound Mixer" },
    { title: "Edge of Internment", year: 2018, format: "Short", role: "Sound Editor, Re-Recording Mixer" },
    { title: "Other People", year: 2018, format: "Short", role: "Sound Mixer" },
    { title: "Our Way Home", year: 2018, format: "Short", role: "Sound Designer" },
    { title: "Limboland", year: 2018, format: "Short", role: "Supervising Sound Editor" }
  ],

  clients: ["AMTU Films", "Peacemaker International", "Infinite Pictures", "Killa Films", "Alexandra House Productions",
            "LAC Productions", "Voxx Studios", "Iyuno", "BBQ Media", "Universo Podcast", "La Rockolita Studio"],

  text: {
    en: {
      langName: "English",
      pageTitle: "Westgar Sound Company",
      metaDescription:
        "Westgar Sound Company: sound editing, sound design, ADR and re-recording mixing for features, series, shorts and animation. Los Angeles.",

      navServices: "Services",
      navCredits: "Credits",
      navClients: "Clients",
      navQuote: "Get a quote",

      heroLine: "Sound for picture. Dialogue, design, ADR and the final mix for features, series, shorts and animation.",
      heroQuote: "Request a quote",
      heroCredits: "See credits",
      heroPlace: "Los Angeles",

      servicesTitle: "Services",
      services: [
        { title: "Re-recording mixing", text: "The final mix, where dialogue, music and effects become one soundtrack, balanced in service of the story." },
        { title: "Sound editing and design", text: "Supervising the full soundtrack: dialogue editing, effects, backgrounds, Foley and sound design." },
        { title: "Dialogue, ADR and voice", text: "ADR and dialogue recording for film and series, plus voice recording for animation and games." },
        { title: "Deliverables", text: "Mixes and stems ready for festivals, streaming and theatrical release, built to the specs you're delivering to." }
      ],

      reelTitle: "Reel",

      creditsTitle: "Credits",
      creditsIntro: "Supervising, editing and mixing credits.",
      creditsAll: "All credits",
      showAllCredits: "Show all {n} credits",
      showFewerCredits: "Show fewer",
      colYear: "Year",
      colTitle: "Title",
      colFormat: "Format",
      colRole: "Role",

      clientsTitle: "Clients",

      quoteTitle: "Get a quote",
      quoteIntro: "Tell us about the project. The more we know about runtime, deadlines and deliverables, the more accurate the quote.",

      fName: "Your name",
      fEmail: "Email",
      fCompany: "Company or production",
      fProject: "Project title",
      fFormat: "Format",
      fFormatPick: "Choose one",
      fFormatOptions: ["Feature", "Short", "Series", "Documentary", "Animation", "Commercial", "Podcast", "Other"],
      fRuntime: "Runtime",
      fRuntimeHint: "For example: 92 min, or 8 x 30 min",
      fServices: "Services needed",
      fServiceOptions: ["Re-recording mix", "Sound editing and design", "Dialogue editing", "ADR", "Foley", "Stems and M&E"],
      fLock: "Picture lock",
      fDelivery: "Delivery date",
      fSpecs: "Delivering to",
      fSpecsHint: "Festivals, a streamer, theatrical, broadcast",
      fBudget: "Budget range",
      fNotes: "Anything else",
      optional: "optional",
      sendQuote: "Write the quote email",
      sentNote: "Your email app should open with everything filled in. If it doesn't, write to",
      errRequired: "Fill this in to continue.",
      errEmail: "Enter an email address like name@example.com.",
      errServices: "Choose at least one service.",
      errSummary: "Some fields need attention.",
      mailSubject: "Quote request",

      footerDivision: "Westgar Sound Company is a division of",
      footerRights: "All rights reserved.",
      footerAccess: "Accessibility"
    }
  }
};
