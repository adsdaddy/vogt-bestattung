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
  logoHeart: `${CDN}/logo-heart_d56c6feb.webp`,
  logoHeartPng: `${CDN}/logo-heart_5903959f.png`,
  logoWordmark: `${CDN}/logo-wordmark_a6cef766.webp`,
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
  // Team & Partner
  leoniePortrait2:  `${CDN}/leonie-portrait-2_c3e1f43d.webp`,
  leonieCeremony:   `${CDN}/leonie-ceremony_d40c592b.png`,
  veraHecker:       `${CDN}/vera-hecker_255de6e0.webp`,
  fluxyPoppy:       `${CDN}/fluxy-poppy_3c87d1be.png`,
  herzklange:       `${CDN}/herzklange_9e42b02c.webp`,
  rudigerHusemeyer: `${CDN}/rudiger-husemeyer_48182f0a.png`,
  markusKaufmann:   `${CDN}/markus-kaufmann_b076a5af.png`,
  meinHerzjuwel:    `${CDN}/mein-herzjuwel_c5801cc3.webp`,
  trustDe:          `${CDN}/trust-de_649ba43d.png`,
  // Kirchheimerleben article images
  kirchheimFull:    `${CDN}/kirchheim-article-full_5c51d590.webp`,
  kirchheimProducts:`${CDN}/kirchheim-products_1fd14fbe.webp`,
  kirchheimMoped:   `${CDN}/kirchheim-moped_216d9512.webp`,
  kirchheimPdf:     `${CDN}/BerichtKirchheimerleben_VogtBestattungen_740f88e0.pdf`,
  // New uploads
  regineKueblerProbst: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663451841155/dnTIxaRiKljZtvWc.webp",
  diamantbestattung:   "https://files.manuscdn.com/user_upload_by_module/session_file/310519663451841155/FDEGiLRAuQcXekxe.webp",
  // Bestattungsart hero images
  bestattungErd:          "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-erd-SidJJt5C3gEAUAqiMYnUep.webp",
  bestattungFeuer:        "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-feuer-2FAKjQhhfeLSJ6acYTShiC.webp",
  bestattungBaum:         "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-baum-C8edGESRURZvRWnt6smoqX.webp",
  bestattungSee:          "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-see-282pUFzdX3dFRvq2BtgMah.webp",
  bestattungAnonym:       "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-anonym-v2-n5zatbnhsmXGWFSrXyLgxW.webp",
  bestattungEinaescherung:"https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-einaescherung-2vnwZzP9pRDuQPDo5YRGsC.webp",
  bestattungLuft:         "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-luft-nmKCNScriXXxubVduNyAfQ.webp",
  bestattungDiamant:      "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/bestattung-diamant-hyL5AhmC5XotQzUqn2k5Ao.webp",
} as const;
