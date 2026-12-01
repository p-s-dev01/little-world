# Aktueller Spielstand des Projekts

Stand: 01.12.2026

## Projekt

Little Adventure ist ein Gothic-Pixel-Art-Point-and-Click-Spiel mit HTML, CSS und modularisiertem JavaScript. Die Szene Raum 1 und ihre Möbel werden in `index.html`, `css/style.css` und `js/functions/game.js` verwaltet.

## Erreicht

- Die Schreibtischschublade lässt sich in Raum 1 öffnen und zeigt ihre eigene Ansicht.
- Notizbuch und Stift haben anklickbare Bereiche. Beim Anklicken wird jeweils die zugehörige Darstellung geöffnet. Die Notizbuchgrafik enthält die Formel `(3! − √(3²)) / 3 = 1`: drei Ziffern `3`, ein einstelliges Ergebnis `1`, das nicht im Code `8946` vorkommt. Die Formel ist in der PNG-Grafik enthalten; JavaScript blendet die Grafik ein und beim nächsten Klick wieder aus.
- Der Stift kann eingesammelt und im Lager angezeigt werden.
- Es gibt zwei Schubladenbilder: mit Stift und `assets/FesteGegenstaende/Schreibtisch_Schublade_ohne_Stift.png` ohne Stift.
- Beim Laden prüft der Code nun Lakritzfigur, Nachttischschlüssel und Stift getrennt. Für einen eingesammelten Stift werden Stiftbild und Hotspot ausgeblendet und das Schubladenbild ohne Stift gesetzt.
- Die Spielerin hat bestätigt, dass nach dem Einsammeln und einem Neustart die Ansicht ohne Stift übernommen wird.
- Die Schreibtischschublade ist abgeschlossen: Notizbuch, einsammelbarer Stift und Zeitung sind in der Ansicht vorhanden und anklickbar. Die Zeitung öffnet die vollständige VT323-Artikelgrafik und schließt sich beim nächsten Klick. Die Spielerin hat die Schublade als fertig bestätigt.
- Der HTML-Doctype und Viewport-Eintrag sind korrigiert. Die Textbox-Schriftgröße ist nun gültig und responsiv (`clamp(16px, 3vw, 28px)`).
- `ASSET_STYLE_GUIDE.md` enthält jetzt allgemeine Vorgaben für alle Spielgrafiken, einschließlich sichtbar feiner Pixel, klarer Formen und VT323 für jeden lesbaren Spieltext.
- Die geöffnete Zeitung mit Masthead, Datum, Überschrift, Unterzeile und vollständigem Artikel liegt unter `assets/FesteGegenstaende/Zeitungsartikel_Schreibtisch_VT323.png`. Der komplette lesbare Text wurde mit der echten Projektdatei `VT323-Regular.ttf` gerendert. Die leere Papier-Vorlage `Zeitungsartikel_Schreibtisch.png` und die frühere Schriftimitation `Zeitungsartikel_Schreibtisch_Offen.png` sind Entwürfe.

## Tatsächlicher Codebestand: Raum 1

Dieser Abschnitt beruht auf der vollständigen Durchsicht von `index.html`, `css/style.css` und `js/functions/game.js`. Er beschreibt den Code, nicht automatisch den aktuell im Browser gespeicherten Inventarzustand.

### Raum und Navigation

- Der Startbildschirm zeigt den Titel und den Untertitel „Diese Welt wartet auf einen nerdigen Maulwurf“. Der Startknopf löst einen zweiteiligen Vorhangübergang aus. Nach zwei Sekunden wird `Raum1` eingeblendet und der Übergang verborgen.
- Raum 1 ist als zentrierte 16:9-Fläche mit Schlafzimmerboden angelegt.
- In der HTML-Struktur stehen Bett, Nachttisch samt Schublade, Kleiderschrank, Schreibtisch samt Schublade, Pinnwand, Stuhl, Teppich, Pflanze, Lager und Textbox.
- Eine Tür ist im aktuellen HTML noch nicht vorhanden. Für Kleiderschrank, Schreibtisch, Pinnwand und Teppich existieren Fenster, aber diese sind bislang leer. Die Pflanze und der Stuhl haben noch keine Klickfunktion. Das Bett, der Kleiderschrank, der Schreibtisch, die Pinnwand und der Teppich zeigen beim Anklicken bereits Text.
- Die Textbox wird von `ZeigeText` mit Text gefüllt und sichtbar gemacht. Ein Klick auf die Textbox blendet sie wieder aus.

### Nachttisch: vorhandene Interaktionen

1. Anklicken des Nachttischs zeigt einen Beschreibungstext.
2. Anklicken der Schubladenfläche öffnet `NTInhalt` und zeigt einen Beschreibungstext. Darin liegen anklickbare Quittung, Schlüsselanhänger, Brief und staubige Box mit Lakritzfigur.
3. Die Quittung, der Anhänger und der Brief öffnen jeweils eine eigene Text- oder Bildansicht. Die jeweilige Ansicht schließt sich beim Anklicken. Der Brieftext vom 07.04.2026 ist bereits in HTML hinterlegt.
4. Das Anklicken der Box zeigt die Lakritzfigur. Die Figur kann eingesammelt und dem Lager hinzugefügt werden.
5. Jeder Klick auf einen freien Bereich des Schubladenfensters erhöht einen Zähler. Ab zehn Klicks wechselt der Schubladenhintergrund zu `NTSchublade2.svg` und eine Schlaufe wird eingeblendet. Das Zählen wird beim Neuladen nicht gespeichert.
6. Anklicken der Schlaufe öffnet die Ansicht des doppelten Bodens mit vier Ziffernfeldern. Jeder Klick auf ein Feld zählt von 0 bis 9 und beginnt dann wieder bei 0.
7. Die aktuell fest programmierte Kombination **8946** öffnet `NTGeheimfachOffen`. Dort kann der Schlüssel angeklickt und ins Lager aufgenommen werden. Die offene Geheimfachansicht schließt sich bei einem Klick auf sie.

### Rätselstatus: umgesetzt und noch nicht umgesetzt

- Der Zahlencode 8946, die vier klickbaren Ziffernfelder, das Hochzählen der Ziffern und das Öffnen des Geheimfachs sind im JavaScript vorhanden.
- Die vier geplanten Dokumente werden derzeit nicht als Voraussetzung geprüft. Der Code lässt sich direkt durch Klicken der Ziffern eingeben; es gibt keine gespeicherten Fundfortschritte für die Dokumente.
- Der Brief über Glasgebäck ist bereits als anklickbarer Gegenstand im Nachttischinhalt vorhanden. Die übrigen drei echten Dokumente – IT-Zeitungsartikel, Pinnwand-Flyer und Einkaufsliste unter dem Teppich – sind im aktuellen HTML noch nicht angelegt.
- Trainingsplan und Wirtschaftsinformatik-Mitschrift sind ebenfalls nur geplant, nicht im aktuellen HTML vorhanden.
- Der vorhandene Zahlencode öffnet aktuell das Fach mit dem Schlüssel. Ein versiegelter Brief im Geheimfach, persistentes Offenbleiben und erneutes Lesen sind im Code noch nicht umgesetzt.
- Die geplanten stufenweisen Hinweise zum Geheimfach und die drei Schläge an der Tür sind noch nicht im Code vorhanden.

### Schreibtischschublade und Inventar

- Ein Klick auf die Schubladenfläche öffnet die eigene Schubladenansicht.
- Der Notizbuch-Hotspot blendet die Notizbuch-PNG ein; deren nächster Klick blendet sie aus. Es gibt noch keine gesonderte HTML-Ansicht oder Interaktion für weitere Notizbuchseiten.
- Der Stift-Hotspot zeigt Text und blendet die Stift-PNG ein. Ein Klick auf das eingeblendete Stiftbild speichert `StiftSchToffen` im Lager, blendet Stiftbild und Hotspot aus und wechselt sofort zum Schubladenbild ohne Stift.
- Die Zeitung ist in `Schreibtisch_Schublade.png` abgebildet und besitzt einen anklickbaren Bereich. Dieser öffnet `assets/FesteGegenstaende/Zeitungsartikel_Schreibtisch_VT323.png`; ein Klick auf die geöffnete Grafik schließt sie wieder.
- Die fertige Zeitung enthält den vollständigen Artikel, gesetzt mit der echten `VT323-Regular.ttf`, und ist in HTML eingebunden. Die leere Zwischenversion `Zeitungsartikel_Schreibtisch.png` und die frühere Schriftimitation `Zeitungsartikel_Schreibtisch_Offen.png` nicht als fertige Artikelansicht verwenden.
- Das Lager wird über eine Schaltfläche geöffnet und geschlossen. Gegenstände werden per Kennung in `localStorage` unter `Items` gespeichert und beim Laden als Bilder im Lagerfenster neu aufgebaut.
- Die Wiederherstellung prüft die drei Gegenstände inzwischen mit getrennten Bedingungen. Die Bedingung für den Stift blendet Stiftbild und Hotspot aus und setzt das passende Schubladenbild.

### Beim vollständigen Codeabgleich gefundene Abweichungen

- Die Pinnwand verweist auf die vorhandene Datei `assets/FesteGegenstaende/Pinnwand.svg`.
- Für die Textbox wird nun eine gültige responsive Schriftgröße verwendet. Der vertikale Innenabstand ist weiterhin `3%`; falls die Textbox als Ganzes zu hoch wirkt, kann dieser später separat geprüft werden.
- Das Startbildschirm-Element wird beim Start nicht ausdrücklich ausgeblendet; der Raum liegt danach darüber.
- Es gibt Deklarationen für Sammelstatus-Variablen wie `LakritzGesammelt`, `NTSchluesselGesammelt` und `StiftSchToffenGesammelt`, die in den untersuchten Abläufen nicht verwendet werden.

## Speicherung im Spiel

Gesammelte Gegenstände werden im Browser in `localStorage` unter dem Schlüssel `Items` gespeichert. Das ist kein separates Spielstands-Dokument im Projektordner; der gespeicherte Wert gehört zum jeweiligen Browser und Gerät.

## Geplante Spielidee und Atmosphäre

- Das Spiel ist ein persönliches, langfristig erweiterbares Point-and-Click-Browserspiel als Geschenk für Kevin. Das ursprüngliche Zieldatum war der 13.12.2026; eine mögliche Weihnachtserweiterung war für den 24.12.2026 angedacht.
- Schauplatz ist zunächst ein geheimnisvolles Haus. Die Stimmung soll romantisch-unheimlich und gruselig sein, mit psychologischem Horror statt Jumpscares.
- Das Haus wirkt, als kenne und beobachte Kevin. Ob es tatsächlich lebendig ist, bleibt unklar. Kevin soll später erfahren, wer hinter den Nachrichten steckt; der Zeitpunkt ist offen.
- Später soll er schemenhaften Gestalten begegnen. Aussehen, Auftreten und Rollen sind noch offen.
- Es gibt keine sichtbare Spielfigur. Räume werden angeklickt und über Türen gewechselt; Räume bleiben besuchbar und Untersuchungstexte dürfen sich mit dem Fortschritt ändern.
- Gestaltung: dunkle, zugleich gemütliche Pixel-Art, 16:9-Spielfläche und möglichst gute Nutzbarkeit auf MacBook, iPad und Handy.
- Rätselgegenstände werden automatisch erfasst. Ein jederzeit erreichbares Sammelbuch für besondere Funde/Easter Eggs ist geplant. Dialoge erscheinen in einer unteren Textbox; besondere Funde und Nachrichten erhalten eigene Ansichten.
- Automatisches Speichern ist als Spielmechanik vorgesehen. Der aktuelle Code speichert eingesammelte Gegenstände bereits browserlokal; ein vollständiges Speichern des gesamten Spielfortschritts ist noch gesondert zu planen.

## Geplanter Schlafzimmer-Grundriss

- Bett unten rechts, Kopfende an der unteren Wand.
- Nachttisch rechts vom Bett an der unteren Wand.
- Kleiderschrank oben links an der oberen Wand.
- Schreibtisch unten links längs an der linken Wand, schmales Ende an der unteren Wand, mit Schublade; ein Stuhl steht am Schreibtisch.
- Teppich in der Raummitte, Pinnwand an der unteren Wand neben dem Schreibtisch, Tür oben rechts.
- Ursprünglich vorgesehene Interaktionsziele: Bett, Nachttisch, Schrank, Schreibtisch, Schublade, Stuhl, Teppich, Pinnwand und Tür. Weitere Details und Dokumente können dazukommen.

## Geplantes erstes Rätsel: Zahlencode 8946

Kevin soll vier Dokumente in beliebiger Reihenfolge finden. Jedes führt über ein persönliches Lösungswort zu einer Ziffer: Die Buchstaben des Wortes zählen und anschließend die Ziffern nach den auf den Dokumenten stehenden Daten sortieren. Es soll anspruchsvoll, aber fair sein. Das Spiel soll keine Lösung einzelner Wörter ausdrücklich verraten oder automatisch bestätigen.

| Fundort | Fundstück | Datum | Internes Lösungswort | Ziffer |
|---|---|---|---|---:|
| Schreibtischschublade | Zeitungsartikel über Sternnasen in der IT | 04.01.2026 | Maulwurf | 8 |
| Pinnwand | Ausstellungsflyer „Die sieben Gesichter“ | 19.02.2026 | Todsünde | 9 |
| Nachttischschublade | Liebevolle Nachricht über Glasgebäck | 07.04.2026 | Brot | 4 |
| Unter dem Teppich | Einkaufsliste mit Nudelsoße und „passiert“ | 23.06.2026 | Tomate | 6 |

Die Eindeutigkeit der Hinweise und die faire Herleitung der Buchstabenzählung und Datumsreihenfolge müssen später getestet werden. Beim Flyer ist besonders zu prüfen, ob der Bezug zum Singular „Todsünde“ eindeutig genug ist.

### Geplanter Ablauf des Geheimfachs

Der Nachttisch wirkt von Anfang an leicht verdächtig, aber das Fach wird nicht ausdrücklich erwähnt. Nach der ersten Untersuchung der Schublade kann eine erneute Untersuchung diesen Text zeigen: „Das Holz ist an einer Stelle etwas dunkler. Vermutlich nur eine Eigenheit der Maserung.“ Sobald alle vier Dokumente gefunden wurden, soll der genauere Hinweis erscheinen: „Bei genauerem Hinsehen fällt dir auf, dass die Maserung an der Seitenwand plötzlich abbricht.“ Danach kann das verborgene Zahlenschloss entdeckt werden.

Nach Eingabe von **8946** findet Kevin einen versiegelten Brief und einen ungewöhnlichen alten Schlüssel. Der Schlüssel wird automatisch für später aufbewahrt. Das Geheimfach bleibt offen und der Brief lässt sich erneut lesen.

**Briefentwurf, noch nicht endgültig:**

> Du bist aufgewacht, aber das bedeutet nicht, dass du angekommen bist.
>
> Manche Türen führen an Orte, die du nie gesehen hast. Andere führen zu Dingen, die du längst kennst.
>
> Und falls du dich fragst, wer dich hierhergebracht hat:
>
> Ich kenne dich besser, als du glaubst.
>
> *Wir sehen uns, wenn du dich erinnerst.*

**Vorgeschlagener Gruselmoment:** Nach dem Öffnen des Fachs sind drei langsame Schläge von der anderen Seite der Tür zu hören; dort ist niemand zu sehen.

## Geplante Fundstück-Texte

Diese Texte und Rätsellösungen stammen aus der Planungsdatei. Sie sind Entwürfe für spätere Spielinhalte und gelten nicht automatisch als bereits eingebaut. Der Wortlaut der persönlichen Nachricht und die subtile Anspielung auf „passiert“ wurden ausdrücklich festgelegt.

### Zeitungsausschnitt – Schreibtischschublade

**DIE KLEINE WELT · Wissenschaft & Technik · 04.01.2026**  
**Kleine Sternnasen erobern die IT-Branche**  
*Ungewöhnliche Nachwuchskräfte sorgen in der Technologiewelt für Aufsehen.*

In mehreren Unternehmen werden derzeit ungewöhnliche neue Mitarbeiter beobachtet. Sie gelten als ausgesprochen ausdauernd, arbeiten bevorzugt im Verborgenen und finden sich selbst unter schwierigen Bedingungen erstaunlich gut zurecht.

Besonders auffällig ist ihre eigenwillige Arbeitsweise: Während andere den Überblick behalten, verlassen sich die kleinen Spezialisten lieber auf ihren ausgeprägten Tastsinn. Bildschirme scheinen für sie eher zweitrangig zu sein.

Fachleute sprechen bereits von einer stillen Revolution unter der Erde. Ob die neuen Mitarbeiter langfristig auch oberhalb der Erdoberfläche erfolgreich sein werden, bleibt abzuwarten.

**Interne Lösung, nicht im Spiel anzeigen:** Maulwurf → 8.

### Ausstellungsflyer – Pinnwand

**GALERIE NOCTURNE · 19.02.2026**  
**DIE SIEBEN GESICHTER**  
*Eine Ausstellung über die dunklen Seiten des Menschen*  
**Wenn aus Wünschen Abgründe werden**

Was geschieht, wenn Sehnsucht zu Besessenheit wird? Wenn Stolz jedes Maß verliert und das Verlangen nach mehr niemals endet?

Sieben künstlerische Arbeiten widmen sich den Schattenseiten menschlicher Wünsche. Im Mittelpunkt steht das Werk „Gier“ – ein Porträt des unstillbaren Verlangens.

Eine Ausstellung über Versuchung, Maßlosigkeit und die Frage, wie viel ein Mensch besitzen muss, bevor es genug ist.

**Interne Lösung:** Todsünde → 9. Die Eindeutigkeit dieses Hinweises muss noch geprüft werden.

### Persönliche Nachricht – Nachttischschublade

**07.04.2026**

Guten Morgen, mein Hase,

ich habe dir heute etwas Glasgebäck besorgt. Vielleicht erinnert dich der erste Bissen ja ein kleines bisschen an deine Heimat.

Ich hoffe nur, dass du diesmal ohne Verletzungen davonkommst. Pass auf dich auf. ♡

Ich liebe dich

**Interne Lösung:** Brot → 4. Der Wortlaut ist ausdrücklich festgelegt und soll nicht ohne Rückfrage verändert werden.

### Einkaufsliste – unter dem Teppich

**Einkaufsliste · 23.06.2026**

- [ ] Nudeln
- [ ] Parmesan
- [ ] Basilikum
- [ ] Knoblauch
- [ ] Soße für die Nudeln
- [ ] Milch
- [ ] Eier

*Hoffentlich passiert diesmal nichts beim Kochen.*

**Interne Lösung:** Tomate → 6. Die subtile Anspielung auf „passiert“ / „passierte Tomaten“ wurde bestätigt.

## Geplante falsche Fährten

Falsche Fährten sollen ebenfalls als glaubwürdige Dokumente gestaltet werden, aber ohne Datum. Sie enthalten Zahlen oder Symbole, gehören jedoch nicht zum Zahlencode. Weitere zufällige Dokumente können später ergänzt werden; sie müssen noch nicht alle jetzt feststehen.

### Pull-Day-Trainingsplan – Kleiderschrank

**PULL DAY – Rücken · Bizeps · hintere Schulter**

| Übung | Sätze × Wiederholungen |
|---|---|
| Latzug | 3 × 8–12 |
| T-Bar Row | 3 × 8–10 |
| Reverse Pec Deck | 3 × 12–15 |
| Bizepscurls | 3 × 10–12 |
| Hammercurls | 2 × 10–12 |

*Notiz am Rand: „Wenn die T-Bar Row wieder besetzt ist, dreh ich um.“*

### Wirtschaftsinformatik-Mitschrift – Fundort noch offen

**Wirtschaftsinformatik – Vorlesungsnotizen**  
**Thema:** Binärsystem und Datenverarbeitung

```text
1010 = 10
1101 = 13
1001 = 9

Eingabe → Verarbeitung → Ausgabe

Merke:
Nicht jede Zahl bedeutet das,
was sie auf den ersten Blick zeigt.
```

Am Rand ist ein kleines Fragezeichen gekritzelt. Die Mitschrift ist eine falsche Fährte mit Zahlen und Symbolen, ohne Datum.

## Geplante nächste Schritte

1. **Die übrigen Rätseldokumente einzeln ergänzen.** Pinnwand-Flyer und Einkaufsliste sollen jeweils eine eigene Ansicht und einen gespeicherten Fundstatus erhalten. Der bestehende Nachttischbrief ist bereits anklickbar.
2. **Hinweise am Nachttisch mit dem Dokumentenfortschritt verbinden.** Nach dem ersten Untersuchen soll der subtile Hinweis erscheinen; nach dem Finden aller vier Dokumente folgt der genauere Hinweis. Die Codefunktion selbst prüft weiterhin nur die Ziffern 8946.
3. **Falsche Fährten und Gruselmoment ergänzen.** Trainingsplan und Wirtschaftsinformatik-Mitschrift sollen glaubwürdig sein, aber nicht zum Zahlencode gehören. Danach den vorgesehenen Moment mit den drei Schlägen umsetzen.
4. **Geheimfach-Ablauf vervollständigen.** Brief und alter Schlüssel, persistentes Offenbleiben, erneutes Lesen sowie automatische Aufbewahrung des Schlüssels ergänzen. Das Zählen der Nachttischschubladen-Klicks und der Fortschritt der Codeeingabe werden bisher nicht gespeichert.
5. **Weitere Interaktionen in Raum 1 ergänzen.** Leere Gegenstandsfenster füllen, Pflanze und Stuhl interaktiv machen und Tür samt Raumwechsel planen. Vor jedem neuen Gegenstand gemeinsam festlegen, was beim Anklicken passieren soll.
6. **Später Sammelbuch, vollständigeres Speichern des Spielfortschritts und weitere Räume/Handlung planen.** Zeitpunkt der Enthüllung, Gestalten, zweiter Raum und Veröffentlichung sind noch offen.

## Weitere offene Ideen und Entscheidungen

- Den Fundort der Wirtschaftsinformatik-Mitschrift festlegen.
- Einen subtilen, aber fairen Hinweis auf Buchstabenzahl und Sortierung nach Datum entwickeln und mit einer unvorbereiteten Testperson auf Eindeutigkeit prüfen.
- Den späteren Inhalt und Einsatz des ungewöhnlichen alten Schlüssels festlegen.
- Entscheiden, wann Kevin erfährt, wer hinter den Nachrichten steckt, und Aussehen/Rollen der schemenhaften Gestalten ausarbeiten.
- Zweiten Raum, weitere Handlung, spätere gemeinsame Erinnerungen/Easter Eggs und mögliche Veröffentlichung planen.
- Weitere zufällige Dokumente und Details nach Bedarf ergänzen; sie müssen nicht vorab vollständig festgelegt werden.

## Beim Weiterarbeiten beachten

Die Inventar-Wiederherstellung prüft jeden Gegenstand separat. Die Schreibtischschublade samt öffnender Zeitungsgrafik ist abgeschlossen. Nächster geplanter Arbeitsschritt ist der Pinnwand-Flyer.

Die Nutzerin programmiert selbst und möchte in kleinen Schritten angeleitet werden, statt ungefragt vollständigen Code zu erhalten. Grafiken kann Codex erstellen.
