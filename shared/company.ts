// VOGT Bestattungen – Company Constants
// Single source of truth for all contact and brand data

export const COMPANY = {
  name: "Vogt Bestattungen",
  legalName: "Leonie Vogt – Vogt Bestattungen",
  slogan: "Ihre Bestatterin mit Herz",
  phone: "015 566 866 603",
  phoneTel: "+4915566866603",
  email: "info@vogtbestattung.de",
  website: "vogtbestattung.de",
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
  certifications: ["VuB – Verband unabhängiger Bestatter", "FriedWald®-Partner", "Zertifizierte Trauerbegleitung für Kinder", "Ruheforst-Partner", "Oase der Ewigkeit", "und viele mehr"],
} as const;

export const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev";
const M = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663451841155";

export const ASSETS = {
  // ── Brand logos (original CDN) ─────────────────────────────────────────────
  logoSvg:       `${CDN}/logo-vogt_93e3dc02.svg`,
  logoPng:       `${CDN}/logo-neu_06fa145b.png`,
  logoFull:      `${CDN}/logo-full_58376573.webp`,
  logoOfficial:  `${CDN}/logo-official_67f12291.svg`,
  logoHeart:     `${CDN}/logo-heart_d56c6feb.webp`,
  logoHeartPng:  `${CDN}/logo-heart_5903959f.png`,
  herzGoldIcon:  `/manus-storage/vogt-herz-gold_7bdcf2df.png`,
  logoWordmark:  `${CDN}/logo-wordmark_a6cef766.webp`,
  leonieHQ:      `${CDN}/leonie-portrait-hq_c2dcb1d8.webp`,
  leonieHQ700w:  `/manus-storage/leonie-hq-700w_63a18fe3.webp`,
  leonieHQ400w:  `/manus-storage/leonie-hq-400w_428d6e13.webp`,

  // ── Stock / nature images (original CDN) ──────────────────────────────────
  imgLeafRock:      `${CDN}/img-leaf-rock_d9a05683.webp`,
  imgFoggyForest:   `${CDN}/img-foggy-forest_4f5afc58.webp`,
  imgFoggyForest800w:  `/manus-storage/foggy-forest-800w_7c8074bf.webp`,
  imgFoggyForest1440w: `/manus-storage/foggy-forest-1440w_97e6c694.webp`,
  imgPoppyField:    `${CDN}/img-poppy-field_556eebcc.webp`,
  imgDeer:          `${CDN}/img-deer_d258b732.webp`,
  imgWoodenUrn:     `${CDN}/img-wooden-urn_e8509fa3.webp`,
  imgHeartBalloon:  `${CDN}/img-heart-balloon_a6c6f89d.webp`,
  imgLightForest:   `${CDN}/img-light-forest_461057ed.webp`,
  imgWhiteBlossoms: `${CDN}/img-white-blossoms_f46e6e56.webp`,
  imgLeoniePortrait:`${CDN}/img-leonie-portrait_ac0f917a.webp`,
  imgLeoniePortrait640w: `/manus-storage/leonie-portrait-640w_ebd872c7.webp`,
  imgLeoniePortrait400w: `/manus-storage/leonie-portrait-400w_b4d3930d.webp`,

  // ── Team & Partner (original CDN) ─────────────────────────────────────────
  leoniePortrait2:  `${CDN}/leonie-portrait-2_c3e1f43d.webp`,
  leonieCeremony:   `${CDN}/leonie-ceremony_d40c592b.png`,
  veraHecker:       `${CDN}/vera-hecker_255de6e0.webp`,
  fluxyPoppy:       `${CDN}/fluxy-poppy_3c87d1be.png`,
  herzklange:       `${CDN}/herzklange_9e42b02c.webp`,
  rudigerHusemeyer: `${CDN}/rudiger-husemeyer_48182f0a.png`,
  markusKaufmann:   `${CDN}/markus-kaufmann_b076a5af.png`,
  meinHerzjuwel:    `${CDN}/mein-herzjuwel_c5801cc3.webp`,
  trustDe:          `${CDN}/trust-de_649ba43d.png`,

  // ── Kirchheimerleben article (original CDN) ───────────────────────────────
  kirchheimFull:    `${CDN}/kirchheim-article-full_5c51d590.webp`,
  kirchheimProducts:`${CDN}/kirchheim-products_1fd14fbe.webp`,
  kirchheimMoped:   `${CDN}/kirchheim-moped_216d9512.webp`,
  kirchheimPdf:     `${CDN}/BerichtKirchheimerleben_VogtBestattungen_740f88e0.pdf`,

  // ── Additional uploads (public CDN) ──────────────────────────────────────
  regineKueblerProbst: `${M}/dnTIxaRiKljZtvWc.webp`,
  diamantbestattung:   `${M}/FDEGiLRAuQcXekxe.webp`,

  // ── Real VOGT photos ──────────────────────────────────────────────────────
  veraPortrait:          `${M}/OXyVWiLTcpaPjGVV.webp`,
  vogtOffice:            `${M}/pIMDusZmhEqgFgMM.webp`,
  arbeit:                `${M}/lZzcMrnXmziOwWQJ.webp`,
  dsc07361:              `${M}/gscbLSTmSJlCahGn.webp`,
  dsc03883:              `${M}/TMYnWnwAXkLJrQhR.webp`,
  dsc03902:              `${M}/ULziimOiSgvrXNnc.webp`,
  dsc04303:              `${M}/SBNimFAEXXMoVYVn.webp`,
  dsc04308:              `${M}/IETdBDioJllILJIg.webp`,
  dsc04314:              `${M}/vaABfpAUNiKpsJZu.webp`,
  dsc04367:              `${M}/ncLVXMmGRXhljDcM.webp`,
  dsc07481:              `${M}/gscbLSTmSJlCahGn.webp`,
  abschiedKrematorium1:  `${M}/BGWKkePSJerVAKNJ.webp`,
  abschiedKrematorium24: `${M}/bsEGhCKKOMjDhAgT.webp`,
  lebensabschied11:      `${M}/GvGSErOlnGqvaOdf.webp`,
  lebensabschied28:      `${M}/QMyaLvLGynPYdvOX.webp`,
  friedhofBegegnung:     `${M}/WlKNcEtsdgcVGKEH.webp`,
  erinnerungsglas:       `${M}/PwJExjQbqzBcUgaR.webp`,
  pilzUrne:              `${M}/SpyrMKyYdckNoSBJ.webp`,
  urnenKreativ:          `${M}/YEqQgZIBkiDiekHJ.webp`,
  trosttiger:            `${M}/MvSNzzAbWCqdnNnQ.webp`,
  treffTrauermutige:     `${M}/epIHxgpUMKRwnuiu.jpg`,
  erinnerungen:          `${M}/EljfcbSbmNCSNlrU.jpg`,
  img1666p:              `${M}/XyJgytyJOlWsTwYr.webp`,
  img1000143601:         `${M}/SBNimFAEXXMoVYVn.webp`,
  img20250226:           `${M}/TMYnWnwAXkLJrQhR.webp`,
  img20250315a:          `${M}/BGWKkePSJerVAKNJ.webp`,
  img20250315b:          `${M}/bsEGhCKKOMjDhAgT.webp`,
  img20250321:           `${M}/GvGSErOlnGqvaOdf.webp`,
  abschiedsrituale:      `${M}/mUGiUsJOrssOLOCI.webp`,

  // ── Bestattungsart hero images (full size) ────────────────────────────────
  bestattungErd:           `${M}/eNrhTZYelBrYxIZr.jpg`,
  bestattungFeuer:         `${M}/oqDMXeijxOhGctXZ.jpg`,
  bestattungBaum:          `${M}/eRSHDTdyDNCFWkYy.jpg`,
  bestattungSee:           `${M}/KrnMaoklaFNcGTRs.jpg`,
  bestattungAnonym:        `${M}/uKuVLYkyBvlmhMvc.jpg`,
  bestattungEinaescherung: `${M}/SuJVHhWGBYSKczyj.jpg`,
  bestattungLuft:          `${M}/tiGvarajhRQPOaic.jpg`,
  bestattungDiamant:       `${M}/SQYwkzofMsrRHGng.jpg`,
  bestattungAnonymV2:      `${M}/tsKSADjADgugAdLl.jpg`,

  // ── Bestattungsart card images (optimized small, 600x400) ─────────────────
  bestattungErdSm:           `${M}/PkJTOhsMdPGWsben.webp`,
  bestattungFeuerSm:         `${M}/IXYKnJcPeEflHrto.webp`,
  bestattungBaumSm:          `${M}/nbYYdjywXVWdceuF.webp`,
  bestattungSeeSm:           `${M}/xLpZXFUUOGFSEVWZ.webp`,
  bestattungAnonymSm:        `${M}/UeedwxUFZxsvopTk.webp`,
  bestattungEinaescherungSm: `${M}/zAHYIYlLdGVPqvbg.webp`,
  bestattungLuftSm:          `${M}/YpFyMAeqfGgKChCj.webp`,
  bestattungDiamantSm:       `${M}/KWpelyRhPjjfyXLP.webp`,

  // ── Leistungen hero images ──────────────────────────────────────────────────
  leistungenBestattung:        `/manus-storage/hero-leonie-arbeit_6e4dcfa3.png`,
  leistungenVorsorge:          `/manus-storage/vorsorge-leistungen_3ead4a18.png`,
  leistungenUeberfuehrung:     `/manus-storage/hero-red-roses_4e97db54.png`,
  leistungenTrauerfeier:       `/manus-storage/trauerfeier-kerzen_13477a36.png`,
  leistungenTrauerrede:        `/manus-storage/hero-memorial-ribbon_20f204e7.png`,
  leistungenTrauerbegleitung:  `https://d2xsxph8kpxj0f.cloudfront.net/310519663451841155/V2n7PhE4HHx92aTiXbF8Ev/trauerbegleitung-hero-c5phMi6DzTDD2G5yw946Fv.webp`,

  // ── Bestattungsarten hero images (new) ───────────────────────────────────────
  bestattungErdHero:           `/manus-storage/hero-erdbestattung_4e8a5b67.png`,
  bestattungFeuerHero:         `/manus-storage/hero-feuerbestattung_3dfb2e3d.png`,
  bestattungBaumHero:          `/manus-storage/hero-baumbestattung_8ddcd46e.png`,
  bestattungEinaescherungHero: `/manus-storage/hero-einaescherung_273096c3.png`,
  bestattungSeeHero:           `/manus-storage/hero-seebestattung_febf139b.png`,
  bestattungAnonymHero:        `/manus-storage/hero-anonyme-bestattung_ad7ddeb1.png`,
  bestattungDiamantHero:       `/manus-storage/hero-diamantbestattung_8a72d9a0.png`,

  // ── Bestattungsart card images (300w optimized for responsive srcset) ───────
  bestattungErd300w:           `/manus-storage/card-erd-300w_d6299b3a.webp`,
  bestattungFeuer300w:         `/manus-storage/card-feuer-300w_fd8e4692.webp`,
  bestattungBaum300w:          `/manus-storage/card-baum-300w_dfc48da9.webp`,
  bestattungSee300w:           `/manus-storage/card-see-300w_cbb15ff3.webp`,
  bestattungAnonym300w:        `/manus-storage/card-anonym-300w_b1319f5e.webp`,
  bestattungEinaescherung300w: `/manus-storage/card-einaescherung-300w_0342cf00.webp`,
  bestattungLuft300w:          `/manus-storage/card-luft-300w_276dc9a3.webp`,
  bestattungDiamant300w:       `/manus-storage/card-diamant-300w_8494df75.webp`,

  // ── Oase der Ewigkeit ─────────────────────────────────────────────────────
  oaseAscheWind:      `${M}/TVupRYBVqfAHTOfe.jpg`,
  oaseBegraebniswald: `${M}/nbeNQbYrGVTZBMza.jpg`,
  oaseBergwiese:      `${M}/lOPtbkFVZfPSYZYk.jpg`,
  oaseFrauAlpen:      `${M}/dSCsFDJNBTyECTvq.jpg`,
  oaseLogo:           `${M}/IEDtXGMQlgQsPBnN.jpg`,
  oaseSeeAlpen:       `${M}/sLuCIuOKWsvLfAKj.jpg`,

  // ── Misc content images ───────────────────────────────────────────────────
  jonaBuch:              `${M}/gaQRgcKCfIbohxNg.png`,
  kirschblueten:         `${M}/ibdtxcrBgVkoxynt.webp`,
  seelenspiegel:         `${M}/KVzWEvOYezEUtJRW.png`,
  weisseBlueten:         `${M}/iqPHJzDaTSJbtICJ.webp`,
  nachhaltigkeitGroup:   `${M}/wrFUnOQNAQlsoykq.webp`,
  nachhaltigkeit3Bilder: `${M}/RIoVAXpulnTxpVwz.png`,

  // ── Partner logos (full size) ─────────────────────────────────────────────
  friedwaldLogo:           `${M}/BplwqXVzDedSHvpz.png`,
  ruheforstLogo:           `${M}/yOZhXDhoxHIlDQeS.png`,
  naturfriedenLogo:        `${M}/NekihJemVPfgOKIW.png`,
  baumfriedenLogo:         `${M}/wpevmOfMgQtSkULm.png`,
  wfgLogo:                 `${M}/qOuSjLXOTBFxrJYT.png`,
  bvagLogo:                `${M}/IvBNvYMCxZeKqoMz.png`,
  bestattungsTreuhandLogo: `${M}/ovunYakinzqxqzyO.png`,
  hospizdienstLogo:        `${M}/VVgyKXrZxeYsUDso.png`,
  clickatreeLogo:          `${M}/fYwaBjSZBqeHGesf.png`,

  // ── Logo heart (nav/footer) ───────────────────────────────────────────────
  logoHeartSmall: `${M}/VxLMakvvOfgYCbYE.png`,
  thumbnailLogo:  `${M}/qNZYiBhTpLKVglLD.png`,

  // ── Partner logos (optimized small, 400px wide) ───────────────────────────
  friedwaldLogoSmall:           `${M}/dQZWXoIbiZjWlZau.png`,
  ruheforstLogoSmall:           `${M}/BuTZlktBUscWcPpG.png`,
  naturfriedenLogoSmall:        `${M}/GzSTuirlSRtlnvKe.png`,
  baumfriedenLogoSmall:         `${M}/HyCFRwkCISzkmxLw.png`,
  wfgLogoSmall:                 `${M}/TqHAIxsyeuQYGMuX.png`,
  bvagLogoSmall:                `${M}/kgmtbyFCbdVVlQan.png`,
  bestattungsTreuhandLogoSmall: `${M}/uuMpWjxiFepknWwt.png`,
  hospizdienstLogoSmall:        `${M}/sExdGHLNnlrqmIew.png`,
  clickatreeLogoSmall:          `${M}/thbLMNSzyBkQcYjE.png`,
} as const;
