// Run: npx tsx --test src/lib/chat.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { chatLink } from "./chat";
import { translations } from "./i18n";

test("chat link: real number, opening message kept line by line", () => {
  const link = chatLink(translations.id.chatPrefill);
  assert.ok(link.startsWith("https://wa.me/6285121062948?text="));
  assert.deepEqual(decodeURIComponent(link.split("?text=")[1]).split("\n"), [
    "Halo Jejak! Saya mau tanya-tanya dulu soal pesanan.", "Jumlah (kalau pesan banyak):", "Kota kirim:", "Pertanyaan:",
  ]);
  assert.deepEqual(translations.en.chatPrefill.split("\n"), [
    "Hi Jejak! I'd like to ask about an order.", "Quantity (if ordering in bulk):", "Shipping city:", "Question:",
  ]);
});

test("every Indonesian text has an English twin", () => {
  assert.deepEqual(Object.keys(translations.en).sort(), Object.keys(translations.id).sort());
});
