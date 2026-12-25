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
- **Alle zukünftigen PNG-Dateien** verwenden dieselbe gröbere Pixelgröße wie das Lagerfenster-Asset: als Richtwert entspricht ein Gestaltungspixel etwa **6 × 6 Pixeln in der Ausgabegröße**. Die Pixelmatrix wird passend zu den Abmessungen und zum Seitenverhältnis der jeweiligen Grafik proportional abgeleitet; 278 × 156 ist die Matrix des 1672 × 941 Pixel großen Lagerfenster-Hintergrunds. Beim Hochskalieren ausschließlich Nearest-Neighbor/Pixelwiederholung ohne Glättung verwenden. PNG-Pixelgrafiken in CSS mit `image-rendering: pixelated` scharf halten. Diese Vorgabe gilt für neue und überarbeitete PNGs, sofern eine Aufgabe nicht ausdrücklich eine andere Pixelgröße verlangt.
- Formen mit kleinen, abgestuften Pixelclustern aufbauen. Kleine Materialdetails dürfen fein sein; Hauptkonturen und Silhouette müssen auch in verkleinerter Ansicht klar bleiben.
- Konturen bevorzugt dunkelbraun oder fast schwarz, passend zum Material. Nicht jedes Objekt mit derselben dicken schwarzen Linie umranden.
- Kanten bei der Skalierung klar und ruhig halten. PNGs beim Vergrößern ohne Glättung mit Nearest-Neighbor/Pixelwiederholung skalieren; keine verschwommenen Kanten erzeugen.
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
- `assets/FesteGegenstaende/Schreibtisch_Ansicht.png`: geöffnete Schreibfläche aus dunklem Walnussholz mit getrocknetem Rosenstrauß rechts, brennendem Kerzenständer und Tintenfass als Dekoration links sowie freier Fläche für spätere Gegenstände.
- `assets/FesteGegenstaende/Schreibtisch_Ansicht_ohne_Kerze.png`: gleicher Schreibtisch-Ausschnitt nach dem Einsammeln des Kerzenständers; Tintenfass, Rosen, Holzmaserung und Verzierungen bleiben erhalten.
- `assets/Gegenstaende/Kerze_Schreibtisch.png`: freigestellter, brennender elfenbeinfarbener Kerzenständer aus Messing als Inventargegenstand.
- `assets/Gegenstaende/Rose_Schreibtisch.png`: einzelne getrocknete weiße Rose als freigestellte Sammelgrafik mit transparentem Hintergrund und klar sichtbaren Pixeln.
- `assets/FesteGegenstaende/Schreibtisch_Schublade_ohne_Stift.png`: passende Variante derselben Schublade ohne Stift; Aufbau, Perspektive und Beleuchtung sollen zur Version mit Stift passen.
- `assets/FesteGegenstaende/Notizbuch_Schreibtisch.png`: geöffnete, cremefarbene Buchseite mit dunkelrotem Ledereinband und goldenen Verzierungen; die Formel ist auf der hellen Seite deutlich platziert.
- `assets/FesteGegenstaende/Zeitungsartikel_Schreibtisch_VT323.png`: geöffnete, cremefarbene Zeitung mit Masthead, Rubrik, Datum, Überschrift, Unterzeile und vollständigem zweispaltigem Artikel. Der lesbare Text wurde mit der echten Projektdatei `VT323-Regular.ttf` gerendert.
- `assets/FesteGegenstaende/Pinnwand_Flyer_VT323.png`: Galerie-Flyer mit kühlem blaugrauem Papier, auberginefarbenem Rahmen und geometrischen Messinglinien. Die sieben rechteckigen Bildfelder zeigen unterschiedlich unheimliche, teils gesichtsartige abstrakte Motive; das Zentrum ist ein nach innen ziehender dunkler Hohlraum. Die Motive bleiben ohne Text mehrdeutig. Die Pixel sind deutlich sichtbar und gröber gestuft. Der Flyer unterscheidet sich klar von der warmen, mit Stadtsilhouetten und Ranken verzierten Zeitung; sein vollständiger Text ist in der echten VT323-Schrift gesetzt.
- `assets/FesteGegenstaende/Pinnwand_Ansicht.png`: geöffnete Gesamtansicht der Pinnwand mit gröberen, klar sichtbaren Pixeln, Lichterkette, geschlossen angeheftetem Flyer mit unleserlichen Druckspuren, altem Zettel, Fotostreifen mit zwei Personen nach dem Schlüsselanhänger und hängendem Strauß getrockneter Rosen. Keine Schlüssel oder Auszeichnungen. Der vollständige Flyertext bleibt in der separaten `Pinnwand_Flyer_VT323.png`.
- `assets/FesteGegenstaende/Wirtschaftsinformatik_Notizen_VT323.png`: geöffnete, gealterte Vorlesungsnotizen als irreführender Hinweis. Der lesbare Text ist in der echten VT323-Schrift gesetzt; die Binärbeispiele ergeben 10, 13 und 11 und enthalten keine Ziffer aus dem Zahlencode 8946.
- `assets/FesteGegenstaende/Kleiderschrank_Ansicht.png`: geöffneter, frontal gezeigter Kleiderschrank aus dunklem Walnussholz mit schlichten Türinnenseiten, deutlich sichtbaren gröberen Pixeln, einem modernen dunkelblauen Anzug, einem leicht helleren dunkelblauen Maxikleid mit breiten Trägern ohne Ärmel und silbernem Schimmer über die ganze Stofffläche sowie einem kleinen unleserlichen Zettel an der Rückwand. Der Zettel bleibt als geschlossene Ansicht erkennbar.
- `assets/FesteGegenstaende/Kleiderschrank_Ansicht_ohne_Stofftier.png`: gleiche geöffnete Schrankansicht vor dem Einsammeln des Stofftiers; die linke Ablage ist leer.
- `assets/FesteGegenstaende/Teppich_Ansicht.png`: Draufsicht auf den runden auberginefarbenen Teppich mit goldener Mondsichel und Motte. Eine Ecke ist angehoben; darunter schaut ein geschlossener, unleserlicher Zettel hervor. Die Pixel sind deutlich sichtbar.
- `assets/FesteGegenstaende/Einkaufsliste_Teppich_VT323.png`: geöffnete Einkaufsliste mit den festgelegten Lebensmitteln, Datum 23.06.2026 und Randnotiz. Der vollständige sichtbare Text ist in der echten VT323-Schrift gesetzt; die interne Rätsellösung erscheint nicht auf dem Blatt.
- `assets/FesteGegenstaende/Trainingsplan_Kleiderschrank_VT323.png`: geöffneter Pull-Day-Trainingsplan auf einem schlichten, gealterten Blatt mit klarer Tabelle und Randnotiz. Sämtlicher lesbarer Text ist mit der echten VT323-Schrift gesetzt.
- `assets/FesteGegenstaende/Trainingsnotiz.png`: kleines, freigestelltes, gefaltetes cremefarbenes Papier für die Sofanotiz; der vollständige Hinweistext erscheint als HTML-Text in VT323.
- `assets/FesteGegenstaende/Trainingsnotiz_Ansicht.png`: geöffnete Notizansicht im üblichen breiten Spiel-Fensterformat mit Mahagoni-Messingrahmen und großer leerer Pergamentfläche; der Hinweistext liegt als HTML-Text in VT323 darüber.
- `assets/FesteGegenstaende/Mathehinweis.png`: kleines, flach perspektiviertes cremefarbenes Hinweisblatt mit goldenem Nachtfalter für die freie Schrankoberfläche; der vollständige Hinweistext erscheint als HTML-Text in VT323.
- `assets/FesteGegenstaende/Mathehinweis_Ansicht.png`: geöffnete Ansicht des Falterzettels im breiten Mahagoni-Messing-Fensterformat; ein kleiner goldener Nachtfalter sitzt über der freien Pergamentfläche, der Hinweistext erscheint als HTML-Text in VT323.
- `assets/Gegenstaende/Stofftier_Schmetterling.png`: freigestelltes, transparentes pixelartiges Stofftier als Sammelgegenstand. Es zeigt eine kleine Figur mit dunklem Mantel, runder Brille und großen blau-gelb-orangen Schmetterlingsflügeln, inspiriert von den Nutzerreferenzen. Die Pixel sind deutlich sichtbar.
- `assets/FesteGegenstaende/Lager_Symbol.png`: Pixel-Art-Symbol für den Lager-Button. Die geöffnete Truhe aus warmem Walnussholz mit burgunderrotem Innenfutter und Messingteilen ist von einem hellen, gestuften Goldrahmen umgeben. Eine ruhige, dunkel-olivgraue Pixel-Fläche innerhalb des Rahmens hebt die Truhe hervor; außerhalb bleibt der Hintergrund transparent. Das Symbol wird als Button-Hintergrund verwendet.
- `assets/FesteGegenstaende/Lager_Fenster_Hintergrund.png`: breiter Hintergrund für das geöffnete Lagerfenster. Dunkle Holzrahmung mit Messingdetails und dezenter burgunderroter, freier Innenfläche. Pixelmatrix 278 × 156, auf 1672 × 941 ohne Glättung hochskaliert; im CSS mit `image-rendering: pixelated` dargestellt. Dieses Asset definiert die gröbere Pixelgröße als Standard für zukünftige PNG-Dateien.
- `assets/FesteGegenstaende/Schliessen_Button.png`: transparenter, quadratischer Schließ-Button im passenden Mahagoni-, Burgunder- und Messingstil mit großem goldenem X. Als gemeinsame Grafik über die CSS-Klasse `.SchliessenButton` für alle Schließ-Buttons verwenden.
- `assets/FesteGegenstaende/Spiegel_Ansicht.png`: geöffnete Spiegelansicht im breiten Fensterformat mit ornamentalem dunklem Holzrahmen, antikem Spiegel und mit Tesastreifen befestigtem Zettel. Der vorhandene Rätseltext ist direkt im Bild lesbar.
- `assets/FesteGegenstaende/Spiegel_Ansicht_ohne_Zettel.png`: gleiche geöffnete Spiegelansicht ohne Zettel und Schrift; wird nach dem Platzieren aller drei Gegenstände für die Schlussansicht verwendet.
- `assets/Gegenstaende/Spiegelreflexion.png`: freigestelltes, leicht verblasstes Pixel-Art-Porträt aus den Nutzerreferenzen. Es zeigt Kopf und Oberkörper mit zurückhaltender Entsättigung, damit die Spiegelung erkennbar bleibt und ihre übernatürliche Natur offen ist.
- `assets/FesteGegenstaende/Spiegelzettel_klein.png`: kleiner freigestellter Zettel mit zwei Tesastreifen und unleserlichen Bleistiftspuren; wird geschlossen auf dem Spiegel gezeigt.
- `assets/FesteGegenstaende/Adventskranz.png`: freigestellter, voluminöser Tannenkranz im Stil des Weihnachtsbaums, aus erhöhter Frontperspektive als mäßig ovale Form für die Platzierung auf dem Couchtisch. Die übereinanderliegenden Zweige und die kräftige Vorderkante zeigen die Höhe des Kranzes. Mit warmweißen Lichtern, bordeauxroten Kugeln, goldenen Sternen und einem kleinen befestigten, unleserlichen Zettel. Ohne Kerzen.
- `assets/FesteGegenstaende/Adventskranz_Zettel_Ansicht.png`: geöffnete Zettelansicht im breiten Fensterformat. Sie zeigt ausschließlich den Zettel mit dem festgelegten Adventskranz-Hinweistext: „Gut, dass ich den alten Beleg aufgehoben habe. Nächstes Jahr brauche ich wieder genauso viele.“
- `assets/Gegenstaende/Kerzenhinweis_Leer.png`: scheinbar leeres, leicht gealtertes Blatt als interaktiver Gegenstand für das Kerzenrätsel. Die größere, hochformatige Form ist oben seitlich umgeschlagen, damit sie unter dem Adventskranz eingeklemmt werden kann und sichtbar über die Tischkante hängt.
- `assets/Gegenstaende/Kerzenhinweis_0111.png`: gleiche Blattgrafik nach dem Erwärmen an der Kerze, mit der deutlich lesbaren Binärzahl `0111`.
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
