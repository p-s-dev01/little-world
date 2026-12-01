# Asset Style Guide – Little Adventure

Diese Vorgaben gelten für **alle neuen und überarbeiteten Spielgrafiken**: Räume, Möbel, Gegenstände, Dokumente, Hinweise und geöffnete Ansichten. Vor jeder Grafik sind dieses Dokument und die relevanten vorhandenen Referenzen zu lesen. Bestehende Assets werden nicht ohne ausdrückliche Zustimmung überschrieben.

## 1. Visuelle Grundsprache

- Gothic-Pixel-Art in einem geheimnisvollen, leicht viktorianischen Haus. Die Welt darf unheimlich wirken, bleibt aber warm und bewohnt statt kalt oder technisch.
- Detaillierte Pixelcluster mit gut erkennbaren Formen. Die Pixel müssen auch bei normaler Spielgröße sichtbar bleiben; Gegenstände und wichtige Details müssen trotzdem klar lesbar und sofort identifizierbar sein.
- Feine, sauber gestufte Konturen: keine grob gezackten oder ausgefransten Kanten. Kleine Kantenabstufungen dürfen weich und ruhig wirken, die Pixelstruktur muss dabei sichtbar bleiben. Keine flächige Unschärfe, Fototexturen, glatten 3D-Render oder zufälliges Bildrauschen.
- Licht und Schatten geben Möbeln und Gegenständen Volumen. Glanzlichter sparsam für poliertes Holz, Messing und Lack einsetzen; Schatten dunkel, aber nicht so tief, dass wichtige Formen verschwinden.
- Die Stimmung ist romantisch-unheimlich und gemütlich-düster. Keine zusätzlichen Figuren, Symbole, Texte oder Handlungshinweise erfinden, die nicht beauftragt sind.

## 2. Farb- und Materialwelt

An den vorhandenen Schubladen und Gegenständen orientieren:

- **Holz:** dunkles bis warmes Walnuss- und Mahagonibraun, sichtbare Maserung, abgestufte rotbraune Schatten.
- **Metall:** gealtertes Gold oder Messing mit hellen, kleinen Glanzpunkten und dunkler Kontur.
- **Stoff und Innenfutter:** tiefe Burgunder-, Weinrot- und Auberginetöne, besonders bei Schubladenfutter und Buchdeckeln.
- **Papier:** warmes Creme, Pergament oder vergilbtes Elfenbein mit brauner Schrift und leicht gealterten Kanten.
- **Lack und dunkle Gegenstände:** Schwarz, Anthrazit und dunkles Braun mit schmalen, klaren Reflexen.
- **Pflanzen und Raumdetails:** gedeckte, dunkle Grün- und Olivtöne; keine grellen modernen Farben.

## 3. Pixelgröße, Detail und Konturen

- Pixelgröße und Detailgrad an `Schreibtisch_Schublade.png`, `Notizbuch_Schreibtisch.png` und `Stift_Schreibtisch.png` ausrichten: Pixel klar sichtbar, detailreich und bei Spielgröße lesbar.
- Formen mit kleinen, abgestuften Pixelclustern aufbauen. Kleine Materialdetails dürfen fein sein; Hauptkonturen und Silhouette müssen auch in verkleinerter Ansicht klar bleiben.
- Konturen bevorzugt dunkelbraun oder fast schwarz, passend zum Material. Nicht jedes Objekt mit derselben dicken schwarzen Linie umranden.
- Kanten bei der Skalierung klar und ruhig halten. Eine leichte Glättung einzelner Konturübergänge ist in Ordnung, solange die Pixel sichtbar bleiben und die Form nicht weichgezeichnet wirkt. Beim Vergrößern keine starke Weichzeichnung oder verschwommenen Kanten verwenden.
- Kleine Schrift nicht als unlesbare Pixelattrappe in die Illustration malen. Lesetexte separat und in ausreichender Größe darstellen.

## 4. Perspektive und Aufbau

- Die vorhandenen Raum- und Schubladenbilder geben Perspektive und Blickwinkel vor. Neue Inhalte müssen zu genau diesem Blickwinkel passen; besonders die Draufsicht und Schrägen der geöffneten Schreibtischschublade beachten.
- Gegenstände innerhalb einer vorhandenen Szene in Größe, Licht, Schatten und Bodenkontakt an die Szene anpassen.
- Für freistehende Gegenstände eine klare, vollständige Silhouette und genügend transparenten Rand lassen, damit sie als einzelne Spielgrafik positioniert werden können.
- Bei geöffneten Dokumenten die Seite groß, gerade und ruhig komponieren. Genügend freie Fläche für gut lesbaren Text einplanen; Verzierungen dürfen den Text nicht bedrängen.
- Für Vollbild- oder Raumansichten das vorhandene Seitenverhältnis beziehungsweise den vorgesehenen Einbauort beachten. Keine UI-Rahmen, Buttons oder Texte hinzufügen, wenn sie nicht ausdrücklich beauftragt sind.

## 5. Transparenz und Dateiformat

- Einzelne einsammelbare Gegenstände werden mit transparentem Hintergrund geliefert, sofern sie nicht ausdrücklich Bestandteil einer vollständigen Szene sind.
- Transparenz muss echter Alpha-Kanal sein. Kein schwarzer, weißer oder schachbrettartiger Ersatzhintergrund.
- Vorhandene Dateiformate und Einbauweise beachten: PNG für die vorhandenen Rastergrafiken, SVG nur, wenn die Aufgabe und bestehende Asset-Gruppe dazu passen.
- Bestehende Dateien nicht ersetzen. Neue Varianten erhalten einen neuen, eindeutigen Dateinamen.
- Dateinamen beschreiben den Gegenstand knapp und passen zur vorhandenen deutschen Benennung im Asset-Ordner.

## 6. Verbindliche Schriftregel

- **Jeder lesbare Text im Spiel verwendet VT323.** Die Schriftdatei des Projekts ist `VT323-Regular.ttf`.
- Das gilt für Dokumente, Zeitungsartikel, Buchseiten, Hinweise, Beschriftungen, handgeschriebene Notizen, Schilder und sonstige lesbare Schrift in Spielansichten.
- Für zuverlässig lesbaren Text den Wortlaut als echten HTML-Text mit der eingebundenen VT323-Schrift anzeigen. Pixelgrafiken dürfen Papier, Spalten, Linien, Illustrationen und leere Schreibflächen liefern.
- Wenn Text ausnahmsweise direkt in eine Rastergrafik eingebettet wird, muss er exakt dem freigegebenen Wortlaut entsprechen, groß genug sein und visuell auf Tippfehler geprüft werden. Keine erfundenen Buchstabenfolgen oder Pseudotexte.
- Bei Dokumenten mit viel Inhalt hat Lesbarkeit Vorrang vor dekorativer Gestaltung: ausreichender Kontrast, klare Zeilenabstände, passende Schriftgröße und genug Platz zum Lesen.

## 7. Referenzassets und ihre Merkmale

- `assets/FesteGegenstaende/Schreibtisch_Schublade.png`: geöffnete, dunkle Holzschublade mit burgunderrotem Innenfutter, warmen Messingdetails und den Gegenständen Zeitung, schwarzer/goldener Stift und rotes Notizbuch.
- `assets/FesteGegenstaende/Schreibtisch_Schublade_ohne_Stift.png`: passende Variante derselben Schublade ohne Stift; Aufbau, Perspektive und Beleuchtung sollen zur Version mit Stift passen.
- `assets/FesteGegenstaende/Notizbuch_Schreibtisch.png`: geöffnete, cremefarbene Buchseite mit dunkelrotem Ledereinband und goldenen Verzierungen; die Formel ist auf der hellen Seite deutlich platziert.
- `assets/FesteGegenstaende/Zeitungsartikel_Schreibtisch_VT323.png`: geöffnete, cremefarbene Zeitung mit Masthead, Rubrik, Datum, Überschrift, Unterzeile und vollständigem zweispaltigem Artikel. Der lesbare Text wurde mit der echten Projektdatei `VT323-Regular.ttf` gerendert.
- `assets/Gegenstaende/Stift_Schreibtisch.png`: freigestellter, schwarzer Füllfederhalter mit goldenen Metallteilen und goldener VT323-Gravur.
- `assets/FesteGegenstaende/Nachttisch_Schublade.svg` und `assets/FesteGegenstaende/NTDoppelterBoden.svg`: Referenzen für die dunkle Holz- und Geheimfachgestaltung im Nachttisch.
- `assets/FesteGegenstaende/PflanzeSchlafzimmer.svg` und `assets/Gegenstaende/NTSchluessel.svg`: Referenzen für die gedeckten Farben und den Detailgrad kleiner Raum- beziehungsweise Sammelobjekte.

## 8. Arbeits- und Prüfschritte für neue Grafiken

1. Dieses Dokument vollständig lesen und die passenden Referenzassets ansehen.
2. Zweck, Zielgröße, Perspektive, Transparenz und exakten Wortlaut bestimmen.
3. Vorhandene Grafiken nicht überschreiben und keine neuen Assets eigenmächtig in HTML, CSS oder JavaScript einbinden.
4. Erzeugte Grafik bei voller Größe und in ungefährer Spielgröße prüfen: Silhouette, Pixelklarheit, Farb- und Materialpassung, Lesbarkeit und Alpha-Transparenz.
5. Bei eingebettetem Text den Text Zeichen für Zeichen mit dem freigegebenen Wortlaut vergleichen. Für lange Dokumente den Text besser separat in VT323 setzen.
6. Neue Datei mit eindeutigem Namen im passenden `assets/`-Unterordner ablegen und den Pfad dokumentieren.
