// VOGT Bestattungen – Company Constants
// Single source of truth for all contact and brand data

export const COMPANY = {
  name: "Vogt Bestattungen",
  legalName: "Leonie Vogt – Vogt Bestattungen",
  slogan: "Ihre Bestatterin mit Herz",
  phone: "015 566 866 603",
  phoneTel: "+4915566866603",
  email: "info@vogtbestattung.de",
  website: "www.vogtbestattung.de",
  address: "Kelterstraße 69",
  postcode: "73265",
  city: "Dettingen unter Teck",
  ceo: "Leonie Vogt",
  industry: "Bestattungsunternehmen & Trauerbegleitung",
  region: "Kirchheim/Teck · Bissingen · Dettingen · Weilheim",
  year: new Date().getFullYear(),
  whatsapp: "https://wa.me/4915566866603",
  openingHours: {
    monday: "10:00 – 11:30 Uhr",
    thursday: "16:00 – 17:30 Uhr",
    note: "Termine nach Vereinbarung",
  },
  certifications: ["VuB – Verband unabhängiger Bestatter", "FriedWald®-Partner", "Zertifizierte Trauerbegleitung für Kinder"],
} as const;

export const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev";

export const ASSETS = {
  logoSvg: `${CDN}/logo-vogt_93e3dc02.svg`,
  logoPng: `${CDN}/logo-neu_06fa145b.png`,
  logoFull: `${CDN}/logo-full_58376573.webp`,
  logoOfficial: `${CDN}/logo-official_67f12291.svg`,
  leonieHQ: `${CDN}/leonie-portrait-hq_c2dcb1d8.webp`,
  imgLeafRock: `${CDN}/img-leaf-rock_d9a05683.webp`,
  imgFoggyForest: `${CDN}/img-foggy-forest_4f5afc58.webp`,
  imgPoppyField: `${CDN}/img-poppy-field_556eebcc.webp`,
  imgDeer: `${CDN}/img-deer_d258b732.webp`,
  imgSeagull: `${CDN}/img-seagull_b771974b.webp`,
  imgWoodenUrn: `${CDN}/img-wooden-urn_e8509fa3.webp`,
  imgHeartBalloon: `${CDN}/img-heart-balloon_a6c6f89d.webp`,
  imgLightForest: `${CDN}/img-light-forest_461057ed.webp`,
  imgWhiteBlossoms: `${CDN}/img-white-blossoms_f46e6e56.webp`,
  imgLeoniePortrait: `${CDN}/img-leonie-portrait_ac0f917a.webp`,
} as const;
