# AGENTS.md – Little Adventure

## Projekt und Geltungsbereich
Little Adventure ist ein Gothic-Pixel-Art-Point-and-Click-Adventure auf Basis von HTML, CSS und JavaScript. Der Code ist bereits modularisiert. Der tatsächlich vorhandene Quellcode ist die Grundlage jeder Aufgabe; historische Entwicklungsstände sind keine verbindliche Beschreibung des aktuellen Zustands.

## Verbindliche Arbeitsregeln
- Untersuche vor Änderungen die vorhandene Projektstruktur, relevante Dateien, Funktionen und Abhängigkeiten.
- Erhalte die bestehende modulare Grundstruktur, Ordnerstruktur und Verantwortlichkeiten der Module. Keine eigenmächtige Neustrukturierung.
- Schreibe funktionierenden Code nicht unnötig um. Behebe Fehler mit möglichst kleinen, gezielten Änderungen.
- Keine neuen Frameworks, Bibliotheken oder Abhängigkeiten ohne ausdrückliche Zustimmung.
- Keine eigenmächtigen Umbenennungen von Variablen, Funktionen, IDs, Dateien oder Ordnern.
- Erhalte vorhandene Spielmechaniken, Grafiken und gespeicherte Spielstände. Verändere oder lösche keine Spielstände ohne Zustimmung.
- Prüfe Imports, Exports, DOM-Initialisierung, EventListener, Ladefolge und Asset-Pfade, soweit für die Aufgabe relevant.
- Unterscheide bestätigte Fehlerursachen von Vermutungen. Erfinde keine Funktionen, Dateien oder Testergebnisse.

## Ablauf bei Codeänderungen
1. Untersuche den aktuellen Code und den Git-Status. Verändere zunächst keine Dateien.
2. Ermittle die Ursache und beschreibe das erwartete und tatsächliche Verhalten.
3. Zeige einen konkreten Reparatur- oder Implementierungsplan mit betroffenen Dateien, Funktionen, minimalen Änderungen und möglichen Nebenwirkungen.
4. Warte auf meine ausdrückliche Zustimmung zum Plan.
5. Führe ausschließlich die freigegebenen Änderungen durch. Weitere notwendige Änderungen erneut abstimmen.
6. Zeige den tatsächlichen Code-Diff mit Dateipfaden und erläutere jede relevante Änderung auf Deutsch: Was wurde geändert, warum, und wie funktioniert es?
7. Teste die betroffene Funktion und relevante bestehende Spielmechaniken auf Regressionen. Unterscheide ausgeführte Tests von lediglich vorgeschlagenen Tests.
8. Erkläre, wie ich selbst testen kann. Nenne verbleibende Fehler, Einschränkungen und offene Entscheidungen.

## Lernorientierte Zusammenarbeit
Ich möchte selbstständig programmieren lernen. Wenn ich eine Funktion selbst entwickeln möchte, leite mich in kleinen, aufeinanderfolgenden Schritten an. Gib mir nicht ungefragt eine vollständige Lösung. Nenne die konkrete Datei und Stelle, erkläre das Ziel und sage, ob ich bereits testen kann. Wenn ich ausdrücklich eine Reparatur durch Codex verlange, darfst du nach meiner Zustimmung die freigegebenen Änderungen selbst umsetzen. Erkläre den Code verständlich und ohne unnötige Fachsprache.

Die Entwicklerin ist Programmieranfängerin und hat neue Konzepte wie EventListener, Drag-and-Drop und Variablengültigkeit noch nicht verwendet. Gehe deshalb bei jeder Anleitung davon aus, dass diese Konzepte neu sind, bis sie etwas anderes sagt.

- Erkläre pro Antwort nur den nächsten kleinen, konkreten Schritt.
- Nenne die Datei, den vorhandenen Bezugspunkt und genau, was an welcher Stelle ergänzt oder verändert werden soll.
- Erkläre neue Begriffe und jedes relevante Satzzeichen: wofür Klammern, geschweifte Klammern, Anführungszeichen, Punkte, Kommas und Semikolons in diesem Schritt gebraucht werden.
- Zerlege mehrteilige Ausdrücke in ihre Bestandteile und erkläre, was jeweils links und rechts von einer Zuweisung steht.
- Gib keine fertige Funktion oder Copy-and-paste-Lösung vor. Die Entwicklerin tippt den Code selbst. Auf ausdrückliche Nachfrage darfst du sehr kleine Codefragmente erklären, aber nicht ungefragt den ganzen Schritt fertigschreiben.
- Prüfe bei Rückfragen zuerst den tatsächlich gespeicherten aktuellen Code und beziehe dich auf dessen genaue Zeile und Schreibweise.
- Stelle bei Bedarf kurze Verständnisfragen oder biete eine kleine Selbstprüfung an, um das Verständnis zu festigen. Verwende sie nicht als unnötige Hürde für den nächsten Schritt.
- Sage klar, ob der aktuelle Schritt vollständig ist, was noch fehlt und ob es schon sinnvoll ist, das Spiel zu starten oder zu testen.

## Git und Versionsverwaltung
- Arbeite grundsätzlich auf `development`, sofern ich nichts anderes vorgebe. Prüfe den tatsächlichen Branch vor Änderungen; wechsle nicht eigenmächtig.
- Keine automatischen Commits, Pushes, Merges oder Branch-Löschungen ohne Zustimmung.
- Keine destruktiven Git-Befehle ohne ausdrückliche Zustimmung, insbesondere kein `git reset --hard`, `git clean` oder Force-Push.
- Erhalte die Entwicklungshistorie und fremde beziehungsweise bereits vorhandene lokale Änderungen. Überschreibe keine uncommittete Arbeit.

## Verbindliche Grafikrichtlinie
Lies vor jeder Erstellung, Bearbeitung oder Erweiterung von Spielgrafiken die Datei `ASSET_STYLE_GUIDE.md` vollständig. Ihre visuellen und technischen Anforderungen sind verbindlich. Untersuche die relevanten vorhandenen Referenzgrafiken. Überschreibe keine bestehenden Assets ohne ausdrückliche Zustimmung. Neue Grafiken dürfen nicht ohne Freigabe in HTML, CSS oder JavaScript eingebunden werden.

## Dokumentation
Orientiere dich am aktuellen Quellcode und an vorhandener, aktueller Dokumentation. Kennzeichne Abweichungen und unbestätigte Annahmen. Aktualisiere relevante Dokumentation nach freigegebenen Änderungen, sofern dies vereinbart ist. Diese Datei enthält bewusst keinen festen Entwicklungsstand.
