# Ascandir - Combat HUD

Ein eigenes Kampf-HUD für Foundry VTT (v14, dnd5e 6.x) im rustikalen Fantasy-Look. Der Aufbau orientiert sich am bekannten Argon-HUD. Das Modul ist aber komplett eigenständig und braucht Argon nicht.

Mit Anbindung an **Ascandir - DnD5e Mounting**: Sitzt ein Charakter auf, zeigt das HUD die Werte des Reittiers und einen eigenen Bereich **Reittier** mit dessen Aktionen.

## Installation

In Foundry unter **Add-on Modules → Install Module** diese Manifest-URL eintragen:

```
https://github.com/Ascandir/Ascandir---Combat-HUD/releases/latest/download/module.json
```

Falls Argon noch aktiv ist, solltest du es deaktivieren, sonst liegen zwei HUDs übereinander.

## Öffnen

- Links in der Token-Leiste auf den **Schild** klicken. Oder unter **Steuerung konfigurieren** eine Taste für „Kampf-HUD ein-/ausblenden“ festlegen.
- Bei Kampfbeginn und wenn dein Charakter am Zug ist, öffnet es sich automatisch. Das lässt sich in den Einstellungen abschalten.
- Optional öffnet es sich schon beim Auswählen eines Tokens.

## Aufbau

**Portrait (links)**
- Bild, Name, Stufe/Klasse bzw. HG/Kreaturtyp sowie TP (inkl. temporärer), RK und Zauber-SG.
- Aktive Zustände (Bloodied, Liegend, Vergiftet …) reihen sich oben rechts von rechts nach links auf. Zustände des Reittiers stehen klein neben seinem Namen.
- Bei 0 TP erscheinen die Todesrettungswürfe. Ein Klick auf den Totenkopf würfelt.
- Ein Klick aufs Bild öffnet den Charakterbogen.
- Darüber liegt die Leiste **Rettungswürfe / Fertigkeiten / Werkzeuge**. Ein Klick klappt die Liste auf, und ein Klick auf einen Wert würfelt.

**Bewegung**: Zeigt die verbleibende Bewegung im aktuellen Zug als Felder. Mit „Spurten“ kommen orangefarbene Felder dazu.

**Bereiche**: Aktion · Bonusaktion · *Reittier* · Reaktion · Spezial (bei NSCs zusätzlich Legendär/Hort/Mythisch)
- **Waffe** aus dem aktiven Waffenset (Haupthand in Aktion, Nebenhand in Bonusaktion, Nahkampfwaffe als Gelegenheitsangriff in Reaktion).
- **Zauber wirken**: nach Grad sortiert, mit Zauberplätzen als Rauten.
- **Merkmal nutzen** / **Gegenstand nutzen** / **Waffen**.
- Merkmale mit Ladungen (z. B. Kanalisieren) liegen als kleine Kacheln direkt im Bereich.
- **Improvisierte Waffe** (Standardaktionen): etwas werfen oder damit zuschlagen. Mit DAS über dessen Aktion (der SL entscheidet, DAS legt die Waffe an); ohne DAS fragt das HUD nach Gegenstand und Nah/Wurf und würfelt 1d20 + Stärke (Übung nur mit Kneipenschläger) und 1d4 + Stärke.
- **Weitere Fähigkeiten** (im Bereich Spezial): Fähigkeiten ohne feste Aktionsart wie Hinterhältiger Angriff, Göttlicher Schlag, Betäubender Schlag, Metamagie oder Arkane Erholung.
- **Zusätzlicher Angriff / Mehrfachangriff**: Die Aktion bleibt frei, bis alle Angriffe der Angriffsaktion gemacht sind (Banner zeigt z. B. „1/2“). Erkannt werden Zusätzlicher Angriff, Zwei/Drei zusätzliche Angriffe, Durstige Klinge und NSC-Mehrfachangriff.
- **Tatendrang**: Nach dem Einsatz wird „Aktion“ wieder frei bzw. zeigt „+1“.
- **Standardaktionen** (Verstecken würfelt Heimlichkeit und gibt den Zustand Versteckt – mit aktivierten SG nur bei Erfolg, Ausweichen gibt Ausweichend bis zum eigenen nächsten Zug): Spurten, Rückzug, Ausweichen, Helfen, Verstecken, Vorbereiten, Suchen, Untersuchen, Beeinflussen, Benutzen.
- Linksklick nutzt die Aktion, Rechtsklick öffnet den Gegenstand. Mit gedrückter Umschalttaste bleibt das Ausklapp-Fenster offen.
- Im Kampf wird ein Bereich nach der Nutzung ausgegraut, bis du wieder dran bist. Ein Klick auf das Banner setzt ihn von Hand zurück.
- Beim Überfahren erscheint ein Pergament-Tooltip. Die Reichweite wird als Ring um den Token angezeigt.

**Ressourcen** (senkrechte Leiste am Portraitrand, zur Aktionsseite hin): Zauberplätze je Grad als rote Edelsteine (Paktmagie violett) und Ressourcen-Pools, aus denen mehrere Fähigkeiten schöpfen: Ki-/Fokuspunkte (blaues Yin-Yang), Göttliche Macht (Sonne), Zaubereipunkte (Stern), Überlegenheitswürfel (Würfel), Psionische Energie (Gehirn). Es erscheint nur, was der Charakter hat. Einzelne Fähigkeiten wie Tatendrang oder Kampfrausch zeigen ihre Ladungen an der eigenen Kachel. Abschaltbar in den Einstellungen.

**Waffensets I–III** (zwischen Portrait und Würfe-Leiste): Waffe aus dem Charakterbogen auf ein Feld ziehen, Rechtsklick leert es. Beim Wechsel wird automatisch an- bzw. abgelegt.

**Lampen-Knopf** (über dem Rast-Knopf, nur wenn der Charakter eine Lichtquelle mit Effekt hat): schaltet Laterne, Lampe, Fackel usw. an und aus – derselbe Schalter wie bei den Effekten im Charakterbogen. Bei mehreren Lichtquellen öffnet sich eine Auswahl.

**Rast-Knopf über der Bewegung** (außerhalb des Kampfes): öffnet ein Menü mit Kurzer und Langer Rast. Initiative würfelst du in der Würfe-Liste (zwischen Attributen und Werkzeugen), den Charakterbogen öffnet ein Klick aufs Portrait.

**Zustände**: Rechtsklick auf ein Zustandssymbol entfernt den Zustand.

**Zug beenden** erscheint am Ende der Leiste, wenn du dran bist. Mit dem kleinen Pfeil lässt sich das HUD einklappen.

## Einstellungen

**Für jeden Spieler** (Moduleinstellungen, „Client“):
- Design, automatische Skalierung, Größe, Tooltip-Größe
- Portrait rechts (alles gespiegelt), frei verschieben (Griff zum Ziehen, Position wird gespeichert), Abstand zum Rand/unten
- Beim Auswählen öffnen, im Kampf automatisch öffnen, Makroleiste/Spielerliste ausblenden
- Ausblenden, wenn ungenutzt (Wartezeit und Deckkraft einstellbar)
- Tooltips, Reichweitenring
- Standardaktionen, Merkmale mit Ladungen direkt im Bereich, paarweise stapeln, leere Bereiche zeigen, Makro-Bereich

**Für die Spielleitung** („Welt“):
- Aktivitäten einzeln anzeigen (nie / nur Waffen / immer)
- Nur vorbereitete Zauber, Waffensets ausrüsten
- Rucksack im Kampf gesperrt (Standard an): im Kampf nichts aus Rucksack, Sack, Truhe oder Nimmervollem Beutel; Beutel, Köcher, Gürtel bleiben griffbereit. Mit InventoryDoll entscheidet der Kampf-Schalter des SL am Behälter.
- Bewegung zählen, Aktionen als verbraucht markieren
- Reittier-Bereich anzeigen
- SG für Standardaktionen (standardmäßig aus) mit eigenem SG für Verstecken, Suchen und Untersuchen
- Todesrettungswürfe im HUD: für Spieler zeigen / nur Würfel-Knopf / gar nicht (der SL sieht immer alles)

## Reittier (mit „Ascandir - DnD5e Mounting“)

Sobald dein Charakter aufgesessen ist:
- Das Portrait zeigt weiter das Bild aus dem Charakterbogen. Die Infos des Reiters rutschen nach oben, darunter stehen Name, TP, RK und Bewegungsrate des Reittiers.
- Nach der Bonusaktion erscheint der Bereich **Reittier** mit den Angriffen, Merkmalen und Zaubern des Reittiers sowie den Reittier-Aktionen Spurten, Rückzug und Ausweichen. Würfe laufen auf das Reittier.
- In der Würfe-Liste kann man zwischen Reiter und Reittier umschalten.
- Der Knopf **Absitzen** im Reittier-Bereich lässt dich absteigen.
- Gehört dir das Reittier nicht, ist der Bereich gesperrt (Schloss-Symbol). Der SL muss dir Besitzrechte am Reittier-Akteur geben.

## Darshyne's Automation Suite (DAS)

Ist **DAS · Core** aktiv, nutzt das HUD automatisch dessen Regeln (SL-Einstellung **„Regeln für Standardaktionen“**: Automatisch / HUD / DAS):
- Verstecken außerhalb des Kampfes nutzt die Furtivität von DAS (wie der Schleichen-Knopf der DAS-Leiste), im Kampf die DAS-Aktion „Verstecken“.
- Suchen: mit „DAS · Loot & Trade“ genau wie „Search the surroundings“ im Token-Menü (Such-Balken, Würfe, versteckte Objekte, Fallen, Geheimtüren), sonst die Suchen-Aktion von DAS · Core.
- Spurten, Rückzug, Ausweichen, Helfen und Vorbereiten laufen dann über die Aktions-Gegenstände von DAS. DAS rechnet Licht, Sicht und Furtivität selbst aus (z. B. ob man sich im hellen Licht überhaupt verstecken kann).
- Oben links im Portrait erscheint ein **Licht-Punkt**: Sonne (hell), Halbmond (dämmrig), Mond (dunkel), violett (magische Dunkelheit). Beim Überfahren erklärt DAS, was das bedeutet.
- **Klettern**: Steht der Token an einer Wand, erscheinen im Ordner „Standardaktionen“ die Klettermöglichkeiten von DAS (hochklettern, Decke, runter, loslassen).
- **Nicht-tödlich**: Ein Knopf rechts neben den Waffensets (über der Ressourcenleiste) schaltet nicht-tödliche Angriffe ein/aus (Faust = nicht-tödlich, Totenkopf = tödlich).
- Alle Aktionen laufen über DAS (inkl. Antimagie-Prüfung), die DAS-Aktions-Gegenstände tauchen nicht doppelt in „Merkmal nutzen“ auf.

Ohne aktives DAS gelten automatisch wieder die HUD-Regeln.

## Designs

Eingebaut: **Rustikal (Holz & Bronze)** und **Gotik & Pergament**. Die Auswahl findest du in den Moduleinstellungen. Rustikal nutzt für Überschriften die Schrift Cinzel (liegt im Modul, SIL Open Font License, siehe `styles/fonts/OFL-Cinzel.txt`) und für Beschriftungen Signika aus Foundry.

Andere Module (z. B. der Themer) können eigene Designs anmelden:

```js
Hooks.once("ascandir-combat-hud.registerThemes", (api) => {
  api.registerTheme({
    id: "mein-design",
    label: "Mein Design",
    vars: { "--ach-frame": "#c9a24a", "--ach-wood": "#1a1410" },
    css: ".ach-theme-mein-design .ach-panel-label { border-radius: 8px; }"
  });
});
```

Wichtige Variablen: `--ach-wood`, `--ach-wood-2`, `--ach-wood-hi` (Holz), `--ach-frame`, `--ach-frame-hi`, `--ach-frame-dark` (Rahmen), `--ach-parchment`, `--ach-parchment-2`, `--ach-ink` (Pergament), `--ach-text`, `--ach-text-dim`, `--ach-banner`, `--ach-banner-text`, `--ach-c-action`, `--ach-c-bonus`, `--ach-c-mount`, `--ach-c-reaction`, `--ach-c-special`, `--ach-hp`, `--ach-move`, `--ach-move-dash`, `--ach-tile` (Kachelgröße), `--ach-font-head`, `--ach-font-body`, `--ach-bg-panel`, `--ach-bg-paper` (komplette Hintergründe, auch Bilder per `url(...)`).

## Icons und Schriften

Die Icons für Standardaktionen, Kategorien und „Zug beenden“ stammen von [game-icons.net](https://game-icons.net) und stehen unter [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Autoren: Lorc, Delapouite, Skoll und Caro Asercion. Die Icons wurden nur eingefärbt (teilweise gespiegelt).

Die Schrift Cinzel (The Cinzel Project Authors) steht unter der SIL Open Font License 1.1.

