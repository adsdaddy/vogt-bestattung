# Audit: Selbst hinzugefügte Texte (NICHT aus HTML-Templates)

## GEFUNDENE SELBST ERFUNDENE TEXTE

### 1. UeberUns.tsx - Sektion "Leonie als Rednerin" (GELÖSCHT)
**Status:** ✅ BEREITS ENTFERNT

**Selbst erfundene Texte:**
```
"Leonie Vogt ist auch ausgebildete Trauerrednerin. Sie schreibt jede Rede selbst, auf Basis eines ausführlichen Gesprächs mit den Angehörigen. Kein Baukasten, keine Standardfloskeln."

"Sie darf niesen, husten oder weinen. Sie darf lachen, wenn es passt. Sie setzt Special Effects ein, wenn es gewünscht wird. Und sie begleitet auch Kinder, mit dem Programm TRAUERMUTIG, das Kinder in ihrer Trauer stärkt und ihnen zeigt: Trauer ist okay."

"Wenn Sie ihr einen geliebten Menschen anvertrauen, nimmt sie das ernst. Das war schon immer so."
```

**Grund:** Diese Texte standen NICHT in TEXT_MAPPING.md und waren nicht in den HTML-Templates.

---

### 2. UeberUns.tsx - Team Bio Texte
**Status:** ⚠️ ZU ÜBERPRÜFEN

**Texte in der Team-Sektion (Zeilen 17, 23, 29, 35, 42):**

| Name | Bio | In HTML-Template? |
|------|-----|-------------------|
| Leonie Vogt | "Leonie Vogt ist Bestatterin aus Dettingen unter Teck. Sie hat die Ausbildung zur Bestatterin gemacht, weil sie glaubt, dass ein Abschied so sein sollte, wie der Mensch war, der gegangen ist. Als zertifizierte Trauerbegleiterin begleitet sie auch Kinder in ihrer Trauer." | ❓ UNBEKANNT |
| Vera Hecker | "Vera Hecker ist Teil des Teams von Vogt Bestattungen. Sie ist für Familien da, wenn sie jemanden brauchen, der zuhört und hilft." | ❓ UNBEKANNT |
| Andrea Tick-Waider | "Andrea Tick-Waider sorgt im Hintergrund dafür, dass alle kaufmännischen und buchhalterischen Abläufe reibungslos funktionieren, damit sich das Team voll auf die Begleitung der Familien konzentrieren kann." | ❓ UNBEKANNT |
| Valentin Steinmann | "Valentin Steinmann unterstützt das Team bei der Bestattungsbegleitung und ist für die Angehörigen da." | ❓ UNBEKANNT |
| Fluxy & Poppy | "Fluxy und Poppy sind unsere Hunde. Sie sind einfach da, und manchmal ist das genau das Richtige." | ❓ UNBEKANNT |

---

### 3. UeberUns.tsx - Partner Bio Texte
**Status:** ⚠️ ZU ÜBERPRÜFEN

**Texte in der Partner-Sektion (Zeilen 48-63):**

| Name | Beschreibung | In HTML-Template? |
|------|-------------|-------------------|
| Markus Kaufmann | "Markus, seine Stimme und sanfte Art schaffen es immer wieder, unseren Kunden einen Abschied mit den richtigen Worten zu begleiten. Sein Herz schlägt für die Region." | ❓ UNBEKANNT |
| Regine Kübler-Probst | "Regine Kübler-Probst ist Mutter von drei erwachsenen Kindern und Trauerrednerin mit langjähriger Erfahrung. Sie nimmt sich Zeit, jeden Menschen wirklich kennenzulernen, damit seine Geschichte in der Rede lebendig wird." | ❓ UNBEKANNT |
| Herzklänge | "Christian Melzer und seine Gesangspartnerin verleihen der Lebensabschiedsfeier mit gefühlvollen Liedern und abgestimmter Gitarrenbegleitung einen ganz besonderen Glanz." | ❓ UNBEKANNT |
| Rüdiger Husemeyer | "Begleitet Trauerfeiern mit einfühlsamem Gesang, von traditionellen Kirchenliedern über klassische Arien bis hin zu modernen, persönlich ausgewählten Stücken." | ❓ UNBEKANNT |
| Mein Herzjuwel | "Anja von Mein Herzjuwel fertigt persönliche Erinnerungsstücke und begleitet Trauernde bei der Auswahl eines bleibenden Andenkens." | ❓ UNBEKANNT |
| TDO Services | "TDO bietet Haushaltsauflösungen, Tatortreinigung und direkte Sanierung, ein verlässlicher Partner für alle Aufgaben rund um den Nachlass. tdo-services.de" | ❓ UNBEKANNT |

---

### 4. LeistungenBestattung.tsx
**Status:** ✅ ALLE TEXTE AUS HTML-TEMPLATE

Alle Texte in dieser Datei sind in TEXT_MAPPING.md dokumentiert und stammen aus den HTML-Templates.

---

### 5. LeistungenVorsorge.tsx
**Status:** ✅ ALLE TEXTE AUS HTML-TEMPLATE

Alle Texte in dieser Datei sind in TEXT_MAPPING.md dokumentiert und stammen aus den HTML-Templates.

---

### 6. LeistungenTrauerrede.tsx
**Status:** ✅ ALLE TEXTE AUS HTML-TEMPLATE

Alle Texte in dieser Datei sind in TEXT_MAPPING.md dokumentiert und stammen aus den HTML-Templates.

---

## ZUSAMMENFASSUNG

| Datei | Status | Aktion erforderlich |
|-------|--------|-------------------|
| UeberUns.tsx - "Leonie als Rednerin" | ✅ GELÖSCHT | Nein |
| UeberUns.tsx - Team Bios | ⚠️ UNBEKANNT | Ja - Bestätigung erforderlich |
| UeberUns.tsx - Partner Bios | ⚠️ UNBEKANNT | Ja - Bestätigung erforderlich |
| LeistungenBestattung.tsx | ✅ OK | Nein |
| LeistungenVorsorge.tsx | ✅ OK | Nein |
| LeistungenTrauerrede.tsx | ✅ OK | Nein |

---

## NÄCHSTE SCHRITTE

1. **Bestätigung erforderlich:** Bitte überprüfe die Team- und Partner-Bios in UeberUns.tsx und bestätige, welche davon aus den HTML-Templates stammen und welche selbst erfunden sind.

2. **Überprüfung anderer Seiten:** Ich sollte auch folgende Seiten überprüfen:
   - LeistungenUeberfuehrung.tsx
   - LeistungenTrauerfeier.tsx
   - LeistungenTrauerbegleitung.tsx
   - Trauerbegleitung.tsx
   - Bestattungsarten.tsx
   - Bestattungsart.tsx
   - Informationen.tsx
   - Kontakt.tsx
   - Home.tsx

