/**
 * Anbindung an Darshyne's Automation Suite (DAS · Core, Modul-ID "dnd5e-combat").
 *
 * Ist in den SL-Einstellungen „Regeln: DAS“ gewählt und DAS · Core aktiv, laufen die Standardaktionen
 * über die DAS-eigenen Aktions-Gegenstände (DAS rechnet Licht, Sicht, Furtivität usw. selbst aus).
 * Außerdem liefert DAS die Belichtung des Tokens für den Licht-Punkt im Portrait.
 */
import { setting } from "./const.js";

export const DAS_ID = "dnd5e-combat";

/** DAS · Core installiert, aktiv und nicht im Standby (z. B. wegen Midi-QOL)? */
export function dasAvailable() {
  const mod = game.modules.get(DAS_ID);
  return !!(mod?.active && mod.api?.active);
}

/** Soll das HUD die DAS-Regeln benutzen? („auto“ = sobald DAS aktiv ist, „das“ = DAS, „hud“ = nie) */
export function useDas() {
  const src = setting("ruleSource") ?? "auto";
  return src !== "hud" && dasAvailable();
}

/** Benutzen über DAS (wie die DAS-Aktionsleiste: prüft z. B. Antimagie), sonst normal über dnd5e. */
export function dasUse(subject, usage = {}, dialog = {}, message = {}) {
  const fn = useDas() ? api()?.antimagic?.use : null;
  if (typeof fn === "function") return fn(subject, usage, dialog, message);
  return subject.use(usage, dialog, message);
}

/* ---------- Furtivität ---------- */

export function dasSneaking(token) {
  if (!useDas() || !token) return null;
  const fn = api()?.sneak?.is;
  try { return typeof fn === "function" ? !!fn(token) : null; } catch { return null; }
}

/* ---------- Klettern (Wand, Decke) ---------- */

/** Klettern-Zustand laut DAS oder null. */
export function dasClimbState(token) {
  if (!useDas() || !token) return null;
  const fn = api()?.climb?.state;
  try { return typeof fn === "function" ? fn(token) ?? null : null; } catch { return null; }
}

/** Soll der Kletter-Knopf erscheinen? (Wand/Decke in Reichweite oder schon am Klettern) */
export function dasClimbShown(state) {
  return !!state && !!(state.climbing || state.canClimb || state.canRun || state.canCeiling || state.canDown || state.canDrop);
}

/** Die Kletter-Möglichkeiten (wie im DAS-Menü): [{ icon, label, run }] */
export function dasClimbEntries(token) {
  if (!useDas() || !token) return [];
  const fn = api()?.climb?.entries;
  try { return typeof fn === "function" ? fn(token) ?? [] : []; } catch { return []; }
}

/* ---------- Nicht-tödliche Angriffe ---------- */

/** true/false, oder null wenn DAS das nicht anbietet. */
export function dasNonLethal(actor) {
  if (!useDas() || !actor) return null;
  const fn = api()?.nonLethal?.get;
  try { return typeof fn === "function" ? !!fn(actor) : null; } catch { return null; }
}

export async function dasSetNonLethal(actor, on) {
  const fn = useDas() ? api()?.nonLethal?.set : null;
  if (typeof fn === "function") return fn(actor, on);
  return null;
}

function api() {
  return game.modules.get(DAS_ID)?.api ?? null;
}

/** Ist dieser Gegenstand eine DAS-Standardaktion (Spurten, Verstecken …)? Diese zeigt das HUD nicht doppelt. */
export function isDasBasicItem(item) {
  try {
    return !!item?.getFlag?.(DAS_ID, "basicAction");
  } catch {
    return false;
  }
}

/** Belichtung am Token laut DAS: { key: bright|dim|dark|magical, icon, name, tooltip, enabled } oder null. */
export function dasLight(token) {
  if (!dasAvailable()) return null;
  const fn = api()?.light ?? api()?.ui?.light;
  if (typeof fn !== "function") return null;
  try {
    return fn(token) ?? null;
  } catch {
    return null;
  }
}

/**
 * Standardaktion über DAS ausführen.
 * 1. Hat der Akteur den passenden DAS-Aktions-Gegenstand, wird dessen Aktivität benutzt (DAS übernimmt alles).
 * 2. Sonst: Spurten/Rückzug/Ausweichen über api.basics.take, Verstecken über api.sneak.toggle.
 * @returns {Promise<boolean>} true, wenn DAS die Aktion übernommen hat
 */
/** Der DAS-Aktions-Gegenstand eines Akteurs (Flag dnd5e-combat.basicAction). */
function basicItemOf(actor, kind) {
  return actor.items.find((i) => i.getFlag?.(DAS_ID, "basicAction") === kind) ?? null;
}

/**
 * Fehlt der DAS-Eintrag (älterer Akteur, NSC): als SL über DAS nachreichen (api.basics.give).
 * Für Spieler geht das nicht – dann greifen api.basics.take bzw. die HUD-Regeln.
 * (Ein nur kurz gebauter Eintrag würde von DAS nicht erkannt, deshalb kein solcher Behelf.)
 */
async function provideBasicItem(actor, token, kind) {
  const a = api();
  try {
    if (game.user.isGM && token && typeof a?.basics?.give === "function") {
      await a.basics.give(token);
      return basicItemOf(actor, kind);
    }
  } catch (err) {
    console.warn(`ascandir-combat-hud | DAS-Aktion „${kind}“ konnte nicht bereitgestellt werden`, err);
  }
  return null;
}

export async function dasBasicAction(actor, token, kind, event) {
  if (!useDas() || !actor) return false;
  const a = api();
  const inCombat = !!(game.combat?.started && token && game.combat.combatants.some((c) => c.tokenId === token.id));
  try {
    // Verstecken außerhalb des Kampfes: die Furtivität von DAS (wie der Schleichen-Knopf der DAS-Leiste)
    if (kind === "hide" && token && !inCombat && typeof a?.sneak?.toggle === "function") {
      const res = await a.sneak.toggle(token);
      if (res?.reason && !res.hidden) ui.notifications.info(String(res.reason));
      return true;
    }
    // Suchen mit „DAS · Loot & Trade“: genau wie „Search the surroundings“ im Token-Menü (Ansage, Such-Balken, Würfe,
    // versteckte Objekte, Fallen, Geheimtüren). Loot nutzt dabei selbst die Suchen-Aktion von DAS · Core.
    if (kind === "search" && token) {
      const loot = game.modules.get("darsh-loot");
      if (loot?.active && typeof loot.api?.search === "function") {
        console.info("ascandir-combat-hud | Standardaktion „search“ über DAS · Loot & Trade (Search the surroundings)");
        await loot.api.search(token.document ?? token);
        return true;
      }
    }
    // Wie die DAS-Aktionsleiste: den DAS-Aktions-Gegenstand des Akteurs benutzen. DAS hängt seine Regeln an genau diese
    // Benutzung (z. B. Suchen: Wahrnehmung gegen versteckte Kreaturen, Fallen, Geheimtüren über „Darsh Loot“ …).
    // Echter DAS-Eintrag am Akteur? Sonst für Spurten/Rückzug/Ausweichen direkt über das DAS-Budget (api.basics.take) –
    // ein nur kurz gebauter Eintrag würde von DAS nicht erkannt (Rückzug ohne Wirkung → Gelegenheitsangriffe).
    let item = basicItemOf(actor, kind);
    if (!item && ["dash", "disengage", "dodge"].includes(kind) && typeof a?.basics?.take === "function") {
      if (game.user.isGM && token && typeof a?.basics?.give === "function") {
        try { await a.basics.give(token); } catch { /* ignorieren */ }
        item = basicItemOf(actor, kind);
      }
      if (!item) {
        const ok = await a.basics.take(actor, kind);
        console.info(`ascandir-combat-hud | Standardaktion „${kind}“ über das DAS-Budget: ${ok ? "ok" : "abgelehnt"}`);
        if (ok) return true;
        if (game.combat?.started) {
          ui.notifications.warn(game.i18n.format("ACH.Das.BasicRefused", { action: game.i18n.localize(`ACH.Basic.${kind}.Name`) }));
          return true;
        }
      }
    }
    item ??= await provideBasicItem(actor, token, kind);
    if (item) {
      const acts = item.system.activities;
      const activity = acts?.contents?.[0] ?? Array.from(acts?.values?.() ?? [])[0] ?? null;
      console.info(`ascandir-combat-hud | Standardaktion „${kind}“ über DAS: ${item.name}`);
      await dasUse(activity ?? item, { event });
      return true;
    }
    if (["dash", "disengage", "dodge"].includes(kind) && typeof a?.basics?.take === "function") {
      if (await a.basics.take(actor, kind)) return true;
    }
    if (kind === "hide" && token && typeof a?.sneak?.set === "function") {
      await a.sneak.set(token, true);
      return true;
    }
  } catch (err) {
    console.warn("ascandir-combat-hud | DAS-Aktion fehlgeschlagen, nutze HUD-Regeln", err);
  }
  return false;
}
