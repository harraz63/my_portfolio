import { Lock, QrCode, ShoppingCart } from "lucide-react";
import type { Locale } from "@/i18n/config";

const text = {
  en: {
    caption: "Two orders arrive together. Each one locks a different sticker.",
    orderA: "Order A",
    orderB: "Order B",
    lockedA: "Locked by A",
    lockedB: "Locked by B",
    available: "Available",
  },
  ar: {
    caption: "يصل طلبان معًا، ويقفل كل منهما ملصقًا مختلفًا.",
    orderA: "الطلب A",
    orderB: "الطلب B",
    lockedA: "مقفل بواسطة A",
    lockedB: "مقفل بواسطة B",
    available: "متاح",
  },
};

/** A schematic of FOR UPDATE SKIP LOCKED allocating QR stickers. */
export function StickerAllocation({ locale }: { locale: Locale }) {
  const t = text[locale];
  const rows = [
    { id: "QR-1041", owner: "A", note: t.lockedA },
    { id: "QR-1042", owner: "B", note: t.lockedB },
    { id: "QR-1043", owner: null, note: t.available },
    { id: "QR-1044", owner: null, note: t.available },
  ];
  return (
    <figure className="rounded-2xl border border-line bg-panel p-5 shadow-xl shadow-black/5 sm:p-7">
      <div className="mb-5 flex flex-wrap gap-3">
        {[t.orderA, t.orderB].map((order, index) => (
          <span
            key={order}
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold ${
              index === 0 ? "bg-accent text-white" : "bg-[#3553a5] text-white"
            }`}
          >
            <ShoppingCart size={16} aria-hidden />
            {order}
          </span>
        ))}
      </div>
      <ol className="grid gap-2.5 font-mono text-sm">
        {rows.map(({ id, owner, note }) => (
          <li
            key={id}
            className={`flex flex-wrap items-center gap-2 rounded-lg border px-3 py-3 sm:gap-3 ${
              owner === "A"
                ? "border-accent/50 bg-accent/10"
                : owner === "B"
                  ? "border-[#3553a5]/50 bg-[#3553a5]/10"
                  : "border-line bg-paper text-muted"
            }`}
          >
            <QrCode size={18} aria-hidden className="shrink-0" />
            <span
              dir="ltr"
              className="shrink-0 font-semibold whitespace-nowrap"
            >
              {id}
            </span>
            <span className="ms-auto flex items-center gap-1.5 text-end font-sans text-xs sm:text-sm">
              {owner && <Lock size={14} aria-hidden className="shrink-0" />}
              {note}
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-muted">
        {t.caption}{" "}
        <code dir="ltr" className="font-mono text-ink">
          FOR UPDATE SKIP LOCKED
        </code>
      </figcaption>
    </figure>
  );
}
