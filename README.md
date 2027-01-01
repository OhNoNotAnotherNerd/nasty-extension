<img src="docs/logo.svg" width="110" alt="An ant with a bee's behind inside a dashed honeycomb">

# NASTY

Not Another Screenshot & Tab Yanker. [Download](https://github.com/OhNoNotAnotherNerd/nasty-extension/releases/latest) · [Deutsch](#deutsch)

Firefox lets you take a screenshot by right-clicking a page and reopen a closed tab by right-clicking a tab. Chrome does neither. Most screenshot extensions open their own window first, where you get to click save again. That's a lot of effort for one picture, so here is another one.

![Selecting an area with NASTY](docs/selection.png)

## Screenshots

Right-click a page and choose "Take Screenshot". NASTY highlights whatever is under your mouse, and usually that's the part you wanted. If not, drag your own area and pull it into shape. The visible area and the full page work too. Then copy it or save it as PNG.

You can also start it from the toolbar icon or with `Ctrl+Shift+S`. `Esc` cancels, `Ctrl+C` copies, `Enter` saves, and the arrow keys nudge the selection pixel by pixel.

## Closed tabs

Right-click any tab and choose "Reopen Closed Tab". I have too many tabs open to go looking for an empty spot in the tab bar every time. If the last thing you closed was a window, you get the window back. Needs Chrome 150 or newer.

## Install

Download the zip from the [latest release](https://github.com/OhNoNotAnotherNerd/nasty-extension/releases/latest) and unpack it into a folder you won't delete. Open `chrome://extensions`, turn on developer mode, click "Load unpacked" and pick that folder.

If you clone the repo instead, pick the `extension` folder.

## What it can't do

- Scroll on Chrome's own pages and error pages. Extensions aren't allowed in there, so NASTY takes a picture and lets you select in a tab next door. You only get the part you can see.
- Boxes with their own scrollbar. You only get the part you can see.
- Long pages quickly. A full page is scrolled and stitched together, and Chrome only allows two captures per second.

## Data

None. Pictures end up in your downloads or your clipboard. NASTY can't touch a page until you start it there.

## Why is there an ant in the honeycomb?

The dashed line around a selection is called "marching ants". The project belongs to [nerdhive](https://nerdhive.org) though, and that's where bees live. She hopes nobody notices.

She started out as YANTS, Yet Another Nifty Tiny Screenshotter. Then she learned to yank back closed tabs, and that's just NASTY.

---

# Deutsch

In Firefox macht man ein Bildschirmfoto per Rechtsklick auf die Seite und holt einen geschlossenen Tab per Rechtsklick auf einen Tab zurück. Chrome kann beides nicht. Die Erweiterungen, die es für Bildschirmfotos gibt, machen erst mal ein eigenes Fenster auf, und da darf man dann nochmal auf Speichern drücken. Übelste Action für ein Bildschirmfoto. Also gibt es jetzt noch eine.

![NASTY bei der Arbeit](docs/auswahl.png)

## Bildschirmfotos

Rechtsklick auf die Seite, „Bildschirmfoto aufnehmen“. NASTY markiert den Bereich unter der Maus, meistens ist es der richtige. Wenn nicht, selbst aufziehen und zurechtschieben. Sichtbarer Bereich und ganze Seite gehen auch. Danach kopieren oder als PNG speichern.

Starten geht auch über das Symbol oder mit `Strg+Umschalt+S`. `Esc` bricht ab, `Strg+C` kopiert, `Enter` speichert. Mit den Pfeiltasten geht es pixelgenau.

## Geschlossene Tabs

Rechtsklick auf irgendeinen Tab, „Geschlossenen Tab wiederherstellen“. Ich hab zu viele Tabs offen, um jedes Mal eine leere Stelle in der Tableiste zu suchen. War das Letzte ein Fenster, kommt das Fenster zurück. Braucht Chrome 150 oder neuer.

## Installieren

Zip aus dem [neuesten Release](https://github.com/OhNoNotAnotherNerd/nasty-extension/releases/latest) laden und in einen Ordner entpacken, den du nicht wieder löschst. Dann `chrome://extensions` öffnen, Entwicklermodus an, „Entpackte Erweiterung laden“ und den Ordner auswählen.

Wer das Repo klont, nimmt den Ordner `extension`.

## Was es nicht kann

- Auf Chrome-eigenen Seiten und Fehlerseiten scrollen. Da darf keine Erweiterung rein, also macht NASTY ein Foto und lässt dich im Tab daneben auswählen. Drauf ist, was man sieht.
- Boxen mit eigenem Scrollbalken komplett aufnehmen. Drauf ist, was man sieht.
- Zaubern. Für die ganze Seite wird gescrollt und zusammengeklebt, und Chrome erlaubt nur zwei Aufnahmen pro Sekunde. Lange Seiten dauern.

## Daten

Keine. Die Bilder landen in deinen Downloads oder in der Zwischenablage. Auf eine Seite greift NASTY erst zu, wenn du es dort startest.

## Warum ist da eine Ameise in der Wabe?

Die gestrichelte Linie um eine Auswahl heißt „marching ants“. Das Projekt gehört aber zu [nerdhive](https://nerdhive.org), und da wohnen Bienen. Sie hofft, dass es keiner merkt.

Angefangen hat sie als YANTS, Yet Another Nifty Tiny Screenshotter. Dann hat sie gelernt, geschlossene Tabs zurückzuholen, und das ist einfach NASTY.
