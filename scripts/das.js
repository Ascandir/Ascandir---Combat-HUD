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

/** Soll das HUD die DAS-Regeln benutzen? (SL-Einstellung + DAS verfügbar) */
export function useDas() {
  return setting("ruleSource") === "das" && dasAvailable();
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
export async function dasBasicAction(actor, token, kind, event) {
  if (!useDas() || !actor) return false;
  const item = actor.items.find((i) => i.getFlag?.(DAS_ID, "basicAction") === kind);
  if (item) {
    const activity = item.system.activities?.contents?.[0] ?? Array.from(item.system.activities?.values?.() ?? [])[0];
    if (activity?.use) await activity.use({ event }, { event });
    else await item.use?.({ event });
    return true;
  }
  const a = api();
  try {
    if (["dash", "disengage", "dodge"].includes(kind) && typeof a?.basics?.take === "function") {
      const ok = await a.basics.take(actor, kind);
      if (ok) return true;
    }
    if (kind === "hide" && token && typeof a?.sneak?.toggle === "function") {
      await a.sneak.toggle(token);
      return true;
    }
  } catch (err) {
    console.warn("ascandir-combat-hud | DAS-Aktion fehlgeschlagen, nutze HUD-Regeln", err);
  }
  return false;
}
