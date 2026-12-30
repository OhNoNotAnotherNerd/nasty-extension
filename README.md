<div align="center">

<img src="docs/logo.svg" width="130" alt="An ant with a bee's behind inside a dashed honeycomb">

# NASTY

**Not Another Screenshot & Tab Yanker**

The two entries Chrome forgot to put in its right-click menu.

[**Download**](https://github.com/OhNoNotAnotherNerd/yants-extension/releases/latest) · [English](#english) · [Deutsch](#deutsch)

</div>

---

## English

Firefox has had both of these for years. Chrome has not. So:

| Right-click on… | …and you get |
| --- | --- |
| **a page** | **Take Screenshot**: click an area, copy or save it, done. |
| **a tab** | **Reopen Closed Tab**: no more hunting for an empty spot in a tab bar that has none left. |

![Selecting an area with NASTY](docs/selection.png)

### Screenshots

- highlights the area under your mouse, which is usually the right one
- if not: drag your own, move it, pull the corners
- visible area or the full page
- copy it or save it as PNG

| Key | What it does |
| --- | --- |
| `Ctrl+Shift+S` | start (`Cmd+Shift+S` on a Mac) |
| Arrow keys | move the selection by one pixel, with `Shift` by ten |
| `Ctrl+C` | copy |
| `Enter` | save |
| `Esc` | cancel |

### Closed tabs

Right-click any tab and pick **Reopen Closed Tab**. Do it again to go back further. If the last thing you closed was a whole window, the whole window comes back. This one needs Chrome 150 or newer, because older versions don't let extensions into the tab menu.

### Install

1. Download the zip from the [latest release](https://github.com/OhNoNotAnotherNerd/yants-extension/releases/latest) and unpack it somewhere it can stay.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and pick the unpacked folder.

Prefer git? Clone the repo and pick the `extension` folder instead.

### What it can't do

- Take screenshots of Chrome's own pages or the Web Store. Google locks those.
- Capture everything inside a box with its own scrollbar. You get what you see.
- Magic. A full page is scrolled and stitched together, and Chrome only allows two captures per second. Long pages take a moment.

### Privacy

No account, no cloud, no tracking. Pictures go to your downloads or your clipboard and nowhere else. NASTY only touches a page once you start a screenshot there, and it only asks Chrome to bring back the last closed tab. It doesn't read your list of closed tabs.

### Why is there an ant in the honeycomb?

The dashed line around a selection is called "marching ants". But the project belongs to [nerdhive](https://nerdhive.org), and that's where bees live. She hopes nobody notices.

The ant is also why this was called YANTS before it learned the tab trick. The repo still is.

---

## Deutsch

Firefox kann beides seit Jahren, Chrome nicht. Also:

| Rechtsklick auf… | …und du bekommst |
| --- | --- |
| **eine Seite** | **Bildschirmfoto aufnehmen**: Bereich anklicken, kopieren oder speichern, fertig. |
| **einen Tab** | **Geschlossenen Tab wiederherstellen**: ohne in einer vollen Tableiste nach einer freien Stelle zu suchen. |

![NASTY bei der Arbeit](docs/auswahl.png)

### Bildschirmfotos

- markiert den Bereich unter der Maus, meistens ist es der richtige
- wenn nicht: selbst aufziehen, verschieben, an den Ecken ziehen
- sichtbarer Bereich oder ganze Seite
- kopieren oder als PNG speichern

| Taste | Was sie macht |
| --- | --- |
| `Strg+Umschalt+S` | starten (`Cmd+Umschalt+S` am Mac) |
| Pfeiltasten | Auswahl um einen Pixel verschieben, mit `Umschalt` um zehn |
| `Strg+C` | kopieren |
| `Enter` | speichern |
| `Esc` | abbrechen |

### Geschlossene Tabs

Rechtsklick auf irgendeinen Tab, dann **Geschlossenen Tab wiederherstellen**. Nochmal geht weiter zurück. War das Letzte ein ganzes Fenster, kommt das ganze Fenster wieder. Dafür brauchst du Chrome 150 oder neuer, vorher kommen Erweiterungen nicht ins Tab-Menü.

### Installieren

1. Die Zip aus dem [neuesten Release](https://github.com/OhNoNotAnotherNerd/yants-extension/releases/latest) laden und dort entpacken, wo der Ordner bleiben kann.
2. `chrome://extensions` öffnen und den **Entwicklermodus** einschalten.
3. Auf **Entpackte Erweiterung laden** klicken und den entpackten Ordner auswählen.

Lieber mit Git? Repo klonen und stattdessen den Ordner `extension` auswählen.

### Was es nicht kann

- Chrome-eigene Seiten und den Web Store fotografieren, die sperrt Google.
- Boxen mit eigenem Scrollbalken komplett aufnehmen. Drauf ist, was man sieht.
- Zaubern: Für die ganze Seite wird gescrollt und zusammengeklebt, und Chrome erlaubt nur zwei Aufnahmen pro Sekunde. Lange Seiten dauern.

### Daten

Kein Konto, keine Cloud, kein Tracking. Die Bilder landen in deinen Downloads oder in der Zwischenablage, sonst nirgends. Auf eine Seite greift NASTY erst zu, wenn du dort ein Bildschirmfoto startest. Und Chrome wird nur gebeten, den letzten geschlossenen Tab zurückzuholen. Die Liste deiner geschlossenen Tabs liest NASTY nicht.

### Warum ist da eine Ameise in der Wabe?

Die gestrichelte Linie um eine Auswahl heißt „marching ants“. Das Projekt gehört aber zu [nerdhive](https://nerdhive.org), und da wohnen Bienen. Sie hofft, dass es keiner merkt.

Wegen der Ameise hieß das Ganze auch YANTS, bevor es den Trick mit den Tabs gelernt hat. Das Repo heißt immer noch so.
