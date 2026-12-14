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

/** Notes are written in English and linked from both language versions. */
export const notes: Note[] = [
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
        text: "SELECT … FOR UPDATE takes a row lock on the inventory rows the booking needs. A second transaction that asks for the same rows waits until the first one commits or rolls back, then reads the updated data and sees that the dates are taken.",
      },
      {
        type: "code",
        language: "sql",
        text: `BEGIN;

SELECT id
FROM   inventory_nights
WHERE  property_id = $1
  AND  night >= $2 AND night < $3
  AND  reservation_id IS NULL
FOR UPDATE;

-- Fail if fewer rows came back than nights were requested.

UPDATE inventory_nights
SET    reservation_id = $4
WHERE  id = ANY($5);

COMMIT;`,
      },
      {
        type: "p",
        text: "Locking in a consistent order (for example, by night) avoids deadlocks when two bookings overlap partially.",
      },
      { type: "h2", text: "When waiting isn’t needed: SKIP LOCKED" },
      {
        type: "p",
        text: "Some inventory is interchangeable. On QR QAR, any free sticker will do, so a second order shouldn’t wait for the first. FOR UPDATE SKIP LOCKED returns rows that no other transaction holds, which lets concurrent orders take different stickers in parallel. The same pattern works as a lightweight job queue: each worker locks one pending job and the others skip it.",
      },
      {
        type: "code",
        language: "sql",
        text: `SELECT id
FROM   stickers
WHERE  status = 'available'
ORDER  BY id
LIMIT  1
FOR UPDATE SKIP LOCKED;`,
      },
      { type: "h2", text: "Retries need idempotency" },
      {
        type: "p",
        text: "Locks stop two different guests from taking the same night. They don’t stop the same guest from creating two bookings when a slow network makes the app retry. For that, the client sends an idempotency key with the request, and a unique constraint on that key turns the second attempt into a lookup of the first result instead of a new reservation.",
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
        text: `import { createHmac, timingSafeEqual } from "node:crypto";

function isValidCallback(fields: string[], received: string, secret: string) {
  const expected = createHmac("sha512", secret)
    .update(fields.join(""))
    .digest("hex");
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(received, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}`,
      },
      {
        type: "p",
        text: "timingSafeEqual compares in constant time, so the response time doesn’t reveal how many characters of a forged signature were correct.",
      },
      { type: "h2", text: "Expect duplicates" },
      {
        type: "p",
        text: "Providers retry callbacks when they don’t get a quick success response, so the same notification can arrive more than once. The handler records the provider’s transaction ID with a unique constraint and only moves a payment forward from an expected state, for example from pending to paid. A repeated callback finds the work already done and returns success without changing anything.",
      },
      { type: "h2", text: "Reply fast, work later" },
      {
        type: "p",
        text: "After verification, the handler stores the event and returns immediately. Slower follow-up work, such as notifications or provider payouts, runs in a BullMQ job with retries, so a temporary failure doesn’t make the provider resend the callback.",
      },
      { type: "h2", text: "Reconcile anyway" },
      {
        type: "p",
        text: "Callbacks can still be lost. A scheduled reconciliation job compares local payment records with the provider’s transaction list and flags any differences, including refunds made outside the app.",
      },
    ],
  },
];

export const getNote = (slug: string) =>
  notes.find((note) => note.slug === slug);
