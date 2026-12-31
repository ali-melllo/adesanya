import { Tag } from "lucide-react";

const title = (id: string) => id.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/** Categories made in the admin panel get a generated name and icon instead of crashing. */
export function openRecord<T extends object>(known: T, make: (id: string) => unknown = (id) => ({ id, label: title(id), Icon: Tag })): T {
  return new Proxy(known, {
    get: (t, k) => (typeof k === "string" && !(k in t) ? make(k) : Reflect.get(t, k)),
    has: (t, k) => typeof k === "string" || Reflect.has(t, k),
  });
}
