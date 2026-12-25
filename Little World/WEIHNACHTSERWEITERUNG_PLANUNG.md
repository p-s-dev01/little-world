# Planung der Weihnachtserweiterung

**Status:** Geplante Entwicklung, noch nicht implementiert  
**Ergänzt am:** 20.12.2026

Diese Datei hält die beschlossene Planung für das Wohnzimmer und die Weihnachtserweiterung fest. Sie beschreibt geplante Inhalte und Arbeitsschritte. Sie ist keine Beschreibung bereits vorhandener Spielfunktionen.

## Ziel und Gestaltungsprinzipien

Die Erweiterung ergänzt das Schlafzimmer um ein Wohnzimmer und entwickelt Little Adventure stärker in Richtung eines klassischen Point-and-Click-Escape-Rooms. Der Spieler untersucht Gegenstände, verbindet Hinweise aus beiden Räumen und betrachtet bekannte Gegenstände in einem neuen Zusammenhang.

Das Spiel soll langfristig weiter wachsen. Nicht jeder bereits vorhandene Gegenstand oder Hinweis muss in dieser Erweiterung eine Funktion erhalten.

- Das Ziel jedes Rätsels soll nachvollziehbar sein.
- Anspruch soll durch logische Zusammenhänge entstehen, nicht durch fehlende Orientierung.
- Vorhandene Spielinhalte sollen möglichst unverändert wiederverwendet werden.
- Beide Räume sollen für die Lösung relevant sein.
- Neue Hinweise sollen sinnvoll in der Umgebung liegen.
- Der Programmieraufwand soll möglichst gering bleiben.
- Die Hintergrundgeschichte soll nicht vollständig aufgelöst werden.
- Neue Grafiken müssen dem [Asset Style Guide](ASSET_STYLE_GUIDE.md) entsprechen.

## Abgleich mit dem aktuellen Projektstand

Der aktuelle Stand in [SPIELSTAND.md](SPIELSTAND.md) beschreibt Raum 1 und seine Inventarmechanik. Die dort festgehaltene tatsächliche HTML-Struktur enthält derzeit keine Tür. Die Planung unten setzt eine Schlafzimmertür voraus, über die der Schlüssel aus dem Geheimfach den Zugang zum Wohnzimmer ermöglicht. Das Hinzufügen dieser Tür ist daher ein notwendiger erster Implementierungsschritt und eine Abweichung zwischen dem geplanten Ablauf und dem aktuellen Codebestand.

Der bestehende Code speichert eingesammelte Gegenstände unter `Items` im `localStorage`. Die Weihnachtserweiterung verlangt zusätzlich das Speichern mehrerer Rätsel- und Objektzustände. Die konkrete Erweiterung der Speicherung bleibt offen; die vorhandenen Inventargegenstände und der bisherige Spielfortschritt müssen erhalten bleiben.

Diese Planung übernimmt die beschlossenen Inhalte, ändert aber keine bereits eingebauten Rätsel, Dialoge oder Spielmechaniken. Alle folgenden Punkte sind Aufgaben für spätere, selbstständige Implementierung durch die Entwicklerin.

## Raum 2: Wohnzimmer

Das Wohnzimmer wird durch die Schlafzimmertür betreten. Der Schlüssel aus dem Geheimfach im Nachttisch wird auf die Tür gezogen und dort abgelegt. Dadurch öffnet sich die Tür, der Schlüssel wird aus dem Inventar entfernt, und der Spieler betritt nach dem Vorhangübergang das Wohnzimmer. Die geöffnete Tür bleibt dauerhaft offen. Ist die Schlüsselaufnahme bereits im gespeicherten Spielstand enthalten, ist die Tür beim Laden geöffnet; ohne gespeicherten Schlüssel muss dieser zuerst eingesammelt werden.

Die dauerhafte Einrichtung wird vollständig in die Wohnzimmer-Hintergrundgrafik integriert: Sofa und Wolldecke, Couchtisch, Regal und Spiegel gehören zur festen Szene. Weihnachtsbaum und Adventskranz bleiben eigenständige Elemente. Geschenk und Rätselgegenstände behalten eigene Zustände beziehungsweise Interaktionen und werden getrennt von der festen Einrichtung behandelt. Der bestehende zweiteilige Vorhangübergang wird auch beim Wechsel zwischen Schlafzimmer und Wohnzimmer wiederverwendet.

Geplante Einrichtung und interaktive Elemente:

- Weihnachtsbaum
- Weihnachtsgeschenk unter dem Baum
- Sofa mit Wolldecke
- Couchtisch
- Regal
- Adventskranz ohne Kerzen, mit befestigtem Zettel
- Spiegel

Die konkrete Anordnung der Möbel wird separat festgelegt. Gestaltung und Perspektive müssen zum bestehenden Spielstil passen. Dafür gelten die Vorgaben in `ASSET_STYLE_GUIDE.md`; insbesondere die dort festgelegte Pixelgröße für neue PNG-Dateien und die VT323-Regel für lesbare Spieltexte.

## Geplanter Spielablauf

1. Der Spieler zieht den vorhandenen Schlüssel aus dem Inventar auf die Schlafzimmertür. Die Tür öffnet sich dauerhaft und der Schlüssel wird verbraucht.
2. Der Spieler betritt und erkundet das Wohnzimmer.
3. Er untersucht zuerst den Adventskranz und liest den Zettel.
4. Nach dem Zettel klickt er die Quittung im Nachttisch an. Ein Geräuschhinweis erscheint, das neue Geheimfach wird aktiv und das leere Blatt wird sichtbar.
5. Er entdeckt das Weihnachtsgeschenk; das fest verknotete Geschenkband lässt sich ohne Werkzeug nicht öffnen.
6. Er löst die drei weiteren Teilrätsel in der Reihenfolge Kerze, Trainingsplan und Mathematik.
7. Die vier Ergebnisse ergeben den neuen Geheimfachcode **4741**.
8. Er öffnet das Geheimfach und sammelt die Schere ein.
9. Er durchtrennt das Geschenkband und öffnet das Geschenk.
10. Er erhält Bärtholomew.
11. Am Spiegel erscheint ein Zettel mit drei Umschreibungen.
12. Er platziert drei Gegenstände an den vorgesehenen Orten.
13. Die weibliche Figur erscheint im Spiegel.
14. Der Abschlussdialog wird angezeigt.
15. Die Figur verschwindet wieder.
16. Beide Räume bleiben frei erkundbar.

## Rätsel 1: Neuer Geheimfachcode 4741

Der Code besteht aus vier Ziffern, die aus vier aufeinanderfolgenden Teilrätseln hervorgehen. Die Spielmechanik prüft notwendige Interaktionen, aber nicht die gedankliche Umwandlung oder Berechnung durch den Spieler.

### Freischaltung

- Zu Beginn ist nur der erste neue Rätselhinweis verfügbar.
- Nach Abschluss eines Teilrätsels wird der nächste Hinweis im Wohnzimmer sichtbar.
- Bereits freigeschaltete Hinweise bleiben verfügbar.
- Möbel und Einrichtung bleiben unabhängig vom Rätselstatus sichtbar.
- Nur die neuen Rätselhinweise werden schrittweise eingeblendet.
- Der Adventskranz ist der erste Hinweis. Erst nachdem der Zettel daran gelesen und anschließend die Quittung angeklickt wurde, erscheint das scheinbar leere Blatt. Danach folgen Kerze, Trainingsplan und Mathematik.
- Die Freischaltreihenfolge entspricht der Ziffernfolge 4, 7, 4, 1.
- Es gibt keine zusätzlichen Zahlenschlösser oder Eingabefelder für einzelne Ziffern.
- Der Spieler merkt sich die Ziffern selbst.

### Kerze — Ergebnis 7

**Wohnzimmer:** scheinbar unbeschriebenes Blatt auf dem Couchtisch.  
**Schlafzimmer:** bereits vorhandene Kerze auf dem Schreibtisch.

Dialog beim Untersuchen des Blattes:

> Das Papier riecht leicht säuerlich. Gegen das Licht sind schwache Verfärbungen zu erkennen.

Dialog beim Untersuchen der Kerze:

> Die Kerze brennt noch. Über der Flamme steigt warme Luft auf.

Geplanter Lösungsweg:

1. Der Spieler entdeckt das scheinbar leere Blatt.
2. Er verwendet das Blatt an der Kerze im Schlafzimmer.
3. Durch die Wärme wird die Binärzahl `0111` sichtbar.
4. Der Spieler wandelt `0111` selbst in die Dezimalzahl 7 um.
5. Die Trainingsnotiz im Wohnzimmer wird freigeschaltet.

Die vorhandene Wirtschaftsinformatik-Notiz an der Pinnwand ist keine notwendige Voraussetzung. Das erforderliche Fachwissen wird vorausgesetzt.

### Trainingsplan — Ergebnis 4

**Wohnzimmer:** Trainingsnotiz auf dem Sofa.  
**Schlafzimmer:** vorhandener Pull-Day-Trainingsplan im Kleiderschrank.

Text der Trainingsnotiz:

> Natürlich war sie wieder besetzt. Diesmal bin ich aber geblieben und habe alle anderen Übungen gemacht.
>
> Absolvierte Übungen: ___

Geplanter Lösungsweg:

1. Der Spieler untersucht die Trainingsnotiz.
2. Er verbindet sie mit dem vorhandenen Trainingsplan.
3. Der Plan enthält fünf Übungen; die T-Bar Row war besetzt und wurde nicht durchgeführt.
4. Daraus ergeben sich vier absolvierte Übungen.
5. Nachdem die Trainingsnotiz untersucht wurde, schaltet das Untersuchen des relevanten Trainingsplans den nächsten Hinweis frei.

Der vorhandene Trainingsplan bleibt unverändert.

### Mathematik — Ergebnis 1

**Wohnzimmer:** kleines Papier mit goldenem Nachtfalter im Regal.  
**Schlafzimmer:** vorhandenes rotes Notizbuch mit goldenem Nachtfalter in der Schreibtischschublade.

Text des neuen Hinweises:

> Für meinen Wissenschaftler. Manche Probleme hast du längst gelöst.

Geplanter Lösungsweg:

1. Der Spieler erkennt die Verbindung zwischen den goldenen Nachtfaltern.
2. Er untersucht das vorhandene Notizbuch.
3. Die darin enthaltene mathematische Formel ergibt 1.
4. Nachdem der neue Hinweis untersucht wurde, schaltet das Untersuchen des Notizbuchs das Adventskranzrätsel frei.

Das vorhandene Notizbuch und seine Formel bleiben unverändert.

### Adventskranz — Ergebnis 4 (erster Hinweis)

**Wohnzimmer:** Adventskranz ohne Kerzen mit befestigter Notiz.  
**Schlafzimmer:** vorhandene Quittung im Nachttisch.

Text der Notiz:

> Gut, dass ich den alten Beleg aufgehoben habe. Nächstes Jahr brauche ich wieder genauso viele.

Geplanter Lösungsweg:

1. Der Spieler untersucht die Notiz unter dem Adventskranz.
2. Er verbindet sie mit der vorhandenen Quittung.
3. Auf der Quittung steht „Kerzen, 4 Stück“.
4. Die Anzahl ergibt die letzte Ziffer 4.

Die vorhandene Quittung bleibt vollständig unverändert.

### Rückmeldungen zum Coderätsel

Nach Abschluss eines der ersten drei Teilrätsel erscheint:

> Im Wohnzimmer ist mir vorhin etwas entgangen.

Nach Abschluss des vierten Teilrätsels erscheint:

> Vielleicht kann ich das Geheimfach jetzt wieder öffnen.

Die Dialoge sollen auf den Fortschritt hinweisen, ohne eine Lösung vorwegzunehmen.

## Geheimfach und Schere

Das vorhandene Geheimfach im Nachttisch wird in der Weihnachtserweiterung erneut verwendet.

- Das Geheimfach erhält einen neuen Verschlusszustand.
- Der ursprüngliche Spielverlauf in Raum 1 bleibt erhalten.
- Der bisherige Code darf das erneut verschlossene Fach nicht öffnen.
- Der neue Code lautet **4741**.
- Im Fach liegt eine Schere, die eingesammelt werden kann.
- Die vorhandene Schlossmechanik soll möglichst wiederverwendet werden.
- Mehrfaches Einsammeln der Schere wird verhindert.
- Die Schere ist durch einen kleinen Spalt erkennbar, sodass Fundort und Rätselziel nachvollziehbar sind.

Vorgesehener Dialog beim Untersuchen des erneut verschlossenen Geheimfachs:

> Seltsam. Jemand hat das Fach wieder verschlossen. Der alte Code funktioniert nicht mehr.

Die genaue technische Umsetzung der Sichtbarkeit und der erneuten Verriegelung bleibt offen.

## Weihnachtsgeschenk und Bärtholomew

Unter dem Weihnachtsbaum steht von Anfang an ein eingepacktes Geschenk mit fest verknotetem Geschenkband. Es ist untersuchbar, kann aber ohne Schere nicht geöffnet werden.

Dialog beim Untersuchen ohne Schere:

> Das Band sitzt zu fest. Mit bloßen Händen bekomme ich es nicht auf.

Geplanter Ablauf:

1. Das Geschenk ist sichtbar und untersuchbar.
2. Sobald die Schere verfügbar ist, kann der Spieler das Band durchtrennen.
3. Das Geschenk wechselt in einen geöffneten Zustand und bleibt danach sichtbar.
4. Der Spieler kann Bärtholomew einsammeln.
5. Nach dem Einsammeln erscheint der Spiegelzettel.

Bärtholomew ist ein kleiner brauner Teddybär mit Herzen im Fell. Er ist das erste Geschenk, das Kevin der Entwicklerin gemacht hat, und hat persönliche Bedeutung. Bärtholomew soll ins Inventar aufgenommen und später platziert werden können.

## Rätsel 2: Gegenstände platzieren

Nach dem Öffnen des Geschenks und dem Einsammeln von Bärtholomew erscheint am Spiegel ein Zettel. Der Spieler erkennt aus drei persönlichen Umschreibungen jeweils den Gegenstand und dessen Platz.

Vollständiger Text des Spiegelzettels:

> Manche Dinge gehören an einen ganz bestimmten Ort. Vielleicht erinnerst du dich noch daran, wohin.
>
> I
>
> Ein kleines Stück von dir, das mich selbst in den Nächten begleitet, in denen du nicht bei mir bist. Dort, wo meine Träume beginnen, wartet sein Platz.
>
> II
>
> Der kleine Schwarz-Weiße, der sich stets den gemütlichsten Platz aussucht. Wo weiche Wolle zum Verweilen einlädt, würde er sich wohlfühlen.
>
> III
>
> Eine Blüte in deiner liebsten Farbe, die niemals verwelken soll. Sie gehört dorthin, wo du dich selbst erblickst, ohne jemand anderem gegenüberzustehen.

### Bärtholomew

- Gegenstand: brauner Teddybär aus dem Weihnachtsgeschenk.
- Ziel: Bett im Schlafzimmer.
- Nach erfolgreicher Platzierung bleibt er dauerhaft auf dem Bett sichtbar.
- Dialog: „Hier gehört er hin.“

### Lakritz

- Gegenstand: bereits eingesammelte schwarz-weiße Katzenfigur.
- Ziel: Wolldecke auf dem Sofa im Wohnzimmer.
- Nach erfolgreicher Platzierung bleibt er dauerhaft auf der Wolldecke sichtbar.
- Dialog: „Das wäre wohl auch sein Lieblingsplatz.“

### Weiße Rose

- Gegenstand: bereits eingesammelte weiße Rose.
- Ziel: Spiegelrahmen im Wohnzimmer.
- Nach erfolgreicher Platzierung bleibt sie dauerhaft am Spiegelrahmen sichtbar.
- Dialog: „Jetzt fehlt hier nichts mehr.“

### Anforderungen an die Platzierung

- Alle Gegenstände im Inventar sind ziehbar.
- Ein Zielort prüft beim Ablegen, ob der gezogene Gegenstand dort vorgesehen ist.
- Die drei Gegenstände dürfen in beliebiger Reihenfolge platziert werden.
- Eine falsche Platzierung löst keinen Fortschritt aus.
- Gegenstände gehen durch falsche Interaktionen nicht verloren.
- Erfolgreiche Platzierungen sind visuell erkennbar.
- Dasselbe Objekt kann nicht mehrfach platziert werden.
- Das Finale startet erst, wenn alle drei Gegenstände richtig platziert wurden.
- Dialog bei falscher Platzierung: „Das fühlt sich nicht richtig an.“

Das Ziehen aus dem Inventar ist als allgemeines Bedienprinzip festgelegt. Die technische Umsetzung der Drag-and-Drop-Interaktionen sowie die Behandlung weiterer Gegenstandsverwendungen bleiben offen. Inventar- und Interaktionsmechaniken sollen möglichst wiederverwendet werden.

## Finale: Das Spiegelbild

Wenn alle drei Gegenstände korrekt platziert wurden:

1. Der Spiegelzettel verschwindet.
2. Die Silhouette der weiblichen Figur erscheint langsam im Spiegel.
3. Beim Untersuchen des Spiegels wird die Figur vollständig sichtbar.
4. Der Abschlussdialog erscheint.
5. Die Figur verblasst langsam und verschwindet.
6. Das Spiel bleibt frei erkundbar.

Wird der letzte Gegenstand im Schlafzimmer platziert, soll ein Hinweis auf ein leises Geräusch aus dem Wohnzimmer aufmerksam machen. Der genaue Wortlaut bleibt offen.

Verbindlicher Abschlussdialog:

> Du erinnerst dich also doch an mehr, als du glaubst … vielleicht erinnerst du dich irgendwann auch wieder an mich.

Danach folgt kein weiterer Dialog, kein Weihnachtsgruß und kein klassischer Endbildschirm.

Die Hintergrundgeschichte bleibt offen. Der Spieler erfährt weiterhin nicht ausdrücklich, weshalb er sich dort befindet, warum Gegenstände vertraut wirken, wer die weibliche Figur ist, welche gemeinsame Vergangenheit besteht oder weshalb Erinnerungen fehlen. Diese Fragen werden nicht ausdrücklich aufgelistet oder beantwortet. Die tatsächliche Hintergrundgeschichte wird noch nicht festgelegt.

## Zu speichernde Spielzustände

Bei der späteren Implementierung müssen nach Neuladen und erneutem Öffnen nachvollziehbar bleiben:

- Zugang zum Wohnzimmer
- geöffneter Zustand der Schlafzimmertür und Verbrauch des Schlüssels
- Fortschritt der vier Teilrätsel
- Sichtbarkeit der freigeschalteten Hinweise
- Zustand des beschriebenen Blattes
- neuer Verschlusszustand und Öffnung des Geheimfachs
- eingesammelte Schere
- Zustand des Weihnachtsgeschenks
- eingesammelter Bärtholomew
- Sichtbarkeit des Spiegelzettels
- Platzierungszustand von Bärtholomew, Lakritz und weißer Rose
- Auslösung und Abschluss des Finales

Vorhandene Inventargegenstände und bisheriger Spielfortschritt bleiben erhalten. Die konkrete technische Speicherung der einzelnen Zustände ist offen.

## Geplante neue Assets

Diese Liste dient der Asset-Planung. Die Schlafzimmertür ist inzwischen als PNG erstellt, aber noch nicht in den Code eingebunden. Die übrigen unten genannten Erweiterungsassets sind noch geplant. Vor jeder weiteren Erstellung oder Bearbeitung sind der Asset Style Guide und passende Referenzgrafiken zu prüfen. Vorhandene Assets sollen, wo möglich, wiederverwendet werden.

**Wohnzimmer:**

- Schlafzimmertür als separate Grafik — erstellt unter `assets/FesteGegenstaende/Schlafzimmertuer.png`, noch nicht eingebunden
- Wohnzimmergrundriss und Einrichtung
- Weihnachtsbaum
- Weihnachtsgeschenk
- Sofa
- Wolldecke
- Couchtisch
- Regal
- Adventskranz ohne Kerzen, mit befestigtem Zettel
- Spiegel

**Rätselhinweise:**

- scheinbar unbeschriebenes Blatt
- Blatt mit sichtbarer Binärzahl 0111
- Trainingsnotiz
- Papier mit goldenem Nachtfalter
- Notiz am Adventskranz
- Spiegelzettel

**Gegenstände und Zustandsvarianten:**

- Schere
- Bärtholomew als Inventargegenstand
- Bärtholomew auf dem Bett
- Lakritz-Figur auf der Wolldecke
- Weiße Rose am Spiegelrahmen
- Geschenk mit unversehrtem Band
- Geschenk mit durchtrenntem Band
- geöffnetes Geschenk
- Geheimfach mit Schere
- weibliche Silhouette im Spiegel
- weibliche Figur im Spiegel

## Bewusst nicht Bestandteil dieser Erweiterung

- SQL-Rätsel
- Datenbanktabellen
- Erinnerungsarchiv
- zusätzliches Zahlenschloss
- verschlossenes Fotoalbum
- Einkaufslistenrätsel
- Rosen-Zählrätsel
- Weihnachtskugeln als Reihenfolgenhinweis
- verpflichtende Verwendung der Wirtschaftsinformatik-Notiz
- verpflichtende Verwendung des Kugelschreibers
- verpflichtende Verwendung von SchmetterKevin
- vollständige Auflösung der Hintergrundgeschichte

Diese Ideen können gegebenenfalls in späteren Erweiterungen erneut betrachtet werden, gehören aber nicht zu diesem Arbeitsumfang.

## Vorgesehene Entwicklungsreihenfolge in kleinen Arbeitsschritten

Die folgenden Arbeitspakete bilden die Reihenfolge für eine spätere Implementierung. Jedes Paket ist in kleine, aufeinander aufbauende Schritte gegliedert, damit die Entwicklerin den Code selbst ergänzen und nach jedem Abschnitt prüfen kann.

### 1. Wohnzimmergrundstruktur und Raumwechsel

1. Den neuen Raum als eigenes Element neben Raum 1 in der bestehenden HTML-Struktur anlegen.
2. Die noch fehlende Schlafzimmertür in Raum 1 ergänzen.
3. Den vorhandenen Schlüssel als Voraussetzung für den Türzugang verwenden.
4. Die Grundfläche des Wohnzimmers einrichten und seine festen Möbel in der Hintergrundgrafik zeigen.
5. Den bestehenden zweiteiligen Vorhangübergang für den Wechsel zwischen den Räumen wiederverwenden.
6. Beim Übergang den Ausgangsraum verbergen und den Zielraum einblenden.
7. Prüfen, ob beide Räume erreichbar bleiben und der Wechsel sichtbar funktioniert.

### 2. Einrichtung und untersuchbare Gegenstände

1. Geplante Einrichtungspositionen separat festlegen.
2. Einrichtung im Wohnzimmer sichtbar machen.
3. Interaktive Bereiche für Weihnachtsbaum, Geschenk, Sofa, Wolldecke, Couchtisch, Regal, Adventskranz und Spiegel festlegen.
4. Gegenstände zunächst einzeln untersuchbar machen.
5. Prüfen, dass Möbel sichtbar bleiben, unabhängig vom Rätselstatus.

### 3. Weihnachtsgeschenk und Zielorientierung

1. Geschenk von Anfang an sichtbar und anklickbar machen.
2. Den fest verknoteten Zustand darstellen.
3. Beim Untersuchen ohne Schere den festgelegten Dialog anzeigen.
4. Noch keine Öffnung erlauben, solange die Schere fehlt.

### 4. Fortschrittszustand des Coderätsels

1. Zustände für die vier Teilrätsel vorsehen.
2. Zu Spielbeginn nur den ersten Hinweis sichtbar machen.
3. Freischaltreihenfolge 4 → 7 → 4 → 1 abbilden.
4. Bereits freigeschaltete Hinweise sichtbar lassen.
5. Sicherstellen, dass keine zusätzlichen Zifferneingaben entstehen.

### 5. Kerzenrätsel

1. Leeres Blatt am Couchtisch platzieren und untersuchbar machen.
2. Den festgelegten Dialog für Blatt und Kerze einbinden.
3. Verwendung des Blattes an der vorhandenen Schlafzimmertischkerze ermöglichen.
4. Blattzustand mit sichtbarer Binärzahl 0111 darstellen.
5. Nach der Interaktion die Trainingsnotiz freischalten.

### 6. Trainingsrätsel

1. Trainingsnotiz auf dem Sofa platzieren und untersuchbar machen.
2. Den festgelegten Text mit leerer Übungszahl einbinden.
3. Vorhandenen Trainingsplan im Kleiderschrank untersuchbar lassen.
4. Nach Untersuchung der Notiz und des Plans den nächsten Hinweis freischalten.
5. Den vorhandenen Trainingsplan unverändert lassen.

### 7. Mathematikrätsel

1. Papier mit goldenem Nachtfalter im Regal platzieren und untersuchbar machen.
2. Den festgelegten Hinweistext einbinden.
3. Verbindung zum vorhandenen Nachtfalter auf dem Notizbuch ermöglichen.
4. Nach Untersuchung beider Elemente den Adventskranzhinweis freischalten.
5. Notizbuch und Formel unverändert lassen.

### 8. Adventskranzrätsel

1. Adventskranz ohne Kerzen mit befestigtem Zettel platzieren.
2. Festgelegten Notiztext einbinden.
3. Quittung im Nachttisch erneut untersuchbar lassen.
4. Nach Untersuchung der nötigen Hinweise den letzten Rätselstatus abschließen.
5. Festgelegte Fortschrittsrückmeldung anzeigen.

### 9. Erneute Verwendung des Geheimfachs

1. Erneuten Verschlusszustand des vorhandenen Fachs abbilden.
2. Festgelegten Dialog bei Untersuchung einbinden.
3. Alten Code für den erneuten Verschluss unwirksam machen.
4. Nach dem Geräuschhinweis am Nachttisch ist das erneut verschlossene Fach aktiv und verwendet den Code 4741.
5. Verhalten bei vorzeitig eingegebenem Code nach der noch offenen Entscheidung behandeln.

### 10. Schere und Geschenkinteraktion

1. Schere im geöffneten Geheimfach sichtbar machen.
2. Schere als Inventargegenstand einsammelbar machen.
3. Mehrfaches Einsammeln verhindern.
4. Schere am Geschenk verwenden.
5. Zustand des Geschenkbandes und geöffneten Geschenks sichtbar wechseln lassen.

### 11. Bärtholomew und Inventarintegration

1. Bärtholomew nach Öffnen des Geschenks sichtbar machen.
2. Bärtholomew dem bestehenden Inventar hinzufügen.
3. Mehrfaches Einsammeln verhindern.
4. Eingesammelten Zustand wiederherstellen.
5. Nach dem Einsammeln den Spiegelzettel erscheinen lassen.

### 12. Spiegelzettel

1. Spiegelzettel nach dem Einsammeln von Bärtholomew sichtbar machen.
2. Den vollständigen festgelegten Wortlaut einbinden.
3. Zettel untersuchbar machen.
4. Festlegen und umsetzen, wie der Zettel im Fortschritt wiederhergestellt wird.

### 13. Platzierungsmechanik

1. Inventargegenstände und vorgesehene Zielorte für die drei Platzierungen zuordnen.
2. Bedienung nach separater Entscheidung umsetzen.
3. Richtige Platzierung in beliebiger Reihenfolge erlauben.
4. Falsche Platzierung ohne Verlust und ohne Fortschritt behandeln.
5. Erfolgreich platzierte Objekte dauerhaft sichtbar machen.
6. Doppelte Platzierung verhindern.
7. Finale erst nach allen drei richtigen Platzierungen auslösen.

### 14. Finale und Abschlussdialog

1. Spiegelzettel nach vollständiger Platzierung verschwinden lassen.
2. Silhouette im Spiegel erscheinen lassen.
3. Beim Untersuchen die vollständige Figur zeigen.
4. Festgelegten Abschlussdialog anzeigen.
5. Figur anschließend verblassen und verschwinden lassen.
6. Danach beide Räume frei erkundbar halten.
7. Falls die letzte Platzierung im Schlafzimmer erfolgte, den noch festzulegenden Geräuschhinweis auslösen.

### 15. Persistenz und Wiederherstellung

1. Vorhandene Inventarspeicherung und vorhandene Spielstände erhalten.
2. Die benötigten neuen Zustände einzeln erfassen.
3. Eine Speicherstruktur für die neuen Zustände nach separater technischer Entscheidung ergänzen.
4. Zustände beim Laden korrekt wiederherstellen.
5. Mit frischem Spielstand und gespeichertem Zwischenstand prüfen, dass Hinweise, Raumzugang, Gegenstände und Platzierungen stimmig sind.

### 16. Responsive Darstellung

1. Wohnzimmer auf der bestehenden 16:9-Spielfläche einpassen.
2. Raumwechsel und interaktive Bereiche auf verschiedenen Fenstergrößen prüfen.
3. Lesbarkeit der Dialoge und Hinweise auf MacBook, iPad und Handy prüfen.
4. Darstellung anpassen, ohne neue Gestaltung oder Inhalte eigenständig festzulegen.

### 17. Vollständige Funktionstests

1. Spiel mit frischem Spielstand beginnen und Türzugang prüfen.
2. Beide Räume und den Rückweg prüfen.
3. Die vier Rätsel in vorgesehener Freischaltreihenfolge durchspielen.
4. Geheimfach, Schere, Geschenk und Bärtholomew prüfen.
5. Alle drei Platzierungen in verschiedenen Reihenfolgen prüfen.
6. Falsche Platzierungen und wiederholte Interaktionen prüfen.
7. Neuladen in wichtigen Zwischenständen und Wiederherstellung prüfen.
8. Finale und anschließende freie Erkundung prüfen.

## Noch offene Entscheidungen

Diese Punkte sind bewusst offen und keine Fehler oder fehlenden Implementierungen:

- genaue Möbelanordnung im Wohnzimmer
- konkrete Gestaltung der neuen Grafiken
- technische Umsetzung der Drag-and-Drop-Interaktionen, einschließlich Eingabegeräten
- Zuordnung und Behandlung weiterer Gegenstandsverwendungen außerhalb der festgelegten Schlüssel-Tür- und Platzierungsziele
- genaue Implementierung der erneuten Geheimfachverriegelung
- Behandlung eines vorzeitig korrekt eingegebenen Geheimfachcodes
- konkrete Behandlung der Schere nach Verwendung
- technische Speicherung der platzierten Gegenstände
- genaue Dauer der Spiegelanimation
- Wortlaut des Hinweises auf das Geräusch im Wohnzimmer
- langfristige Hintergrundgeschichte

## Umsetzungsstand

Die beschriebenen Spielaufgaben sind noch nicht implementiert. Die Schlafzimmertür-PNG wurde als erstes neues Asset erstellt; sie ist noch nicht in HTML, CSS oder JavaScript eingebunden. Kein Spielcode wurde im Rahmen dieser Unterstützung verändert.
