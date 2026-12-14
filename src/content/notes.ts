import type { Locale } from "@/i18n/config";

export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "code"; language: string; text: string };

export type Note = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  minutes: number;
  project: string;
  body: NoteBlock[];
};

const bookingSql = `BEGIN;

SELECT id
FROM   inventory_nights
WHERE  property_id = $1
  AND  night >= $2 AND night < $3
  AND  reservation_id IS NULL
ORDER BY night, id
FOR UPDATE;

-- Roll back unless every requested night was returned.
-- Bind only the IDs returned above to $5.

UPDATE inventory_nights
SET    reservation_id = $4
WHERE  id = ANY($5);

COMMIT;`;

const stickerSql = `WITH candidate AS (
  SELECT id
  FROM stickers
  WHERE status = 'available'
  ORDER BY id
  LIMIT 1
  FOR UPDATE SKIP LOCKED
)
UPDATE stickers AS s
SET status = 'reserved', order_id = $1
FROM candidate
WHERE s.id = candidate.id
RETURNING s.id;`;

const signatureCheck = `import { createHmac, timingSafeEqual } from "node:crypto";

function isValidCallback(fields: string[], received: string, secret: string) {
  if (typeof received !== "string" || !/^[a-f0-9]{128}$/i.test(received)) return false;
  const expected = createHmac("sha512", secret)
    .update(fields.join(""))
    .digest();
  return timingSafeEqual(expected, Buffer.from(received, "hex"));
}`;
const englishNotes: Note[] = [
  {
    slug: "preventing-double-bookings",
    title: "Preventing double bookings with PostgreSQL row locks",
    summary:
      "Two guests, one property, and a few milliseconds between them. How row locks and idempotency keys keep a booking system consistent.",
    date: "2026-12-14",
    minutes: 5,
    project: "mabeet",
    body: [
      {
        type: "p",
        text: "A booking system usually checks availability and then inserts a reservation. Run those two steps for two guests at the same moment and both checks can pass before either insert happens. The result is two confirmed bookings for one property.",
      },
      { type: "h2", text: "Why “check, then insert” fails" },
      {
        type: "p",
        text: "Under PostgreSQL’s default READ COMMITTED isolation, each statement sees the data that was committed when it started. Neither transaction has committed when the other one checks, so both read the same free inventory. Adding a check in application code doesn’t help: the gap between reading and writing is still there.",
      },
      { type: "h2", text: "Lock the rows you are about to change" },
      {
        type: "p",
        text: "SELECT … FOR UPDATE takes a row lock on the inventory rows the booking needs. A second transaction that asks for the same rows waits until the first one commits or rolls back, then rechecks the filter. Nights reserved by the first transaction no longer match. This example assumes one inventory row per property per night.",
      },
      {
        type: "code",
        language: "sql",
        text: bookingSql,
      },
      {
        type: "p",
        text: "Locking in a consistent order (for example, by night) reduces the risk of deadlocks when two bookings overlap. Every booking path must take locks in the same order.",
      },
      { type: "h2", text: "When waiting isn’t needed: SKIP LOCKED" },
      {
        type: "p",
        text: "Some inventory is interchangeable. On QR QAR, any free sticker will do, so a second order shouldn’t wait for the first. FOR UPDATE SKIP LOCKED returns rows that no other transaction holds, which lets concurrent orders take different stickers in parallel. The same pattern works as a lightweight job queue: each worker locks one pending job and the others skip it.",
      },
      {
        type: "code",
        language: "sql",
        text: stickerSql,
      },
      { type: "h2", text: "Retries need idempotency" },
      {
        type: "p",
        text: "Locks stop two different guests from taking the same night. They don’t stop the same guest from creating two bookings when a slow network makes the app retry. For that, the client sends an idempotency key with the request, and the server stores the key with the booking result in the same transaction. A unique constraint per customer and key lets the handler recognize a retry, compare the request with the original and return the saved result.",
      },
      { type: "h2", text: "Takeaways" },
      {
        type: "p",
        text: "Keep the availability check and the write in one transaction, lock the rows you depend on, use SKIP LOCKED when any free row is good enough, and make every booking request safe to repeat.",
      },
    ],
  },
  {
    slug: "verifying-payment-callbacks",
    title: "Verifying payment callbacks with HMAC signatures",
    summary:
      "A payment callback is just an HTTP request. Here is how I make sure it came from the provider, and that processing it twice is harmless.",
    date: "2026-12-14",
    minutes: 4,
    project: "call99",
    body: [
      {
        type: "p",
        text: "When a customer pays, the payment provider calls back your server to report the result. Anyone who knows the URL can send the same request, so the endpoint must not trust the body until it has proven where the request came from.",
      },
      { type: "h2", text: "Recompute the signature" },
      {
        type: "p",
        text: "Providers such as Paymob sign each callback with a secret shared only with your account. They document which fields go into the signature and in what order. The server concatenates those fields, computes the HMAC with the same secret, and compares it with the value the provider sent.",
      },
      {
        type: "code",
        language: "ts",
        text: signatureCheck,
      },
      {
        type: "p",
        text: "This example expects a hex-encoded SHA-512 signature and fields already normalized in the order the provider specifies. Validate the encoding before decoding. timingSafeEqual compares the two fixed-length digests in constant time. The handler also checks the signed order ID, currency and amount against the local order.",
      },
      { type: "h2", text: "Expect duplicates" },
      {
        type: "p",
        text: "Providers retry callbacks when they don’t get a quick success response, so the same notification can arrive more than once. The handler deduplicates events using a unique provider event ID or a stable key covering the transaction and event type and only moves a payment forward from an expected state, for example from pending to paid. A repeated callback finds the work already done and returns success without changing anything.",
      },
      { type: "h2", text: "Reply fast, work later" },
      {
        type: "p",
        text: "After verification, the handler commits the event, payment update and a record of pending work together before returning success. Slower follow-up work, such as notifications or provider payouts, runs in a BullMQ job with retries, so a temporary failure doesn’t make the provider resend the callback.",
      },
      { type: "h2", text: "Reconcile anyway" },
      {
        type: "p",
        text: "Callbacks can still be lost. A scheduled reconciliation job compares local payment records with the provider’s transaction list and flags any differences, including refunds made outside the app.",
      },
    ],
  },
];

type Translation = Pick<Note, "title" | "summary" | "body">;
const arabic: Record<string, Translation> = {
  "preventing-double-bookings": {
    title: "كيف نمنع الحجز المزدوج باستخدام أقفال الصفوف في PostgreSQL؟",
    summary:
      "ضيفان يحاولان حجز العقار نفسه في اللحظة نفسها. كيف نحافظ على صحة الحجز حتى لو أعاد أحدهما إرسال الطلب؟",
    body: [
      {
        type: "p",
        text: "عادةً ما يفحص نظام الحجز توافر العقار ثم يسجّل الحجز. إذا أرسل ضيفان طلبين متزامنين، فقد يجد كل منهما العقار متاحًا قبل أن يسجّل الآخر حجزه، وينتهي الأمر بتأكيد حجزين للعقار نفسه.",
      },
      { type: "h2", text: "لماذا لا يكفي التحقق قبل التسجيل؟" },
      {
        type: "p",
        text: "في مستوى العزل الافتراضي READ COMMITTED، يرى كل استعلام التغييرات التي اعتُمدت قبل بدايته. إذا لم تعتمد أي من المعاملتين تغييراتها بعد، فستقرأ كلتاهما التواريخ على أنها متاحة.",
      },
      { type: "h2", text: "قفل الليالي المطلوبة" },
      {
        type: "p",
        text: "نفترض أن لكل ليلة في كل عقار صفًا واحدًا. يقفل الاستعلام التالي صفوف الليالي المتاحة حتى تنتهي المعاملة. ينتظر الطلب الثاني ثم يعيد فحص الشرط، فتُستبعد الليالي التي حجزها الطلب الأول. إذا نقصت ليلة واحدة، نتراجع عن المعاملة كلها.",
      },
      { type: "code", language: "sql", text: bookingSql },
      {
        type: "p",
        text: "نقفل الصفوف بالترتيب نفسه في كل مسارات الحجز، حسب الليلة ثم معرّف الصف، لتقليل احتمال أن تنتظر كل معاملة قفلًا تحتفظ به الأخرى.",
      },
      { type: "h2", text: "متى يمكن تخطّي الصفوف المقفلة؟" },
      {
        type: "p",
        text: "في مشروع QR QAR يمكن تخصيص أي ملصق متاح. يتخطى الطلب الثاني الملصق الذي يقفله الطلب الأول باستخدام SKIP LOCKED. يختار الاستعلام ملصقًا ويخصّصه للطلب في خطوة واحدة، وإن لم يجد ملصقًا متاحًا فلا يعيد أي صف.",
      },
      { type: "code", language: "sql", text: stickerSql },
      { type: "h2", text: "ماذا لو تكرّر الطلب نفسه؟" },
      {
        type: "p",
        text: "قد ينقطع الاتصال بعد نجاح الحجز وقبل وصول الرد. لذلك يرسل العميل مفتاحًا ثابتًا لكل محاولة لإتمام الحجز نفسه. نحفظ المفتاح والنتيجة في المعاملة نفسها، ونفرض قيدًا يمنع تكرار المفتاح للعميل نفسه. عند إعادة المحاولة نقارن تفاصيل الطلب أولًا ثم نعيد النتيجة المحفوظة إذا تطابقت.",
      },
      { type: "h2", text: "الخلاصة" },
      {
        type: "p",
        text: "افحص التوافر وسجّل الحجز في معاملة واحدة. تخطَّ الصفوف المقفلة فقط إذا كان البديل مقبولًا، واحفظ نتيجة العملية لتتمكن من الرد على الطلبات المتكررة.",
      },
    ],
  },
  "verifying-payment-callbacks": {
    title: "التحقق من إشعارات الدفع باستخدام توقيع HMAC",
    summary:
      "كيف نتأكد من صحة إشعار الدفع ونتعامل مع تكرار وصوله دون تنفيذ العملية مرتين؟",
    body: [
      {
        type: "p",
        text: "عندما يدفع العميل، ترسل بوابة الدفع طلبًا إلى الخادم بالنتيجة. معرفة عنوان الاستقبال وحدها تكفي لإرسال طلب إليه، لذلك نتحقق من صحة الإشعار قبل تغيير حالة الدفع.",
      },
      { type: "h2", text: "حساب التوقيع ومقارنته" },
      {
        type: "p",
        text: "تحدّد بوابة الدفع الحقول التي تدخل في حساب التوقيع، وترتيبها وطريقة تمثيل قيمها. نجهّز القيم وفقًا لهذه القواعد، ثم نحسب التوقيع بالمفتاح المشترك ونقارنه بالتوقيع الوارد.",
      },
      { type: "code", language: "ts", text: signatureCheck },
      {
        type: "p",
        text: "يفترض المثال أن الحقول مرتبة وأن التوقيع يستخدم SHA-512. نتحقق من أن التوقيع يتكون من 128 خانة بالنظام الست عشري قبل فك ترميزه، ثم نقارن القيمتين في زمن ثابت باستخدام timingSafeEqual. ونتأكد أيضًا من تطابق رقم الطلب والمبلغ والعملة مع السجل المحلي.",
      },
      { type: "h2", text: "التعامل مع الإشعارات المتكررة" },
      {
        type: "p",
        text: "قد تعيد البوابة إرسال الإشعار إذا تأخّر الرد. نميّز كل حدث بمعرّف فريد من البوابة أو بمفتاح ثابت يجمع المعاملة ونوع الحدث. نسمح فقط بالانتقال المتوقع بين الحالات، مثل الانتقال من انتظار الدفع إلى نجاحه. إذا سبق تنفيذ الحدث نؤكد استلامه دون تكرار أثره.",
      },
      { type: "h2", text: "تأكيد الاستلام وتنفيذ المهام لاحقًا" },
      {
        type: "p",
        text: "نحفظ الحدث وتغيير حالة الدفع والمهام المطلوبة في معاملة واحدة قبل تأكيد النجاح. تُنفّذ المهام الأطول، مثل إرسال الإشعارات، في الخلفية باستخدام BullMQ مع إمكانية إعادة المحاولة.",
      },
      { type: "h2", text: "مطابقة السجلات" },
      {
        type: "p",
        text: "قد لا يصل إشعار أصلًا. تقارن مهمة دورية سجلات الدفع المحلية بسجلات البوابة لرصد الفروق، ومنها عمليات استرداد الأموال التي جرت خارج التطبيق.",
      },
    ],
  },
};

export const notes = englishNotes;
const arabicNotes = englishNotes.map((note) => ({
  ...note,
  ...arabic[note.slug],
}));
export const getNotes = (locale: Locale) =>
  locale === "ar" ? arabicNotes : englishNotes;
export const getNote = (locale: Locale, slug: string) =>
  getNotes(locale).find((note) => note.slug === slug);
