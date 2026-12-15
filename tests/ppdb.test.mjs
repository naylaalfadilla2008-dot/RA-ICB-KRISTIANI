/**
 * Tes otomatis helper PPDB (tanpa framework: jalankan `node tests/ppdb.test.mjs`).
 * Menguji logika murni yang tidak butuh Supabase: usia, saran kelompok, nomor WA, validasi.
 * Sumber logika: src/lib/validations/ppdb.ts (disalin setara agar bisa dijalankan Node murni).
 * Setiap kali mengubah logika di src, perbarui salinan ini agar tetap sinkron.
 */
import assert from "node:assert/strict";

// ---- Salinan setara logika dari src/lib/validations/ppdb.ts ----
const admissionAges = {
  raA: { min: 4, max: 5, label: "4-5 tahun" },
  raB: { min: 5, max: 6, label: "5-6 tahun" },
  cutoff: { month: 7, day: 1 },
};

function ageAtCutoff(birthDate, cutoff) {
  const [y, m, d] = birthDate.split("-").map(Number);
  if (!y || !m || !d) return NaN;
  let age = cutoff.year - y;
  if (cutoff.month < m || (cutoff.month === m && cutoff.day < d)) age -= 1;
  return age;
}

function suggestGroup(age) {
  if (Number.isNaN(age)) return "";
  if (age >= 4 && age <= 5) return "RA A";
  if (age > 5 && age <= 6) return "RA B";
  return "";
}

function ageWarning(age, group) {
  if (Number.isNaN(age)) return "";
  const range = group === "RA A" ? admissionAges.raA : group === "RA B" ? admissionAges.raB : undefined;
  if (!range) return "";
  if (age < range.min || age > range.max) {
    return `Usia ananda (${age} tahun) di luar rentang ${group} (${range.label}). Pendaftaran tetap dapat dikirim dan akan ditinjau oleh admin.`;
  }
  return "";
}

function normalizeWaNumber(input) {
  const digits = input.replace(/[^\d+]/g, "").replace(/^\+/, "");
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("8")) return `62${digits}`;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

function postRegisterWaMessage(childName, regNumber) {
  return `Assalamu'alaikum, saya telah mendaftarkan ananda ${childName} di RA Islamic Cendekia Bojonegoro dengan nomor pendaftaran ${regNumber}. Mohon informasi biaya dan langkah selanjutnya. Terima kasih.`;
}

const namePattern = /^[A-Za-z\u00C0-\u024F' .,\-]+$/;

function validName(v) {
  return v.trim().length >= 3 && v.trim().length <= 80 && namePattern.test(v.trim());
}

const phoneRe = /^(\+62|62|0)8\d{7,12}$/;
function validPhone(v) {
  return phoneRe.test(v.replace(/[\s\-.()]/g, ""));
}
// ---- Akhir salinan ----

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed += 1;
    console.log(`  OK  ${name}`);
  } catch (e) {
    console.error(`  GAGAL  ${name}\n         ${e.message}`);
    process.exitCode = 1;
  }
}

console.log("Usia per 1 Juli (cutoff 1 Juli 2026):");
const cutoff = { year: 2026, month: 7, day: 1 };
test("lahir 12 Jan 2022 -> 4 tahun (RA A)", () => assert.equal(ageAtCutoff("2022-01-12", cutoff), 4));
test("lahir 30 Jun 2021 -> 5 tahun (RA B)", () => assert.equal(ageAtCutoff("2021-06-30", cutoff), 5));
test("lahir 1 Jul 2021 -> 5 tahun (tepat ulang tahun per 1 Jul)", () => assert.equal(ageAtCutoff("2021-07-01", cutoff), 5));
test("lahir 2 Jul 2021 -> 4 tahun", () => assert.equal(ageAtCutoff("2021-07-02", cutoff), 4));
test("lahir 1 Sep 2021 -> 4 tahun (RA A)", () => assert.equal(ageAtCutoff("2021-09-01", cutoff), 4));
test("lahir 31 Des 2021 -> 4 tahun", () => assert.equal(ageAtCutoff("2021-12-31", cutoff), 4));
test("tanggal rusak -> NaN", () => assert.ok(Number.isNaN(ageAtCutoff("bukan-tanggal", cutoff))));

console.log("Saran kelompok:");
test("usia 4 -> RA A", () => assert.equal(suggestGroup(4), "RA A"));
test("usia 5 -> RA A", () => assert.equal(suggestGroup(5), "RA A"));
test("usia 6 -> RA B", () => assert.equal(suggestGroup(6), "RA B"));
test("usia 3 -> kosong (di luar rentang)", () => assert.equal(suggestGroup(3), ""));
test("usia 7 -> kosong", () => assert.equal(suggestGroup(7), ""));
test("usia NaN -> kosong", () => assert.equal(suggestGroup(NaN), ""));

console.log("Peringatan usia:");
test("usia 5 RA A -> tanpa peringatan", () => assert.equal(ageWarning(5, "RA A"), ""));
test("usia 3 RA A -> ada peringatan", () => assert.ok(ageWarning(3, "RA A").includes("di luar rentang")));
test("usia 7 RA B -> ada peringatan", () => assert.ok(ageWarning(7, "RA B").includes("di luar rentang")));

console.log("Nomor WhatsApp:");
test("081234567890 -> 6281234567890", () => assert.equal(normalizeWaNumber("081234567890"), "6281234567890"));
test("+62 812-3456-7890 -> 6281234567890", () => assert.equal(normalizeWaNumber("+62 812-3456-7890"), "6281234567890"));
test("8123456789 -> 628123456789", () => assert.equal(normalizeWaNumber("8123456789"), "628123456789"));
test("6281234567890 tetap", () => assert.equal(normalizeWaNumber("6281234567890"), "6281234567890"));

console.log("Pesan WhatsApp otomatis:");
test("pesan memuat nama dan nomor", () => {
  const msg = postRegisterWaMessage("Ahmad", "PPDB-2026-AB12CD");
  assert.ok(msg.includes("Ahmad") && msg.includes("PPDB-2026-AB12CD"));
});

console.log("Validasi nama:");
test("nama biasa valid", () => assert.ok(validName("Ahmad Faiz")));
test("nama dengan apostrof valid", () => assert.ok(validName("Sa'adah")));
test("nama dengan tanda hubung valid", () => assert.ok(validName("An-Nisa")));
test("nama berisi angka tidak valid", () => assert.ok(!validName("Ahmad 123")));
test("nama terlalu pendek tidak valid", () => assert.ok(!validName("A")));
test("nama kosong tidak valid", () => assert.ok(!validName("   ")));

console.log("Validasi nomor WhatsApp:");
test("081234567890 valid", () => assert.ok(validPhone("081234567890")));
test("0812 3456 7890 valid (dengan spasi)", () => assert.ok(validPhone("0812 3456 7890")));
test("+628123456789 valid", () => assert.ok(validPhone("+628123456789")));
test("08123456 (8 digit) terlalu pendek -> tidak valid", () => assert.ok(!validPhone("08123456")));
test("081234567890123456 terlalu panjang -> tidak valid", () => assert.ok(!validPhone("081234567890123456")));
test("bukan nomor HP -> tidak valid", () => assert.ok(!validPhone("12345")));

console.log(`\n${passed} tes lulus${process.exitCode ? ", ADA YANG GAGAL" : ""}.`);
