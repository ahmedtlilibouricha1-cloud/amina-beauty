/**
 * Tunisia's 24 governorates. Delegation suggestions use Open Admin Data (CC-BY-4.0).
 */
import type { Locale } from "./i18n";
export type Wilaya = { code: number; fr: string; ar: string };
const RAW: ReadonlyArray<readonly [number, string, string]> = [
  [1, "Tunis", "تونس"],
  [2, "Ariana", "أريانة"],
  [3, "Ben Arous", "بن عروس"],
  [4, "Manouba", "منوبة"],
  [5, "Nabeul", "نابل"],
  [6, "Zaghouan", "زغوان"],
  [7, "Bizerte", "بنزرت"],
  [8, "Béja", "باجة"],
  [9, "Jendouba", "جندوبة"],
  [10, "Le Kef", "الكاف"],
  [11, "Siliana", "سليانـــة"],
  [12, "Sousse", "سوسة"],
  [13, "Monastir", "المنستير"],
  [14, "Mahdia", "المهدية"],
  [15, "Sfax", "صفاقس"],
  [16, "Kairouan", "القيروان"],
  [17, "Kasserine", "القصرين"],
  [18, "Sidi Bouzid", "سيدي بوزيد"],
  [19, "Gabès", "قابس"],
  [20, "Médenine", "مدنين"],
  [21, "Tataouine", "تطاوين"],
  [22, "Gafsa", "قفصة"],
  [23, "Tozeur", "توزر"],
  [24, "Kebili", "قبلي"],
];
export const WILAYAS: readonly Wilaya[] = RAW.map(([code, fr, ar]) => ({ code, fr, ar }));
const BY_NAME = new Map<string, Wilaya>();
for (const w of WILAYAS) {
  BY_NAME.set(w.fr.toLowerCase(), w);
  BY_NAME.set(w.ar, w);
  BY_NAME.set(w.fr.toLowerCase().replace(/['’\s-]/g, ""), w);
}
function wilayaByName(name: string | null | undefined): Wilaya | undefined {
  if (!name) return undefined;
  const direct = BY_NAME.get(name) ?? BY_NAME.get(name.toLowerCase());
  if (direct) return direct;
  return BY_NAME.get(name.toLowerCase().replace(/['’\s-]/g, ""));
}
export function wilayaLabel(name: string | null | undefined, locale: Locale): string {
  const w = wilayaByName(name);
  if (!w) return name ?? "";
  return locale === "ar" ? w.ar : w.fr;
}
export function carrierWilaya(name: string): string { return name; }
