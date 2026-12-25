import { cookies } from "next/headers";
import type { Lang } from "./catalog";

export type Theme = "light" | "dark";

export function getLang(): Lang {
  return cookies().get("lang")?.value === "mn" ? "mn" : "en";
}

/** Dark is the house style; the header toggle can switch to light. */
export function getTheme(): Theme {
  const v = cookies().get("theme")?.value;
  return v === "light" ? "light" : "dark";
}
