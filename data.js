/* ─────────────────────────────────────────────────────────────
   DATA LAYER
   Edit this file to repoint the sheet at a different category,
   a different study, or a different set of numbers.
   Nothing else needs to change.
   ───────────────────────────────────────────────────────────── */

const SHEET = {

  header: {
    eyebrow: "Category Study · 2026",
    title:   "Drinkware"
  },

  hero: {
    kicker:  "Lifetime impressions",
    figure:  "1,300",
    // markCount drives the dot field. Keep it equal to the figure.
    markCount: 1300,
    deck: [
      "Impressions a single piece of",
      "promotional drinkware generates",
      "over its working life."
    ],
    badge:     "1¢",
    noteTitle: "About one cent per impression",
    noteBody:  "Media does not get cheaper than that.",
    markNote:  "Each mark is one impression"
  },

  strip: [
    { value: "77%", lines: ["use promotional drinkware", "at least once a week"] },
    { value: "80%", lines: ["keep it in rotation for",   "more than one year"] },
    { value: "80%", lines: ["view the advertiser more",  "favorably afterward"] }
  ],

  bars: {
    title: "Why it doesn't get thrown away",
    note:  "Share of consumers",
    items: [
      { label: "Useful to have",     value: 87 },
      { label: "Attractive",         value: 45 },
      { label: "Enjoyable to have",  value: 42 },
      { label: "Contact reference",  value: 18 }
    ]
  },

  attrs: {
    title: "Favorability lift when the piece is…",
    items: [
      { label: "Sustainable",           value: 75 },
      { label: "Made in USA",           value: 77 },
      { label: "Socially responsible",  value: 71 }
    ]
  },

  band: {
    value: "74%",
    lead:  "would be more likely to do business with the advertiser",
    sub:   "who handed it to them.",
    url:   "becreativetx.com"
  },

  footer: {
    positioning: "Sourced, proofed, and delivered by Chris Brignole. " +
                 "Twenty-five years of vendor relationships, one point of contact.",
    source:      "Data: 2026 Ad Impressions Study, Advertising Specialty Institute.",
    address:     "10840 Switzer Ave, Dallas, TX 75238 · becreative.orders@gmail.com"
  }
};

/* ─────────────────────────────────────────────────────────────
   THEMES
   Add a theme by copying a block. The key becomes the button
   label and the value of <html data-theme="…">.
   ───────────────────────────────────────────────────────────── */

const THEMES = {
  press: {
    label: "Press",
    note:  "CMYK — the four bars are the four plates."
  },
  signal: {
    label: "Signal",
    note:  "Single cobalt accent, tonal ramp."
  },
  ember: {
    label: "Ember",
    note:  "Warm rust accent, tonal ramp."
  },
  mono: {
    label: "Mono",
    note:  "Black and white. Matches the live site exactly."
  }
};
