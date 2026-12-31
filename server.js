// server.ts
import "dotenv/config";
import express from "express";
import http from "http";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import zlib2 from "zlib";
import { z } from "zod";

// server/supabase.ts
import { createClient } from "@supabase/supabase-js";
function getSupabaseEnv() {
  const url = (process.env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
  const anonKey = (process.env.SUPABASE_ANON_KEY || "").trim();
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  return { url, anonKey, serviceRoleKey };
}
function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
var cachedAdminClient = null;
var cachedAnonClient = null;
function createSupabaseAdminClient() {
  const { url, serviceRoleKey } = getSupabaseEnv();
  if (!url || !serviceRoleKey || !isValidHttpUrl(url)) return null;
  const cacheKey = `${url}|${serviceRoleKey}`;
  if (cachedAdminClient && cachedAdminClient.key === cacheKey) {
    return cachedAdminClient.client;
  }
  const client = createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  cachedAdminClient = { key: cacheKey, client };
  return client;
}
function createSupabaseAnonClient() {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey || !isValidHttpUrl(url)) return null;
  const cacheKey = `${url}|${anonKey}`;
  if (cachedAnonClient && cachedAnonClient.key === cacheKey) {
    return cachedAnonClient.client;
  }
  const client = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });
  cachedAnonClient = { key: cacheKey, client };
  return client;
}
function createSupabaseUserClient(accessToken) {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey || !isValidHttpUrl(url)) return null;
  return createClient(url, anonKey, {
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
    auth: { autoRefreshToken: false, persistSession: false }
  });
}
function buildWrongHostMessage(projectHost, pathname) {
  const hostLower = projectHost.toLowerCase();
  if (hostLower === "supabase.com" || pathname.startsWith("/dashboard")) {
    return `SUPABASE_URL saat ini mengarah ke halaman dashboard (${projectHost}), bukan URL API proyek. Ubah menjadi format https://<id-proyek>.supabase.co.`;
  }
  if (hostLower.includes("google") || hostLower.endsWith(".run.app") || hostLower.includes("aistudio") || hostLower.includes("googleusercontent")) {
    return `SUPABASE_URL saat ini salah alamat karena mengarah ke ${projectHost} (alamat Google / AI Studio), bukan server Supabase. Ganti nilainya di Settings > Secrets menjadi URL proyek Supabase Anda (format https://<id-proyek>.supabase.co).`;
  }
  return null;
}
async function checkSupabaseConnection() {
  const { url, anonKey, serviceRoleKey } = getSupabaseEnv();
  const urlConfigured = Boolean(url && isValidHttpUrl(url));
  const anonKeyConfigured = Boolean(anonKey);
  const serviceRoleConfigured = Boolean(serviceRoleKey);
  const requiredVars = ["SUPABASE_URL", "SUPABASE_ANON_KEY", "SUPABASE_SERVICE_ROLE_KEY"];
  const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
  let projectHost = null;
  let projectPath = "";
  if (urlConfigured) {
    try {
      const parsed = new URL(url);
      projectHost = parsed.hostname;
      projectPath = parsed.pathname || "";
    } catch {
      projectHost = null;
    }
  }
  if (!urlConfigured || !anonKeyConfigured || !serviceRoleConfigured) {
    const missing = [];
    if (!urlConfigured) missing.push("SUPABASE_URL");
    if (!anonKeyConfigured) missing.push("SUPABASE_ANON_KEY");
    if (!serviceRoleConfigured) missing.push("SUPABASE_SERVICE_ROLE_KEY");
    return {
      status: "Belum dikonfigurasi",
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: `Kredensial Supabase belum lengkap di environment server. Tambahkan: ${missing.join(", ")}.`
    };
  }
  if (projectHost) {
    const wrongHostMsg = buildWrongHostMessage(projectHost, projectPath);
    if (wrongHostMsg) {
      return {
        status: "Gagal terhubung",
        urlConfigured,
        anonKeyConfigured,
        serviceRoleConfigured,
        projectHost,
        requiredVars,
        checkedAt,
        message: wrongHostMsg
      };
    }
  }
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return {
      status: "Gagal terhubung",
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: "Format SUPABASE_URL atau kunci server tidak valid."
    };
  }
  try {
    const { error } = await admin.from("schools").select("id").limit(1);
    if (error) {
      const rawMsg = String(error.message || "");
      const looksLikeHtml = /<!doctype html|<html/i.test(rawMsg);
      const cleanMessage = looksLikeHtml ? `Alamat SUPABASE_URL (${projectHost || "tidak dikenal"}) mengembalikan halaman HTML 404 (bukan API Supabase). Periksa kembali nilai SUPABASE_URL di Settings > Secrets \u2014 pastikan formatnya https://<id-proyek>.supabase.co tanpa path tambahan.` : `Koneksi ke Supabase berhasil dijangkau, tetapi pemeriksaan tabel gagal: ${rawMsg}. Pastikan file migrasi SQL telah dijalankan di Supabase SQL Editor.`;
      return {
        status: "Gagal terhubung",
        urlConfigured,
        anonKeyConfigured,
        serviceRoleConfigured,
        projectHost,
        requiredVars,
        checkedAt,
        message: cleanMessage
      };
    }
    return {
      status: "Terhubung",
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: "Database Supabase PostgreSQL terhubung dan siap digunakan."
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Kesalahan jaringan tidak diketahui";
    return {
      status: "Gagal terhubung",
      urlConfigured,
      anonKeyConfigured,
      serviceRoleConfigured,
      projectHost,
      requiredVars,
      checkedAt,
      message: `Tidak dapat menjangkau server Supabase: ${msg}`
    };
  }
}

// server/gemini.ts
import { GoogleGenAI } from "@google/genai";
function getGeminiClient() {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } }
  });
}
function isGeminiConfigured() {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  return Boolean(apiKey && apiKey !== "MY_GEMINI_API_KEY");
}
function isTransientOverloadError(err) {
  const msg = (err instanceof Error ? err.message : String(err || "")).toLowerCase();
  return msg.includes("503") || msg.includes("high demand") || msg.includes("unavailable") || msg.includes("overloaded") || msg.includes("temporarily") || msg.includes("deadline exceeded");
}
function isQuotaExhaustedError(err) {
  const msg = (err instanceof Error ? err.message : String(err || "")).toLowerCase();
  return msg.includes("429") || msg.includes("resource_exhausted") || msg.includes("rate limit") || msg.includes("quota");
}
function formatGeminiError(err) {
  const raw = err instanceof Error ? err.message : String(err || "");
  if (isTransientOverloadError(err)) {
    return "Server AI sedang sangat sibuk sementara (503). Kami sudah mencoba ulang otomatis, silakan tekan tombol lagi dalam beberapa detik.";
  }
  if (isQuotaExhaustedError(err)) {
    return "Batas permintaan gratis layanan AI sedang penuh sementara pada kedua model gratis (gemini-helium dan gemini-3.5-flash-lite). Silakan tunggu sekitar 1 menit lalu coba kembali.";
  }
  return raw || "Gagal menghubungi layanan AI.";
}
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function runWithRetryAndFallback(runner) {
  const attempts = [
    { model: "gemini-helium", waitMs: 0 },
    { model: "gemini-helium", waitMs: 1200 },
    { model: "gemini-3.5-flash-lite", waitMs: 600 }
  ];
  let lastErr;
  let primaryQuotaHit = false;
  for (const step of attempts) {
    if (primaryQuotaHit && step.model === "gemini-helium") continue;
    if (step.waitMs > 0) await delay(step.waitMs);
    try {
      return await runner(step.model);
    } catch (err) {
      lastErr = err;
      if (isQuotaExhaustedError(err)) {
        if (step.model === "gemini-helium") {
          primaryQuotaHit = true;
          continue;
        }
        throw new Error(formatGeminiError(err));
      }
      if (!isTransientOverloadError(err)) {
        throw new Error(formatGeminiError(err));
      }
    }
  }
  throw new Error(formatGeminiError(lastErr));
}
function sanitizeSafeHttpUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return parsed.toString();
  } catch {
    return null;
  }
}
function extractCitationSources(interaction) {
  const seen = /* @__PURE__ */ new Set();
  const sources = [];
  const steps = interaction?.steps;
  if (!Array.isArray(steps)) return sources;
  for (const step of steps) {
    if (step?.type !== "model_output") continue;
    const content = step.content;
    if (!Array.isArray(content)) continue;
    for (const block of content) {
      if (block?.type !== "text") continue;
      const annotations = block.annotations;
      if (!Array.isArray(annotations)) continue;
      for (const ann of annotations) {
        if (ann?.type !== "url_citation") continue;
        const safeUrl = sanitizeSafeHttpUrl(typeof ann.url === "string" ? ann.url : null);
        if (!safeUrl || seen.has(safeUrl)) continue;
        seen.add(safeUrl);
        const title = typeof ann.title === "string" && ann.title.trim() ? ann.title.trim() : void 0;
        sources.push({ url: safeUrl, title });
      }
    }
  }
  return sources;
}
function isToolUnsupportedError(err) {
  const msg = (err instanceof Error ? err.message : String(err || "")).toLowerCase();
  return msg.includes("google_search") || msg.includes("tool") && (msg.includes("not supported") || msg.includes("invalid") || msg.includes("unknown"));
}
async function generateWithGeminiGrounded(options) {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error("Layanan AI (GEMINI_API_KEY) belum dikonfigurasi pada server.");
  }
  const baseSystem = options.systemInstruction || "Anda adalah ASISTEN AI SMAN 2 BUAY BAHUGA, Kecamatan Buay Bahuga, Kabupaten Way Kanan, Provinsi Lampung. Gunakan Bahasa Indonesia baku, edukatif, praktis, dan sopan. Jangan mengarang nomor surat resmi, regulasi fiktif, kutipan CP kementerian yang belum diverifikasi, referensi fiktif, atau diagnosis psikologis. Selalu beri penanda bahwa konten dibuat dengan bantuan AI dan memerlukan verifikasi guru/pejabat berwenang.";
  const callModel = async (model, withSearch) => {
    const interaction = await ai.interactions.create({
      model,
      input: options.prompt,
      system_instruction: baseSystem,
      generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : void 0,
      ...withSearch ? { tools: [{ type: "google_search" }] } : {},
      store: false
    });
    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error("Layanan AI tidak mengembalikan teks. Silakan coba ulangi permintaan Anda.");
    }
    const sources = withSearch ? extractCitationSources(interaction) : [];
    return { text: out, sources, grounded: withSearch && sources.length > 0 };
  };
  try {
    return await runWithRetryAndFallback(
      (model) => callModel(model, Boolean(options.enableSearchGrounding))
    );
  } catch (err) {
    if (options.enableSearchGrounding && isToolUnsupportedError(err)) {
      return runWithRetryAndFallback((model) => callModel(model, false));
    }
    throw err;
  }
}
async function generateJsonWithGemini(options) {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error("Layanan AI (GEMINI_API_KEY) belum dikonfigurasi pada server.");
  }
  const raw = await runWithRetryAndFallback(async (model) => {
    const interaction = await ai.interactions.create({
      model,
      input: options.prompt,
      system_instruction: options.systemInstruction || "Anda adalah sutradara media pembelajaran digital SMAN 2 BUAY BAHUGA. Kembalikan JSON valid sesuai skema dalam Bahasa Indonesia baku dan edukatif.",
      generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : void 0,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: options.schema
      },
      store: false
    });
    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error("Layanan AI tidak mengembalikan struktur video. Silakan coba ulangi.");
    }
    return out;
  });
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("Hasil struktur adegan dari AI tidak valid. Silakan coba ulangi prompt Anda.");
  }
}
async function generateMultimodalJsonWithGemini(options) {
  const ai = getGeminiClient();
  if (!ai) {
    throw new Error("Layanan AI (GEMINI_API_KEY) belum dikonfigurasi pada server.");
  }
  const inputBlocks = [
    ...options.images.map((img) => ({
      type: "image",
      mime_type: img.mimeType,
      data: img.dataBase64
    })),
    { type: "text", text: options.prompt }
  ];
  const raw = await runWithRetryAndFallback(async (model) => {
    const interaction = await ai.interactions.create({
      model,
      input: inputBlocks,
      system_instruction: options.systemInstruction,
      generation_config: options.thinkingLevel ? { thinking_level: options.thinkingLevel } : void 0,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: options.schema
      },
      store: false
    });
    const out = interaction.output_text?.trim();
    if (!out) {
      throw new Error("Layanan AI tidak berhasil membaca teks dari foto. Pastikan foto cukup terang dan fokus.");
    }
    return out;
  });
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("Hasil pembacaan foto notulen tidak valid. Silakan coba ulangi dengan foto yang lebih jelas.");
  }
}

// server/bankSoalExtract.ts
import dns from "dns/promises";
import net from "net";
import zlib from "zlib";
var OPTION_KEYS = ["A", "B", "C", "D", "E"];
function isBlockedIpv4(ip) {
  const parts = ip.split(".").map((p) => Number(p));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true;
  if (a === 10) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  if (a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 0 && parts[2] === 0) return true;
  if (a === 192 && b === 168) return true;
  if (a === 198 && (b === 18 || b === 19)) return true;
  if (a >= 224) return true;
  return false;
}
function isBlockedIpAddress(rawIp) {
  const ip = rawIp.trim().toLowerCase();
  const family = net.isIP(ip);
  if (family === 4) return isBlockedIpv4(ip);
  if (family === 6) {
    if (ip === "::" || ip === "::1") return true;
    if (ip.startsWith("::ffff:")) {
      const mapped = ip.slice(7);
      if (net.isIP(mapped) === 4) return isBlockedIpv4(mapped);
      const hexParts = mapped.split(":");
      if (hexParts.length === 2) {
        const hi = parseInt(hexParts[0], 16);
        const lo = parseInt(hexParts[1], 16);
        if (Number.isFinite(hi) && Number.isFinite(lo)) {
          const ipv4 = `${hi >> 8 & 255}.${hi & 255}.${lo >> 8 & 255}.${lo & 255}`;
          return isBlockedIpv4(ipv4);
        }
      }
      return true;
    }
    if (ip.startsWith("fc") || ip.startsWith("fd")) return true;
    if (ip.startsWith("fe8") || ip.startsWith("fe9") || ip.startsWith("fea") || ip.startsWith("feb")) {
      return true;
    }
    if (ip.startsWith("ff")) return true;
    return false;
  }
  return true;
}
async function assertSafeExternalUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Format link soal tidak valid. Pastikan diawali https:// atau http://");
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Hanya link web http:// atau https:// yang diizinkan.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("Link tidak boleh mengandung kredensial pengguna.");
  }
  const host = parsed.hostname.toLowerCase();
  if (!host || host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new Error("Alamat link lokal atau internal tidak dapat diakses.");
  }
  const literalFamily = net.isIP(host);
  if (literalFamily !== 0) {
    if (isBlockedIpAddress(host)) {
      throw new Error("Alamat IP privat atau lokal tidak diizinkan.");
    }
    return parsed;
  }
  let records;
  try {
    records = await dns.lookup(host, { all: true, verbatim: false });
  } catch {
    throw new Error("Domain link soal tidak ditemukan. Periksa kembali alamat tautannya.");
  }
  if (!records || records.length === 0) {
    throw new Error("Alamat server link soal tidak dapat diresolusi.");
  }
  for (const rec of records) {
    if (isBlockedIpAddress(rec.address)) {
      throw new Error("Link mengarah ke jaringan privat/lokal dan diblokir demi keamanan.");
    }
  }
  return parsed;
}
function normalizeExternalQuestionUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  const docsMatch = trimmed.match(/docs\.google\.com\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (docsMatch?.[1]) {
    return {
      fetchUrl: `https://docs.google.com/document/d/${docsMatch[1]}/export?format=txt`,
      sourceHint: "Google Docs (ekspor teks)"
    };
  }
  const sheetMatch = trimmed.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (sheetMatch?.[1]) {
    return {
      fetchUrl: `https://docs.google.com/spreadsheets/d/${sheetMatch[1]}/export?format=csv`,
      sourceHint: "Google Sheets (ekspor CSV)"
    };
  }
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch?.[1]) {
    return {
      fetchUrl: `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`,
      sourceHint: "Google Drive (file publik)"
    };
  }
  if (trimmed.includes("docs.google.com/forms/")) {
    return {
      fetchUrl: trimmed,
      sourceHint: "Google Forms"
    };
  }
  return {
    fetchUrl: trimmed,
    sourceHint: "Halaman Web Publik"
  };
}
function decodeHtmlEntities(input) {
  return input.replace(/&nbsp;/gi, " ").replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/&#x27;/gi, "'").replace(/&#(\d+);/g, (_m, code) => {
    const n = Number(code);
    return Number.isFinite(n) && n >= 32 && n <= 1114111 ? String.fromCodePoint(n) : " ";
  });
}
function htmlToReadableText(html) {
  const withoutNoise = html.replace(/<!--[\s\S]*?-->/g, " ").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<noscript[\s\S]*?<\/noscript>/gi, " ").replace(/<svg[\s\S]*?<\/svg>/gi, " ").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|tr|h[1-6]|section|article|blockquote|td|th)>/gi, "\n").replace(/<[^>]+>/g, " ");
  return decodeHtmlEntities(withoutNoise).replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
}
async function readResponseTextWithLimit(response, maxBytes) {
  if (!response.body) {
    const raw = await response.text();
    return raw.slice(0, maxBytes);
  }
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      const remaining = maxBytes - total;
      if (remaining <= 0) {
        await reader.cancel().catch(() => void 0);
        break;
      }
      chunks.push(value.byteLength > remaining ? value.slice(0, remaining) : value);
      total += Math.min(value.byteLength, remaining);
    }
  }
  return Buffer.concat(chunks.map((c) => Buffer.from(c))).toString("utf8");
}
async function fetchSafeQuestionUrlText(rawUrl) {
  const { fetchUrl, sourceHint } = normalizeExternalQuestionUrl(rawUrl);
  let currentUrl = await assertSafeExternalUrl(fetchUrl);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12e3);
  try {
    let response = null;
    for (let hop = 0; hop <= 4; hop++) {
      response = await fetch(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": "SMAN2BB-BankSoal-Importer/1.0",
          Accept: "text/plain, text/html, text/csv, application/xhtml+xml, application/json;q=0.9, */*;q=0.2"
        }
      });
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) {
          throw new Error("Link melakukan pengalihan halaman yang tidak lengkap.");
        }
        const resolved = new URL(location, currentUrl).toString();
        currentUrl = await assertSafeExternalUrl(resolved);
        continue;
      }
      break;
    }
    if (!response) {
      throw new Error("Tidak dapat terhubung ke alamat link soal.");
    }
    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new Error(
          'Link bersifat privat atau memerlukan izin masuk. Ubah akses link menjadi "Siapa saja yang memiliki link" (publik), atau salin teks/unggah foto soalnya.'
        );
      }
      throw new Error(`Link soal tidak dapat dibaca (status HTTP ${response.status}).`);
    }
    const contentType = (response.headers.get("content-type") || "").toLowerCase();
    if (contentType.includes("application/pdf") || contentType.includes("image/") || contentType.includes("application/octet-stream") || contentType.includes("video/") || contentType.includes("audio/")) {
      throw new Error(
        "Link mengarah ke file PDF/gambar/biner. Untuk foto/halaman PDF, silakan tangkap layar atau unggah lewat tab Foto Soal, atau salin teksnya ke tab Impor File / Teks."
      );
    }
    const rawBody = await readResponseTextWithLimit(response, 15e5);
    const isHtml = contentType.includes("text/html") || contentType.includes("xhtml") || /^\s*<!doctype\s+html/i.test(rawBody);
    const readable = isHtml ? htmlToReadableText(rawBody) : rawBody.trim();
    if ((currentUrl.hostname.includes("accounts.google.com") || /sign in to continue to google|masuk - akun google/i.test(readable)) && readable.length < 3e3) {
      throw new Error(
        'Link Google ini masih memerlukan login. Atur berbagi menjadi "Siapa saja yang memiliki link", lalu coba lagi.'
      );
    }
    if (readable.length < 25) {
      throw new Error(
        "Isi teks pada link terlalu pendek atau dimuat secara dinamis (JavaScript). Silakan salin teks soal ke tab Impor File / Teks atau unggah fotonya."
      );
    }
    return {
      text: readable.slice(0, 35e3),
      finalUrl: currentUrl.toString(),
      sourceHint
    };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new Error("Waktu tunggu pengambilan link habis (12 detik). Pastikan link dapat diakses publik.");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
function extractDocxTextFromBase64(dataBase64) {
  const clean = dataBase64.replace(/^data:[^;]+;base64,/, "").trim();
  const buf = Buffer.from(clean, "base64");
  if (buf.length < 30 || buf.length > 45e5) {
    throw new Error("Ukuran file .docx tidak valid atau melebihi batas 4 MB.");
  }
  let offset = 0;
  let documentXml = null;
  const maxEntries = 200;
  for (let i = 0; i < maxEntries && offset + 30 <= buf.length; i++) {
    const sig = buf.readUInt32LE(offset);
    if (sig !== 67324752) break;
    const compression = buf.readUInt16LE(offset + 8);
    const compressedSize = buf.readUInt32LE(offset + 18);
    const uncompressedSize = buf.readUInt32LE(offset + 22);
    const nameLen = buf.readUInt16LE(offset + 26);
    const extraLen = buf.readUInt16LE(offset + 28);
    const nameStart = offset + 30;
    const dataStart = nameStart + nameLen + extraLen;
    if (dataStart > buf.length) break;
    const fileName = buf.subarray(nameStart, nameStart + nameLen).toString("utf8");
    if (compressedSize === 0 && (buf.readUInt16LE(offset + 6) & 8) !== 0) {
      break;
    }
    const dataEnd = dataStart + compressedSize;
    if (dataEnd > buf.length) break;
    if (fileName === "word/document.xml") {
      if (uncompressedSize > 25e5) {
        throw new Error("Isi dokumen Word terlalu besar untuk diproses sekaligus.");
      }
      const rawEntry = buf.subarray(dataStart, dataEnd);
      if (compression === 0) {
        documentXml = rawEntry.toString("utf8");
      } else if (compression === 8) {
        const inflated = zlib.inflateRawSync(rawEntry, { maxOutputLength: 25e5 });
        documentXml = inflated.toString("utf8");
      } else {
        throw new Error("Metode kompresi file .docx tidak didukung.");
      }
      break;
    }
    offset = dataEnd;
  }
  if (!documentXml) {
    let eocdOffset = -1;
    const minOffset = Math.max(0, buf.length - 65557);
    for (let pos = buf.length - 22; pos >= minOffset; pos--) {
      if (buf.readUInt32LE(pos) === 101010256) {
        eocdOffset = pos;
        break;
      }
    }
    if (eocdOffset >= 0) {
      const cdEntries = buf.readUInt16LE(eocdOffset + 10);
      let cdOffset = buf.readUInt32LE(eocdOffset + 16);
      for (let i = 0; i < cdEntries && cdOffset + 46 <= buf.length; i++) {
        if (buf.readUInt32LE(cdOffset) !== 33639248) break;
        const compression = buf.readUInt16LE(cdOffset + 10);
        const compressedSize = buf.readUInt32LE(cdOffset + 20);
        const uncompressedSize = buf.readUInt32LE(cdOffset + 24);
        const nameLen = buf.readUInt16LE(cdOffset + 28);
        const extraLen = buf.readUInt16LE(cdOffset + 30);
        const commentLen = buf.readUInt16LE(cdOffset + 32);
        const localHeaderOffset = buf.readUInt32LE(cdOffset + 42);
        const fileName = buf.subarray(cdOffset + 46, cdOffset + 46 + nameLen).toString("utf8");
        if (fileName === "word/document.xml") {
          if (uncompressedSize > 25e5) {
            throw new Error("Isi dokumen Word terlalu besar untuk diproses sekaligus.");
          }
          if (localHeaderOffset + 30 <= buf.length && buf.readUInt32LE(localHeaderOffset) === 67324752) {
            const lhNameLen = buf.readUInt16LE(localHeaderOffset + 26);
            const lhExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
            const entryStart = localHeaderOffset + 30 + lhNameLen + lhExtraLen;
            const entryEnd = entryStart + compressedSize;
            if (entryEnd <= buf.length) {
              const rawEntry = buf.subarray(entryStart, entryEnd);
              if (compression === 0) {
                documentXml = rawEntry.toString("utf8");
              } else if (compression === 8) {
                documentXml = zlib.inflateRawSync(rawEntry, { maxOutputLength: 25e5 }).toString("utf8");
              }
            }
          }
          break;
        }
        cdOffset += 46 + nameLen + extraLen + commentLen;
      }
    }
  }
  if (!documentXml) {
    throw new Error("File tidak berisi struktur dokumen Word (.docx) yang valid. Gunakan file .docx standar atau salin teksnya.");
  }
  const text = decodeHtmlEntities(
    documentXml.replace(/<w:tab\s*\/>/g, "	").replace(/<w:br\s*[^>]*\/>/g, "\n").replace(/<\/w:p>/g, "\n").replace(/<\/w:tr>/g, "\n").replace(/<\/w:tc>/g, " | ").replace(/<[^>]+>/g, "")
  ).replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (text.length < 15) {
    throw new Error("Dokumen Word tampak kosong atau hanya berisi gambar. Bila soal berupa gambar di Word, unggah tangkapan layarnya lewat tab Foto Soal.");
  }
  return text.slice(0, 35e3);
}
function normalizeExtractedQuestions(rawItems, fallbackSubject, fallbackSemester) {
  const stamp = Date.now();
  const results = [];
  rawItems.forEach((item, idx) => {
    const qText = String(item.questionText || "").trim();
    if (qText.length < 5) return;
    const rawType = String(item.type || "").trim().toLowerCase();
    const isPg = rawType === "pg" || rawType.includes("pilihan") || rawType.includes("ganda") || Array.isArray(item.options) && item.options.length >= 4 && !rawType.includes("uraian") && !rawType.includes("esai");
    const rawDiff = String(item.difficulty || "").trim().toLowerCase();
    const difficulty = rawDiff.includes("sulit") || rawDiff.includes("hots") ? "Sulit" : rawDiff.includes("mudah") || rawDiff.includes("lots") ? "Mudah" : "Sedang";
    const topic = String(item.topic || "Materi Esensial").trim().slice(0, 140) || "Materi Esensial";
    const tpCode = typeof item.tpCode === "string" && item.tpCode.trim() ? item.tpCode.trim().slice(0, 32) : void 0;
    if (isPg) {
      const incoming = Array.isArray(item.options) ? item.options : [];
      const optMap = /* @__PURE__ */ new Map();
      incoming.forEach((opt, optIdx) => {
        const keyCandidate = String(opt?.key || OPTION_KEYS[optIdx] || "").trim().toUpperCase().slice(0, 1);
        const text = String(opt?.text || "").trim();
        if (OPTION_KEYS.includes(keyCandidate) && text) {
          optMap.set(keyCandidate, text.slice(0, 580));
        }
      });
      const options = OPTION_KEYS.map((key) => ({
        key,
        text: optMap.get(key) || `Pilihan alternatif ${key} (mohon periksa guru)`
      }));
      const rawKey = String(item.correctAnswer || "A").trim().toUpperCase().replace(/[^A-E]/g, "").slice(0, 1);
      const correctAnswer = OPTION_KEYS.includes(rawKey) ? rawKey : "A";
      const explanation = String(item.explanation || "").trim().slice(0, 1400) || `Jawaban yang tepat adalah opsi ${correctAnswer} sesuai konsep utama pada topik ${topic}.`;
      results.push({
        id: `imp-${stamp}-${idx + 1}`,
        subjectName: fallbackSubject,
        type: "PG",
        difficulty,
        topic,
        tpCode,
        semesterTag: fallbackSemester,
        questionText: qText.slice(0, 2400),
        options,
        correctAnswer,
        explanation,
        isAiGenerated: true
      });
    } else {
      const modelAnswer = String(item.modelAnswer || item.explanation || "").trim().slice(0, 1800) || "Uraikan jawaban secara sistematis berdasarkan konsep utama yang dipelajari.";
      const rubric = String(item.rubric || "").trim().slice(0, 1400) || "Ketepatan konsep (50%), kelengkapan argumentasi/langkah penyelesaian (30%), keruntutan bahasa (20%).";
      results.push({
        id: `imp-${stamp}-${idx + 1}`,
        subjectName: fallbackSubject,
        type: "Uraian",
        difficulty,
        topic,
        tpCode,
        semesterTag: fallbackSemester,
        questionText: qText.slice(0, 2400),
        modelAnswer,
        rubric,
        isAiGenerated: true
      });
    }
  });
  return results;
}

// server/constants.ts
function getAcademicYearStartDate(year) {
  for (let day = 12; day <= 18; day++) {
    const candidate = new Date(year, 6, day, 0, 0, 0, 0);
    if (candidate.getDay() === 1) return candidate;
  }
  return new Date(year, 6, 15, 0, 0, 0, 0);
}
function getActiveAcademicYear(date = /* @__PURE__ */ new Date()) {
  const year = date.getFullYear();
  const startThisYear = getAcademicYearStartDate(year);
  return date >= startThisYear ? `${year}/${year + 1}` : `${year - 1}/${year}`;
}
function getActiveSemester(date = /* @__PURE__ */ new Date()) {
  const year = date.getFullYear();
  const startThisYear = getAcademicYearStartDate(year);
  return date >= startThisYear ? "Ganjil" : "Genap";
}
var SCHOOL_INFO = {
  name: "SMAN 2 Buay Bahuga",
  appTitle: "ADMINISTRASI GURU SMAN 2 BUAY BAHUGA",
  subtitle: "Sistem Informasi Administrasi dan Pembelajaran Digital Berbasis AI",
  district: "Kecamatan Buay Bahuga",
  regency: "Kabupaten Way Kanan",
  province: "Provinsi Lampung",
  country: "Indonesia",
  get defaultAcademicYear() {
    return getActiveAcademicYear();
  },
  get defaultSemester() {
    return getActiveSemester();
  },
  youtubeChannelUrl: "https://www.youtube.com/@masdedisutanto",
  youtubeChannelId: "UCx5qfIEFl1SgQOZUfq_ppfQ"
};
var CLASSROOMS_LIST = [
  ...Array.from({ length: 10 }, (_, i) => ({ name: `X${i + 1}`, grade_level: "X", phase: "E" })),
  ...Array.from({ length: 10 }, (_, i) => ({ name: `XI${i + 1}`, grade_level: "XI", phase: "F" })),
  ...Array.from({ length: 10 }, (_, i) => ({ name: `XII${i + 1}`, grade_level: "XII", phase: "F" }))
];
var SUBJECTS_LIST = [
  "Pendidikan Agama Islam",
  "Pendidikan Agama Kristen",
  "Pendidikan Agama Katolik",
  "Pendidikan Agama Buddha",
  "Pendidikan Agama Hindu",
  "Pendidikan Pancasila/PKn",
  "Bahasa Indonesia",
  "Matematika Umum",
  "Sejarah",
  "Bahasa Inggris",
  "Seni Budaya",
  "Bahasa Lampung",
  "Pendidikan Jasmani, Olahraga, dan Kesehatan",
  "Kimia",
  "Biologi",
  "Fisika",
  "Ekonomi",
  "Geografi",
  "Sosiologi",
  "Bimbingan Konseling",
  "Matematika Tingkat Lanjut",
  "Prakarya dan Kewirausahaan",
  "Bahasa Inggris Tingkat Lanjut",
  "Pendidikan Antikorupsi",
  "Informatika",
  "Sejarah Tingkat Lanjut",
  "Koding dan Kecerdasan Artifisial"
];
var OSN_BRANCHES = [
  "Matematika",
  "Fisika",
  "Kimia",
  "Biologi",
  "Informatika/Komputer",
  "Astronomi",
  "Ekonomi",
  "Kebumian",
  "Geografi"
];

// server/youtube.ts
async function checkYouTubeConnection(verifyLive = false) {
  const clientId = (process.env.YOUTUBE_CLIENT_ID || "").trim();
  const clientSecret = (process.env.YOUTUBE_CLIENT_SECRET || "").trim();
  const refreshToken = (process.env.YOUTUBE_REFRESH_TOKEN || "").trim();
  const targetChannelId = (process.env.YOUTUBE_CHANNEL_ID || SCHOOL_INFO.youtubeChannelId).trim();
  const clientIdConfigured = Boolean(clientId);
  const clientSecretConfigured = Boolean(clientSecret);
  const refreshTokenConfigured = Boolean(refreshToken);
  const channelIdConfigured = Boolean(targetChannelId);
  const checkedAt = (/* @__PURE__ */ new Date()).toISOString();
  if (!clientIdConfigured || !clientSecretConfigured || !refreshTokenConfigured) {
    const missing = [];
    if (!clientIdConfigured) missing.push("YOUTUBE_CLIENT_ID");
    if (!clientSecretConfigured) missing.push("YOUTUBE_CLIENT_SECRET");
    if (!refreshTokenConfigured) missing.push("YOUTUBE_REFRESH_TOKEN");
    return {
      configured: false,
      status: "Belum Terhubung",
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId: null,
      verifiedChannelTitle: null,
      channelMatched: false,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: `Kredensial OAuth 2.0 YouTube belum lengkap di server. Tambahkan: ${missing.join(", ")} pada Settings > Secrets.`,
      checkedAt
    };
  }
  if (!verifyLive) {
    return {
      configured: true,
      status: "Terhubung",
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId: null,
      verifiedChannelTitle: null,
      channelMatched: false,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: 'Variabel OAuth YouTube sudah tersedia di server. Tekan "Uji Koneksi YouTube" untuk memverifikasi token dan kecocokan channel.',
      checkedAt
    };
  }
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: "refresh_token"
      }).toString()
    });
    const tokenJson = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || !tokenJson.access_token) {
      return {
        configured: true,
        status: "Gagal terhubung",
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId: null,
        verifiedChannelTitle: null,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: `Token OAuth YouTube gagal diperbarui: ${tokenJson.error_description || tokenJson.error || `HTTP ${tokenRes.status}`}. Periksa YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, dan YOUTUBE_REFRESH_TOKEN.`,
        checkedAt
      };
    }
    const chRes = await fetch("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", {
      headers: { Authorization: `Bearer ${tokenJson.access_token}` }
    });
    const chJson = await chRes.json().catch(() => ({}));
    if (!chRes.ok) {
      return {
        configured: true,
        status: "Gagal terhubung",
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId: null,
        verifiedChannelTitle: null,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: `Gagal membaca data channel dari YouTube Data API: ${chJson.error?.message || `HTTP ${chRes.status}`}. Pastikan YouTube Data API v3 aktif di Google Cloud Project.`,
        checkedAt
      };
    }
    const first = chJson.items?.[0];
    const verifiedChannelId = first?.id || null;
    const verifiedChannelTitle = first?.snippet?.title || null;
    const channelMatched = Boolean(verifiedChannelId && verifiedChannelId === targetChannelId);
    if (!verifiedChannelId) {
      return {
        configured: true,
        status: "Gagal terhubung",
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId: null,
        verifiedChannelTitle: null,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: "Akun Google yang terotorisasi belum memiliki channel YouTube aktif.",
        checkedAt
      };
    }
    if (!channelMatched) {
      return {
        configured: true,
        status: "Gagal terhubung",
        channelUrl: SCHOOL_INFO.youtubeChannelUrl,
        channelId: targetChannelId,
        verifiedChannelId,
        verifiedChannelTitle,
        channelMatched: false,
        clientIdConfigured,
        clientSecretConfigured,
        refreshTokenConfigured,
        channelIdConfigured,
        message: `Token valid untuk channel "${verifiedChannelTitle || verifiedChannelId}" (${verifiedChannelId}), tetapi tidak cocok dengan channel target ${targetChannelId}.`,
        checkedAt
      };
    }
    return {
      configured: true,
      status: "Terhubung",
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId,
      verifiedChannelTitle,
      channelMatched: true,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: `Kanal YouTube "${verifiedChannelTitle || targetChannelId}" (${verifiedChannelId}) berhasil diverifikasi dan siap digunakan.`,
      checkedAt
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Kesalahan jaringan tidak diketahui";
    return {
      configured: true,
      status: "Gagal terhubung",
      channelUrl: SCHOOL_INFO.youtubeChannelUrl,
      channelId: targetChannelId,
      verifiedChannelId: null,
      verifiedChannelTitle: null,
      channelMatched: false,
      clientIdConfigured,
      clientSecretConfigured,
      refreshTokenConfigured,
      channelIdConfigured,
      message: `Tidak dapat menjangkau server OAuth/YouTube Google: ${msg}`,
      checkedAt
    };
  }
}

// src/lib/tatib2026.ts
var ESCALATION_STEPS = [
  // Proses 1 — Wali Kelas
  {
    prosesNumber: 1,
    prosesLabel: "Proses 1",
    callLabel: "Panggilan I",
    threshold: 50,
    handlerRole: "wali_kelas",
    handlerLabel: "Wali Kelas",
    actionText: "Siswa yang bersangkutan dipanggil dan diberikan point dan dicatat dalam buku perkembangan siswa.",
    warningLevel: "Pembinaan",
    notifyRoles: ["wali_kelas"]
  },
  {
    prosesNumber: 1,
    prosesLabel: "Proses 1",
    callLabel: "Panggilan II",
    threshold: 75,
    handlerRole: "wali_kelas",
    handlerLabel: "Wali Kelas",
    actionText: "Siswa yang bersangkutan dipanggil dan diberikan point dan dicatat dalam buku perkembangan siswa.",
    warningLevel: "Pembinaan",
    notifyRoles: ["wali_kelas", "guru_bk"]
  },
  {
    prosesNumber: 1,
    prosesLabel: "Proses 1",
    callLabel: "Panggilan III",
    threshold: 100,
    handlerRole: "wali_kelas",
    handlerLabel: "Wali Kelas",
    actionText: "Siswa yang bersangkutan dipanggil dan diberikan point dan dicatat dalam buku perkembangan siswa.",
    warningLevel: "Pembinaan",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan"]
  },
  // Proses 2 — Bimbingan Konseling (BK)
  {
    prosesNumber: 2,
    prosesLabel: "Proses 2",
    callLabel: "Panggilan I",
    threshold: 125,
    handlerRole: "guru_bk",
    handlerLabel: "Bimbingan Konseling (BK)",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk mendapatkan informasi mengenai disiplin.",
    warningLevel: "Informasi Disiplin",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan"]
  },
  {
    prosesNumber: 2,
    prosesLabel: "Proses 2",
    callLabel: "Panggilan II",
    threshold: 150,
    handlerRole: "guru_bk",
    handlerLabel: "Bimbingan Konseling (BK)",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk mendapatkan informasi mengenai disiplin.",
    warningLevel: "Informasi Disiplin",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan"]
  },
  {
    prosesNumber: 2,
    prosesLabel: "Proses 2",
    callLabel: "Panggilan III",
    threshold: 175,
    handlerRole: "guru_bk",
    handlerLabel: "Bimbingan Konseling (BK)",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk mendapatkan informasi mengenai disiplin.",
    warningLevel: "Informasi Disiplin",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan"]
  },
  // Proses 3 — Waka Kesiswaan
  {
    prosesNumber: 3,
    prosesLabel: "Proses 3",
    callLabel: "Panggilan I",
    threshold: 200,
    handlerRole: "waka_kesiswaan",
    handlerLabel: "Waka Kesiswaan",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN I.",
    warningLevel: "SP I",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah"]
  },
  {
    prosesNumber: 3,
    prosesLabel: "Proses 3",
    callLabel: "Panggilan II",
    threshold: 225,
    handlerRole: "waka_kesiswaan",
    handlerLabel: "Waka Kesiswaan",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN I.",
    warningLevel: "SP I",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah"]
  },
  {
    prosesNumber: 3,
    prosesLabel: "Proses 3",
    callLabel: "Panggilan III",
    threshold: 250,
    handlerRole: "waka_kesiswaan",
    handlerLabel: "Waka Kesiswaan",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN I.",
    warningLevel: "SP I",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah"]
  },
  // Proses 4 — Kepala Sekolah
  {
    prosesNumber: 4,
    prosesLabel: "Proses 4",
    callLabel: "Panggilan I",
    threshold: 300,
    handlerRole: "kepala_sekolah",
    handlerLabel: "Kepala Sekolah",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN II.",
    warningLevel: "SP II",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah"]
  },
  {
    prosesNumber: 4,
    prosesLabel: "Proses 4",
    callLabel: "Panggilan II",
    threshold: 325,
    handlerRole: "kepala_sekolah",
    handlerLabel: "Kepala Sekolah",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN II.",
    warningLevel: "SP II",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah"]
  },
  {
    prosesNumber: 4,
    prosesLabel: "Proses 4",
    callLabel: "Panggilan III",
    threshold: 350,
    handlerRole: "kepala_sekolah",
    handlerLabel: "Kepala Sekolah",
    actionText: "Dipanggil orangtua bersama siswa yang bersangkutan untuk diberikan PERINGATAN II.",
    warningLevel: "SP II",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah", "rapat_dewan_guru"]
  },
  // Proses 5 — Rapat Dewan Guru
  {
    prosesNumber: 5,
    prosesLabel: "Proses 5",
    callLabel: "Panggilan I (Rapat dewan guru I)",
    threshold: 375,
    handlerRole: "rapat_dewan_guru",
    handlerLabel: "Rapat Dewan Guru I",
    actionText: "SURAT PERINGATAN KE III.",
    warningLevel: "SP III",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah", "rapat_dewan_guru"]
  },
  {
    prosesNumber: 5,
    prosesLabel: "Proses 5",
    callLabel: "Panggilan II (Rapat dewan guru II)",
    threshold: 400,
    handlerRole: "rapat_dewan_guru",
    handlerLabel: "Rapat Dewan Guru II",
    actionText: "SURAT PERINGATAN KE III.",
    warningLevel: "SP III",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah", "rapat_dewan_guru"]
  },
  {
    prosesNumber: 5,
    prosesLabel: "Proses 5",
    callLabel: "Panggilan III (Rapat dewan guru III)",
    threshold: 425,
    handlerRole: "rapat_dewan_guru",
    handlerLabel: "Rapat Dewan Guru III",
    actionText: "SURAT PERINGATAN KE III.",
    warningLevel: "SP III",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah", "rapat_dewan_guru"]
  },
  {
    prosesNumber: 5,
    prosesLabel: "Proses 5",
    callLabel: "Panggilan terakhir (Rapat dewan guru)",
    threshold: 450,
    handlerRole: "rapat_dewan_guru",
    handlerLabel: "Rapat Dewan Guru",
    actionText: "Dikembalikan kepada Orangtua.",
    warningLevel: "Dikembalikan",
    notifyRoles: ["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah", "rapat_dewan_guru"]
  }
];
var ROLE_LABEL_MAP = {
  wali_kelas: "Wali Kelas",
  guru_bk: "Bimbingan Konseling (BK)",
  waka_kesiswaan: "Waka Kesiswaan",
  kepala_sekolah: "Kepala Sekolah",
  rapat_dewan_guru: "Rapat Dewan Guru"
};
function getEscalationStatus(totalViolationPoints) {
  const pts = Math.max(0, Number(totalViolationPoints) || 0);
  let current = null;
  let next = null;
  for (const s of ESCALATION_STEPS) {
    if (pts >= s.threshold) {
      current = s;
    } else {
      next = s;
      break;
    }
  }
  if (!current) {
    return {
      step: null,
      nextStep: next,
      pointsToNext: next ? next.threshold - pts : null,
      statusLabel: pts > 0 ? "Terpantau (Di bawah ambang Proses 1 / 50 poin)" : "Baik / Tanpa Pelanggaran",
      tone: "safe",
      prosesNumber: 0,
      notifyRoles: []
    };
  }
  const toneByProses = {
    1: "info",
    2: "warning",
    3: "danger",
    4: "danger",
    5: "critical"
  };
  return {
    step: current,
    nextStep: next,
    pointsToNext: next ? next.threshold - pts : null,
    statusLabel: `${current.prosesLabel} \u2014 ${current.callLabel} (${current.handlerLabel})`,
    tone: toneByProses[current.prosesNumber],
    prosesNumber: current.prosesNumber,
    notifyRoles: current.notifyRoles
  };
}
var TATIB_2026_RULES = [
  // 1. ADAP TERHADAP GURU (2)
  {
    code: "AD-01",
    category: "Pelanggaran",
    rule_group: "Adap Terhadap Guru",
    title: "Melawan guru secara fisik, lisan dan tertulis baik secara langsung maupun di media sosial.",
    points: 100,
    handling_note: "Proses 1\u20135 sesuai akumulasi poin; pencatatan langsung Wali Kelas, BK & Waka Kesiswaan."
  },
  {
    code: "AD-02",
    category: "Pelanggaran",
    rule_group: "Adap Terhadap Guru",
    title: "Menghina, mengejek, mempermalukan, merendahkan, orang tua/guru/karyawan/TU/Kepala Sekolah/Pemerintah.",
    points: 100,
    handling_note: "Proses 1\u20135 sesuai akumulasi poin; pencatatan langsung Wali Kelas, BK & Waka Kesiswaan."
  },
  // 2. UPACARA (1)
  {
    code: "UP-01",
    category: "Pelanggaran",
    rule_group: "Upacara",
    title: "Peserta didik yang terlambat dan tidak mengikuti upacara pada hari senin tanpa seizin guru piket, wajib berdiri dan mengikuti upacara di lapangan depan sekolah.",
    points: 5,
    handling_note: "Berdiri & mengikuti upacara di lapangan depan sekolah; dicatat Guru Piket."
  },
  // 3. PAKAIAN/SERAGAM (7)
  {
    code: "PS-01",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Tidak mengenakan topi atau dasi pada saat upacara bendera.",
    points: 5,
    handling_note: "Teguran, pembinaan & pencatatan Guru Piket / Wali Kelas."
  },
  {
    code: "PS-02",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Tidak lengkap atribut baju seperti lambang OSIS, logo sekolah, lokasi, ikat pinggang, dasi dan papan nama.",
    points: 5,
    handling_note: "Wajib melengkapi atribut sesuai ketentuan seragam sekolah."
  },
  {
    code: "PS-03",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Berpakaian yang tidak sesuai dengan jadwal yang telah ditetapkan sekolah.",
    points: 5,
    handling_note: "Pembinaan Wali Kelas & Guru Piket."
  },
  {
    code: "PS-04",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Peserta didik muslimah yang berjilbab disesuaikan dengan seragam yang diberikan sekolah, untuk baju batik dan baju muslim putih untuk seragam abu putih, dan coklat untuk pramuka.",
    points: 5,
    handling_note: "Pembinaan kerapian seragam muslimah sesuai ketentuan."
  },
  {
    code: "PS-05",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Rok untuk seragam perempuan adalah rok plisket bukan rok span, dan rok span digunakan untuk kegiatan pramuka atas izin dari pembina pramuka.",
    points: 5,
    handling_note: "Pembinaan seragam oleh Wali Kelas / Pembina Pramuka."
  },
  {
    code: "PS-06",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Baju yang tidak dimasukkan kecuali pakaian melayu dan olah raga.",
    points: 5,
    handling_note: "Dirapikan langsung di tempat & pencatatan poin."
  },
  {
    code: "PS-07",
    category: "Pelanggaran",
    rule_group: "Pakaian / Seragam",
    title: "Warna sepatu minimal 90% hitam.",
    points: 5,
    handling_note: "Pembinaan & wajib menyesuaikan warna sepatu minimal 90% hitam."
  },
  // 4. TATA TERTIB KEGIATAN BELAJAR MENGAJAR (TATIB KBM) (5)
  {
    code: "KB-01",
    category: "Pelanggaran",
    rule_group: "Tatib KBM",
    title: "Peserta didik yang terlambat masuk ruangan setelah bel berbunyi lebih dari 5 menit tanpa izin guru mata pelajaran (lapor ke Piket).",
    points: 5,
    handling_note: "Lapor ke Guru Piket untuk mendapatkan surat izin masuk."
  },
  {
    code: "KB-02",
    category: "Pelanggaran",
    rule_group: "Tatib KBM",
    title: "Peserta didik yang keluar pada saat KBM berlangsung tidak sesuai dengan izin keperluannya dari guru mata pelajaran.",
    points: 10,
    handling_note: "Dicatat Guru Mapel / Guru Piket dan diteruskan ke Wali Kelas."
  },
  {
    code: "KB-03",
    category: "Pelanggaran",
    rule_group: "Tatib KBM",
    title: "Penggunaan alat komunikasi pada saat KBM berlangsung akan disita sekolah dengan menandatangani surat sita dari guru mata pelajaran, dan diketahui wali kelas.",
    points: 5,
    handling_note: "Disita sekolah dengan surat sita dari Guru Mapel diketahui Wali Kelas."
  },
  {
    code: "KB-04",
    category: "Pelanggaran",
    rule_group: "Tatib KBM",
    title: "Peserta didik yang dengan sengaja tidak mengikuti proses pembelajaran mata pelajaran tertentu dianggap alfa pada mata pelajaran tersebut.",
    points: 20,
    handling_note: "Dicatat alfa pada mata pelajaran terkait & dilaporkan ke Wali Kelas."
  },
  {
    code: "KB-05",
    category: "Pelanggaran",
    rule_group: "Tatib KBM",
    title: "Keterlambatan seluruh kelas dalam mengikuti KBM karena alasan tertentu (misal: TIK, olah raga, dll.) dibicarakan dengan guru yang bersangkutan.",
    points: 0,
    handling_note: "Dibicarakan bersama guru mata pelajaran terkait (tanpa poin otomatis)."
  },
  // 5. PERIZINAN (4)
  {
    code: "IZ-01",
    category: "Pelanggaran",
    rule_group: "Perizinan",
    title: "Siswa yang tidak masuk tanpa keterangan dianggap alpa.",
    points: 20,
    handling_note: "Dicatat alpa oleh Guru Piket / Wali Kelas."
  },
  {
    code: "IZ-02",
    category: "Pelanggaran",
    rule_group: "Perizinan",
    title: "Peserta didik hanya diberikan izin untuk alasan apapun paling lama 3 hari dan selebihnya akan diberikan sanksi alfa, kecuali musibah.",
    points: 10,
    handling_note: "Izin lebih dari 3 hari dikenakan sanksi alfa kecuali musibah."
  },
  {
    code: "IZ-03",
    category: "Pelanggaran",
    rule_group: "Perizinan",
    title: "Peserta didik yang sudah ditugaskan mewakili sekolah tetapi tidak melaksanakan kegiatan tersebut akan dipanggil walikelas dan waka kesiswaan.",
    points: 10,
    handling_note: "Pemanggilan oleh Wali Kelas dan Waka Kesiswaan."
  },
  {
    code: "IZ-04",
    category: "Pelanggaran",
    rule_group: "Perizinan",
    title: "Peserta didik yang tidak masuk dikarenakan sakit lebih dari 2 hari wajib menyertakan surat dokter.",
    points: 0,
    handling_note: "Ketentuan wajib: lampirkan surat dokter jika sakit lebih dari 2 hari."
  },
  // 6. KETERLAMBATAN (3)
  {
    code: "KT-01",
    category: "Pelanggaran",
    rule_group: "Keterlambatan",
    title: "Peserta didik yang terlambat tanpa konfirmasi kepada wali kelas diperbolehkan mengikuti KBM setelah menyelesaikan tugas dari guru piket setelah jam pelajaran pertama dengan membawa surat izin masuk, apabila diulangi 3 kali akan dipulangkan pada keterlambatan ke-4 dengan pemberitahuan kepada orang tua (diusahakan untuk dijemput orang tua).",
    points: 5,
    handling_note: "Tugas Guru Piket + surat izin masuk. Terlambat ke-4 dipulangkan dengan pemberitahuan/dijemput orang tua."
  },
  {
    code: "KT-02",
    category: "Pelanggaran",
    rule_group: "Keterlambatan",
    title: "Peserta didik yang terlambat dengan konfirmasi (sebelum pukul 07.15 WIB) kepada wali kelas diperbolehkan mengikuti KBM setelah membawa surat izin masuk.",
    points: 0,
    handling_note: "Wajib konfirmasi sebelum 07.15 WIB & membawa surat izin masuk."
  },
  {
    code: "KT-03",
    category: "Pelanggaran",
    rule_group: "Keterlambatan",
    title: "Keterlambatan karena hal-hal tertentu (misal: hujan, banjir, bencana alam lainnya, demonstrasi, dll.) akan diputuskan sesuai dengan kesepakatan dari majelis guru.",
    points: 0,
    handling_note: "Diputuskan sesuai kesepakatan majelis guru."
  },
  // 7. KEBERSIHAN (3)
  {
    code: "BR-01",
    category: "Pelanggaran",
    rule_group: "Kebersihan",
    title: "Siswa yang tidak melaksanakan piket sesuai jadwal yang telah ditentukan akan dipanggil wali kelas untuk pembinaan.",
    points: 5,
    handling_note: "Pemanggilan dan pembinaan oleh Wali Kelas."
  },
  {
    code: "BR-02",
    category: "Pelanggaran",
    rule_group: "Kebersihan",
    title: "Kelas yang tidak menjaga kebersihannya akan diberitahukan kepada walikelas untuk mendapatkan sanksi dari wali kelas.",
    points: 5,
    handling_note: "Diberitahukan kepada Wali Kelas untuk pembinaan/sanksi kelas."
  },
  {
    code: "BR-03",
    category: "Pelanggaran",
    rule_group: "Kebersihan",
    title: "Membuang atau meninggalkan sampah sembarangan.",
    points: 5,
    handling_note: "Ambil sampah, buang ke tempatnya & pencatatan poin."
  },
  // 8. KEGIATAN KEAGAMAAN (4)
  {
    code: "AG-01",
    category: "Pelanggaran",
    rule_group: "Kegiatan Keagamaan",
    title: "Peserta didik wajib menjalankan ibadah sesuai dengan agamanya masing-masing (sholat dhuhur berjamaah).",
    points: 0,
    handling_note: "Kewajiban ibadah harian (pembinaan karakter keagamaan)."
  },
  {
    code: "AG-02",
    category: "Pelanggaran",
    rule_group: "Kegiatan Keagamaan",
    title: "15 menit sebelum pembelajaran wajib membaca kitab suci Al Qur'an dipandu oleh guru jam pertama (non muslim menyesuaikan).",
    points: 0,
    handling_note: "Pembiasaan literasi kitab suci sebelum jam pertama."
  },
  {
    code: "AG-03",
    category: "Pelanggaran",
    rule_group: "Kegiatan Keagamaan",
    title: "Pada hari Jum'at peserta didik laki-laki wajib mengikuti sholat Jum'at berjamaah dan perempuan mengikuti kajian keagamaan di sekolah (non muslim menyesuaikan).",
    points: 0,
    handling_note: "Kewajiban kegiatan keagamaan hari Jumat."
  },
  {
    code: "AG-04",
    category: "Pelanggaran",
    rule_group: "Kegiatan Keagamaan",
    title: "Pada bulan suci Ramadhan seluruh peserta didik wajib mengikuti kegiatan pesantren kilat (non muslim menyesuaikan).",
    points: 0,
    handling_note: "Kewajiban kegiatan pesantren kilat bulan Ramadhan."
  },
  // 9. TATA TERTIB PERGAULAN (14)
  {
    code: "PG-01",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Peserta didik SMA Negeri 2 Buay Bahuga yang mengkonsumsi narkoba, minum-minuman keras, ngelem dan sebagai provokator perkelahian yang berdampak besar akan dipanggil orang tua dan dikeluarkan dari sekolah.",
    points: 450,
    handling_note: "SANKSI LANGSUNG: KELUAR. Dipanggil orang tua & dikembalikan kepada orang tua melalui Kepala Sekolah dan Rapat Dewan Guru (Proses 5 \u2014 Panggilan Terakhir).",
    isDirectExpulsion: true
  },
  {
    code: "PG-02",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Pergaulan seks bebas, hamil atau menghamili, dipanggil orang tua.",
    points: 450,
    handling_note: "SANKSI LANGSUNG: KELUAR. Dipanggil orang tua & dikembalikan kepada orang tua melalui Kepala Sekolah dan Rapat Dewan Guru (Proses 5 \u2014 Panggilan Terakhir).",
    isDirectExpulsion: true
  },
  {
    code: "PG-03",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Merokok atau kedapatan mengenakan seragam sekolah baik di dalam maupun di luar sekolah dengan pemberitahuan orang tua / wali.",
    points: 20,
    handling_note: "Pemberitahuan kepada orang tua / wali dan pembinaan berjenjang."
  },
  {
    code: "PG-04",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Melakukan perkelahian/tawuran baik di dalam maupun di luar sekolah.",
    points: 0,
    handling_note: "Kolom poin kosong pada dokumen resmi: diproses & diberi poin sesuai tingkat kesalahan dan dampak (NB Tatib)."
  },
  {
    code: "PG-05",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Mencemarkan nama baik SMA NEGERI 2 BUAY BAHUGA.",
    points: 0,
    handling_note: "Kolom poin kosong pada dokumen resmi: diproses & diberi poin sesuai tingkat kesalahan dan dampak (NB Tatib)."
  },
  {
    code: "PG-06",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Membawa senjata tajam yang tidak berhubungan dengan KBM akan disita dan tidak dikembalikan.",
    points: 50,
    handling_note: "Senjata tajam disita dan tidak dikembalikan; eskalasi minimal Proses 1."
  },
  {
    code: "PG-07",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Memanjat pagar sekolah untuk tujuan yang tidak baik/tidak ber-etika.",
    points: 50,
    handling_note: "Pembinaan Wali Kelas / BK / Waka Kesiswaan (eskalasi minimal Proses 1)."
  },
  {
    code: "PG-08",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Memberikan keterangan palsu atau berbohong dalam suatu kesaksian.",
    points: 50,
    handling_note: "Pembinaan Wali Kelas / BK / Waka Kesiswaan (eskalasi minimal Proses 1)."
  },
  {
    code: "PG-09",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Membawa tamu tanpa seizin guru piket atau pihak sekolah.",
    points: 50,
    handling_note: "Pembinaan oleh Guru Piket, Wali Kelas & Waka Kesiswaan."
  },
  {
    code: "PG-10",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Siswa yang tidak menjaga etika dan pergaulan akan dipanggil orang tua oleh BK/Waka kesiswaan, sepengetahuan wali kelas.",
    points: 0,
    handling_note: "Pemanggilan orang tua oleh BK/Waka Kesiswaan sepengetahuan Wali Kelas (poin sesuai tingkat kesalahan)."
  },
  {
    code: "PG-11",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Peserta didik yang melakukan pemerasan/pemalakan/intimidasi terhadap peserta didik lain baik di lingkungan sekolah maupun di luar.",
    points: 25,
    handling_note: "Penanganan Wali Kelas, BK & Waka Kesiswaan."
  },
  {
    code: "PG-12",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Peserta didik yang melakukan tindakan pencurian baik di lingkungan sekolah maupun di luar.",
    points: 100,
    handling_note: "Penanganan langsung Wali Kelas, BK, Waka Kesiswaan & pemberitahuan orang tua."
  },
  {
    code: "PG-13",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Memfoto atau membuat konten yang bersifat pornografi.",
    points: 75,
    handling_note: "Penanganan BK & Waka Kesiswaan serta pemanggilan orang tua."
  },
  {
    code: "PG-14",
    category: "Pelanggaran",
    rule_group: "Tata Tertib Pergaulan",
    title: "Mengupload atau mengunggah konten-konten yang bersifat asusila.",
    points: 75,
    handling_note: "Penanganan BK & Waka Kesiswaan serta pemanggilan orang tua."
  },
  // 10. PENAMPILAN DIRI (9)
  {
    code: "PD-01",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Rambut peserta didik laki-laki yang tidak berukuran 3, 2, dan 1 cm akan dipotong pihak sekolah.",
    points: 5,
    handling_note: "Dipangkas/dipotong pihak sekolah sesuai ukuran 3-2-1 cm."
  },
  {
    code: "PD-02",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Rambut yang dicat selain warna hitam diwajibkan untuk menghitamkan kembali.",
    points: 5,
    handling_note: "Wajib menghitamkan rambut kembali."
  },
  {
    code: "PD-03",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Rambut peserta didik perempuan yang panjang wajib dirapikan/diikat.",
    points: 0,
    handling_note: "Pembinaan kerapian penampilan diri."
  },
  {
    code: "PD-04",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Peserta didik laki-laki yang memiliki kumis, jenggot dan jambang wajib dipotong.",
    points: 0,
    handling_note: "Wajib dipotong/dirapikan."
  },
  {
    code: "PD-05",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Tidak diperkenankan pakai bulu mata, kuku tidak boleh dicat dan tidak boleh panjang.",
    points: 5,
    handling_note: "Wajib dibersihkan/dipotong sesuai ketentuan."
  },
  {
    code: "PD-06",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Penggunaan make up tidak dibenarkan secara berlebihan (harus dibersihkannya).",
    points: 5,
    handling_note: "Wajib dibersihkan di sekolah."
  },
  {
    code: "PD-07",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Pemakaian aksesoris untuk laki-laki tidak diperbolehkan selain jam tangan, bagi peserta didik perempuan aksesoris tidak boleh berlebihan, pihak sekolah akan menyitanya dan diambil oleh orang tua.",
    points: 0,
    handling_note: "Disita sekolah dan diambil oleh orang tua."
  },
  {
    code: "PD-08",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Tidak boleh bertindik khusus untuk laki-laki, bertato atau lukisan lain pada tubuhnya.",
    points: 0,
    handling_note: "Pembinaan khusus Wali Kelas, BK & Waka Kesiswaan."
  },
  {
    code: "PD-09",
    category: "Pelanggaran",
    rule_group: "Penampilan Diri",
    title: "Pemakaian seragam sekolah yang tidak sesuai dengan ketentuan yang berlaku di sekolah (terlalu ketat).",
    points: 10,
    handling_note: "Wajib mengganti/memperbaiki ukuran seragam sesuai ketentuan."
  },
  // 11. INFORMASI DAN KOMUNIKASI (4)
  {
    code: "IK-01",
    category: "Pelanggaran",
    rule_group: "Informasi dan Komunikasi",
    title: "Tidak diperkenankan membawa handphone di sekolah; jika ketahuan membawa akan disita dan yang boleh mengambil orang tua. (Smartphone diperbolehkan apabila mendapat izin Guru).",
    points: 0,
    handling_note: "Disita sekolah dan hanya boleh diambil oleh orang tua."
  },
  {
    code: "IK-02",
    category: "Pelanggaran",
    rule_group: "Informasi dan Komunikasi",
    title: "Membawa komik, DVD, VCD, atau elektronik lain yang berisi pornografi dipanggil orang tua / wali.",
    points: 100,
    handling_note: "Disita dan dipanggil orang tua / wali."
  },
  {
    code: "IK-03",
    category: "Pelanggaran",
    rule_group: "Informasi dan Komunikasi",
    title: "Pihak sekolah akan mengadakan razia sewaktu-waktu terhadap barang bawaan peserta didik, yang tidak berhubungan dengan KBM akan disita dan yang mengambil orang tua.",
    points: 0,
    handling_note: "Barang non-KBM disita saat razia dan diambil oleh orang tua."
  },
  {
    code: "IK-04",
    category: "Pelanggaran",
    rule_group: "Informasi dan Komunikasi",
    title: "Kehilangan barang-barang berharga bukan tanggung jawab sekolah tetapi perlu dilaporkan untuk diproses lebih lanjut.",
    points: 0,
    handling_note: "Laporkan ke Guru Piket / Wali Kelas / Waka Kesiswaan untuk ditindaklanjuti."
  },
  // 12. SARANA TRANSPORTASI (2)
  {
    code: "ST-01",
    category: "Pelanggaran",
    rule_group: "Sarana Transportasi",
    title: "Kendaraan peserta didik wajib dalam keadaan standart seperti knalpot, dan aksesoris lainnya. Khusus knalpot yang tidak standart akan dilepas dan disita, bisa diambil kembali oleh orang tuanya.",
    points: 0,
    handling_note: "Knalpot tidak standar dilepas, disita, dan hanya dapat diambil orang tua."
  },
  {
    code: "ST-02",
    category: "Pelanggaran",
    rule_group: "Sarana Transportasi",
    title: "Peserta didik yang tidak memarkirkan kendaraannya tidak rapi dan tidak pada tempatnya akan dikempeskan oleh pihak sekolah.",
    points: 0,
    handling_note: "Ban dikempeskan oleh pihak sekolah & penertiban parkir."
  },
  // 13. LINGKUNGAN SEKOLAH (3)
  {
    code: "LK-01",
    category: "Pelanggaran",
    rule_group: "Lingkungan Sekolah",
    title: "Peserta didik wajib menjaga kebersihan lingkungan diri dan sekolah dengan semboyan LISA (Lihat Sampah Ambil) Buang ke Tempatnya.",
    points: 0,
    handling_note: "Pembiasaan budaya bersih LISA di lingkungan sekolah."
  },
  {
    code: "LK-02",
    category: "Pelanggaran",
    rule_group: "Lingkungan Sekolah",
    title: "Peserta didik bertanggung jawab terhadap kebersihan lingkungan radius 2 m\xB2.",
    points: 0,
    handling_note: "Tanggung jawab kebersihan area belajar/radius 2 m\xB2."
  },
  {
    code: "LK-03",
    category: "Pelanggaran",
    rule_group: "Lingkungan Sekolah",
    title: "Sewaktu-waktu akan dilaksanakan Gotong Royong Massal.",
    points: 0,
    handling_note: "Kewajiban partisipasi kegiatan Gotong Royong Massal."
  },
  // 14. HUBUNGAN SOSIAL DAN KEMASYARAKATAN (2)
  {
    code: "HS-01",
    category: "Pelanggaran",
    rule_group: "Hubungan Sosial & Kemasyarakatan",
    title: "Peserta didik mengamalkan 5S (Senyum, Sapa, Salam, Sopan dan Santun) kepada guru, tenaga kependidikan, tamu dan peserta didik lainnya.",
    points: 0,
    handling_note: "Pembiasaan karakter budaya 5S."
  },
  {
    code: "HS-02",
    category: "Pelanggaran",
    rule_group: "Hubungan Sosial & Kemasyarakatan",
    title: "Peserta didik yang melakukan tindakan meresahkan masyarakat baik secara individu maupun kelompok, di luar jam sekolah (trek-trekan, nongkrong-nongkrong, corat-coret tempat umum, dll) dipanggil orang tuanya.",
    points: 30,
    handling_note: "Rentang 30 s/d 100 poin sesuai tingkat kesalahan dan dampak; dipanggil orang tua.",
    pointRange: [30, 100]
  }
];

// server.ts
var app = express();
var PORT = Number(process.env.PORT || 3e3);
app.set("trust proxy", 1);
app.use(express.json({ limit: "15mb" }));
app.use((req, res, next) => {
  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  if (!acceptEncoding.includes("gzip") || req.method === "HEAD") {
    next();
    return;
  }
  const origJson = res.json.bind(res);
  res.json = ((body) => {
    try {
      const jsonStr = JSON.stringify(body);
      if (jsonStr.length < 1500 || res.headersSent) {
        return origJson(body);
      }
      zlib2.gzip(Buffer.from(jsonStr, "utf8"), (err, compressed) => {
        if (err || res.headersSent) {
          origJson(body);
          return;
        }
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Vary", "Accept-Encoding");
        res.setHeader("Content-Length", String(compressed.length));
        res.end(compressed);
      });
      return res;
    } catch {
      return origJson(body);
    }
  });
  next();
});
var responseCache = /* @__PURE__ */ new Map();
function getCachedResponse(key) {
  const hit = responseCache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    responseCache.delete(key);
    return null;
  }
  return hit.payload;
}
function setCachedResponse(key, payload, ttlMs) {
  if (responseCache.size > 500) {
    const now = Date.now();
    for (const [k, v] of responseCache.entries()) {
      if (now > v.expiresAt) responseCache.delete(k);
    }
  }
  responseCache.set(key, { expiresAt: Date.now() + ttlMs, payload });
}
function invalidateCachedResponse(prefix) {
  for (const key of responseCache.keys()) {
    if (key.startsWith(prefix)) responseCache.delete(key);
  }
}
var ipBuckets = /* @__PURE__ */ new Map();
var aiIpBuckets = /* @__PURE__ */ new Map();
function checkRateBucket(store, key, limit, windowMs) {
  const now = Date.now();
  if (store.size > 4e3) {
    for (const [k, v] of store.entries()) {
      if (now > v.resetAt) store.delete(k);
    }
  }
  const existing = store.get(key);
  if (!existing || now > existing.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= limit) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1e3)) };
  }
  existing.count++;
  return { allowed: true, retryAfterSec: 0 };
}
app.use("/api", (req, res, next) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || "unknown");
  const general = checkRateBucket(ipBuckets, clientIp, 3e3, 6e4);
  if (!general.allowed) {
    res.setHeader("Retry-After", String(general.retryAfterSec));
    res.status(429).json({
      error: "TOO_MANY_REQUESTS",
      message: "Lalu lintas sedang sangat padat. Silakan tunggu beberapa detik lalu coba kembali."
    });
    return;
  }
  if (req.path.startsWith("/ai/")) {
    const aiLimit = checkRateBucket(aiIpBuckets, clientIp, 45, 6e4);
    if (!aiLimit.allowed) {
      res.setHeader("Retry-After", String(aiLimit.retryAfterSec));
      res.status(429).json({
        error: "AI_BUSY",
        message: "Layanan AI sedang melayani banyak permintaan bersamaan. Mohon tunggu sebentar lalu coba lagi."
      });
      return;
    }
  }
  next();
});
app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});
var PRIMARY_OWNER_EMAILS = [
  "d2m.kirana@gmail.com",
  "dedisutanto72@guru.sma.belajar.id"
];
var PRIMARY_OWNER_GROUP = "dedi_sutanto";
var PRIMARY_OWNER_NAME = "Dedi Sutanto, S.E.";
var PRIMARY_OWNER_NIP = "19821227 202421 1 008";
function isPrimaryOwnerEmail(email) {
  const clean = String(email || "").trim().toLowerCase();
  return PRIMARY_OWNER_EMAILS.includes(clean);
}
function getOwnerGroup(email) {
  return isPrimaryOwnerEmail(email) ? PRIMARY_OWNER_GROUP : null;
}
function isMissingRelationError(err) {
  if (!err) return false;
  const code = String(err.code || "");
  const msg = String(err.message || "").toLowerCase();
  return code === "42P01" || code === "PGRST205" || msg.includes("could not find the table") || msg.includes("does not exist");
}
function getBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) return null;
  const token = header.slice(7).trim();
  return token || null;
}
function requireSupabaseAdmin(res) {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({
      error: "SUPABASE_NOT_CONFIGURED",
      message: "Database Supabase belum dikonfigurasi. Tambahkan SUPABASE_URL, SUPABASE_ANON_KEY, dan SUPABASE_SERVICE_ROLE_KEY di Settings > Secrets sebelum menyimpan atau membaca data sekolah."
    });
    return null;
  }
  return admin;
}
var AUTH_CACHE_TTL_MS = 45e3;
var AUTH_CACHE_MAX = 2500;
var authUserCache = /* @__PURE__ */ new Map();
function hashBearerToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}
function invalidateAuthCacheByToken(token) {
  authUserCache.delete(hashBearerToken(token));
}
async function resolveAuthUser(req) {
  const token = getBearerToken(req);
  if (!token) return null;
  const tokenKey = hashBearerToken(token);
  const cached = authUserCache.get(tokenKey);
  if (cached && Date.now() < cached.expiresAt) {
    return cached.user;
  }
  const anon = createSupabaseAnonClient();
  const admin = createSupabaseAdminClient();
  if (!anon || !admin) return null;
  const { data, error } = await anon.auth.getUser(token);
  if (error || !data.user) {
    authUserCache.delete(tokenKey);
    return null;
  }
  const [{ data: profile }, { data: rolesRows }] = await Promise.all([
    admin.from("profiles").select("full_name, email, nip").eq("id", data.user.id).maybeSingle(),
    admin.from("user_roles").select("role").eq("user_id", data.user.id)
  ]);
  const userEmail = String(profile?.email || data.user.email || "").trim();
  const isOwner = isPrimaryOwnerEmail(userEmail);
  const rawName = String(profile?.full_name || data.user.user_metadata?.full_name || "").trim();
  const fullName = rawName && rawName.toLowerCase() !== userEmail.toLowerCase() ? rawName : isOwner ? PRIMARY_OWNER_NAME : userEmail || "Pengguna";
  const nip = profile?.nip || (isOwner ? PRIMARY_OWNER_NIP : null);
  const user = {
    id: data.user.id,
    email: userEmail,
    fullName,
    nip,
    roles: (rolesRows || []).map((r) => r.role),
    accessToken: token,
    isPrimaryOwner: isOwner,
    storageMode: isOwner ? "supabase" : "default"
  };
  if (authUserCache.size >= AUTH_CACHE_MAX) {
    const now = Date.now();
    for (const [k, v] of authUserCache.entries()) {
      if (now >= v.expiresAt) authUserCache.delete(k);
    }
    if (authUserCache.size >= AUTH_CACHE_MAX) {
      const firstKey = authUserCache.keys().next().value;
      if (firstKey) authUserCache.delete(firstKey);
    }
  }
  authUserCache.set(tokenKey, { expiresAt: Date.now() + AUTH_CACHE_TTL_MS, user });
  return user;
}
async function requireAuth(req, res, next) {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  try {
    const user = await resolveAuthUser(req);
    if (!user) {
      res.status(401).json({
        error: "UNAUTHORIZED",
        message: "Sesi Anda belum terautentikasi atau telah berakhir. Silakan masuk terlebih dahulu."
      });
      return;
    }
    req.authUser = user;
    next();
  } catch (err) {
    next(err);
  }
}
function requireRoles(allowedRoles) {
  return (req, res, next) => {
    const user = req.authUser;
    if (!user) {
      res.status(401).json({ error: "UNAUTHORIZED", message: "Silakan masuk terlebih dahulu." });
      return;
    }
    const ok = user.roles.some((r) => allowedRoles.includes(r) || r === "admin_sekolah");
    if (!ok) {
      res.status(403).json({
        error: "FORBIDDEN",
        message: "Anda tidak memiliki hak akses untuk melakukan tindakan pada ruang ini."
      });
      return;
    }
    next();
  };
}
async function writeAuditLog(params) {
  const admin = createSupabaseAdminClient();
  if (!admin) return;
  try {
    await admin.from("audit_logs").insert({
      actor_user_id: params.user?.id || null,
      actor_name: params.user?.fullName || "Sistem",
      action: params.action,
      entity_name: params.entityName,
      entity_id: params.entityId || null,
      detail: params.detail || {}
    });
  } catch {
  }
}
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, timestamp: (/* @__PURE__ */ new Date()).toISOString() });
});
function isAiStudioEnvironment(req) {
  if (process.env.RAILWAY_ENVIRONMENT || process.env.RAILWAY_PUBLIC_DOMAIN || process.env.RENDER || process.env.VERCEL) {
    return false;
  }
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  return host.startsWith("localhost") || host.startsWith("127.0.0.1") || host.startsWith("ais-dev-") || host.includes("aistudio.google.com");
}
app.get("/api/system/status", async (req, res) => {
  const showSqlMigrations = isAiStudioEnvironment(req);
  const cached = getCachedResponse("system_status");
  if (cached) {
    res.json({ ...cached, showSqlMigrations });
    return;
  }
  const [supabase, youtube] = await Promise.all([
    checkSupabaseConnection(),
    checkYouTubeConnection(false)
  ]);
  const payload = {
    school: SCHOOL_INFO,
    supabase,
    gemini: {
      configured: isGeminiConfigured(),
      status: isGeminiConfigured() ? "Terhubung" : "Belum dikonfigurasi",
      model: "gemini-helium"
    },
    youtube,
    activationCodesConfigured: {
      tataUsaha: Boolean((process.env.TU_INITIAL_PASSWORD || "").trim()),
      guru: Boolean((process.env.TEACHER_INITIAL_PASSWORD || "").trim())
    }
  };
  setCachedResponse("system_status", payload, 2e4);
  res.json({ ...payload, showSqlMigrations });
});
app.post("/api/youtube/test", async (_req, res) => {
  const result = await checkYouTubeConnection(true);
  res.json({ youtube: result });
});
app.get("/api/reference/metadata", (_req, res) => {
  res.json({
    school: SCHOOL_INFO,
    classrooms: CLASSROOMS_LIST,
    subjects: SUBJECTS_LIST,
    osnBranches: OSN_BRANCHES
  });
});
app.get("/api/migrations/:filename", (req, res) => {
  if (!isAiStudioEnvironment(req)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "File migrasi SQL disembunyikan pada akses publik."
    });
    return;
  }
  const allowed = [
    "001_initial_schema.sql",
    "002_rls_policies.sql",
    "003_seed_reference.sql",
    "004_media_links.sql",
    "005_operasional_harian.sql",
    "006_absensi_guru.sql",
    "007_koordinasi_waka_dan_poin.sql",
    "008_tatib_dan_pembinaan_berjenjang.sql",
    "009_teacher_assignments_columns.sql",
    "010_supabase_app_data_storage.sql"
  ];
  const file = String(req.params.filename || "");
  if (!allowed.includes(file)) {
    res.status(404).json({ error: "NOT_FOUND", message: "File migrasi tidak ditemukan." });
    return;
  }
  const baseDir = path.resolve(process.cwd(), "supabase", "migrations");
  const resolved = path.resolve(baseDir, file);
  if (!resolved.startsWith(baseDir + path.sep) || !fs.existsSync(resolved)) {
    res.status(404).json({ error: "NOT_FOUND", message: "File migrasi belum tersedia di server." });
    return;
  }
  const content = fs.readFileSync(resolved, "utf-8");
  res.setHeader("Content-Type", "text/sql; charset=utf-8");
  res.setHeader("Content-Disposition", `attachment; filename="${file}"`);
  res.setHeader("Cache-Control", "no-store");
  res.send(content);
});
var loginSchema = z.object({
  email: z.string().email("Format email tidak valid."),
  password: z.string().min(1, "Kata sandi wajib diisi.")
});
app.post("/api/auth/login", async (req, res) => {
  const anon = createSupabaseAnonClient();
  const admin = createSupabaseAdminClient();
  if (!anon || !admin) {
    res.status(503).json({
      error: "SUPABASE_NOT_CONFIGURED",
      message: "Supabase Auth belum dikonfigurasi. Tambahkan SUPABASE_URL, SUPABASE_ANON_KEY, dan SUPABASE_SERVICE_ROLE_KEY di Settings > Secrets."
    });
    return;
  }
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data tidak valid." });
    return;
  }
  const { data, error } = await anon.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password
  });
  if (error || !data.session || !data.user) {
    res.status(401).json({
      error: "AUTH_FAILED",
      message: "Email atau kata sandi tidak sesuai, atau akun belum diaktifkan."
    });
    return;
  }
  const [{ data: profile }, { data: rolesRows }] = await Promise.all([
    admin.from("profiles").select("full_name, email, nip, must_change_password").eq("id", data.user.id).maybeSingle(),
    admin.from("user_roles").select("role").eq("user_id", data.user.id)
  ]);
  const roles = (rolesRows || []).map((r) => r.role);
  const userEmail = String(profile?.email || data.user.email || "").trim();
  const isOwner = isPrimaryOwnerEmail(userEmail);
  const rawName = String(profile?.full_name || data.user.user_metadata?.full_name || "").trim();
  const fullName = rawName && rawName.toLowerCase() !== userEmail.toLowerCase() ? rawName : isOwner ? PRIMARY_OWNER_NAME : userEmail || "";
  const nip = profile?.nip || (isOwner ? PRIMARY_OWNER_NIP : null);
  if (isOwner && (!profile?.full_name || !profile?.nip)) {
    try {
      await admin.from("profiles").upsert({
        id: data.user.id,
        full_name: fullName,
        email: userEmail,
        nip,
        must_change_password: Boolean(profile?.must_change_password)
      });
    } catch {
    }
  }
  await syncTeacherRecordOnAuth(admin, {
    userId: data.user.id,
    fullName,
    email: userEmail,
    nip,
    roles
  });
  res.json({
    accessToken: data.session.access_token,
    user: {
      id: data.user.id,
      email: userEmail,
      fullName,
      nip,
      mustChangePassword: Boolean(profile?.must_change_password),
      roles,
      isPrimaryOwner: isOwner,
      storageMode: isOwner ? "supabase" : "default"
    }
  });
});
var activateStaffSchema = z.object({
  fullName: z.string().min(2, "Nama lengkap minimal 2 karakter."),
  email: z.string().email("Email tidak valid."),
  activationCode: z.string().min(1, "Kode aktivasi sementara wajib diisi."),
  newPassword: z.string().min(8, "Kata sandi baru minimal 8 karakter."),
  confirmPassword: z.string().min(8),
  category: z.enum(["tata_usaha", "guru"]),
  nip: z.string().optional(),
  roles: z.array(z.string()).optional()
});
app.post("/api/auth/activate-staff", async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = activateStaffSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data aktivasi tidak valid." });
    return;
  }
  const { fullName, email, activationCode, newPassword, confirmPassword, category, nip, roles } = parsed.data;
  if (newPassword !== confirmPassword) {
    res.status(400).json({ error: "PASSWORD_MISMATCH", message: "Konfirmasi kata sandi tidak cocok." });
    return;
  }
  const expectedCode = category === "tata_usaha" ? (process.env.TU_INITIAL_PASSWORD || "").trim() : (process.env.TEACHER_INITIAL_PASSWORD || "").trim();
  if (!expectedCode) {
    res.status(503).json({
      error: "ACTIVATION_NOT_CONFIGURED",
      message: category === "tata_usaha" ? "Kode aktivasi sementara TU belum diatur pada server (TU_INITIAL_PASSWORD). Hubungi administrator sekolah." : "Kode aktivasi sementara Guru belum diatur pada server (TEACHER_INITIAL_PASSWORD). Hubungi administrator sekolah."
    });
    return;
  }
  const a = Buffer.from(activationCode);
  const b = Buffer.from(expectedCode);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(403).json({ error: "INVALID_CODE", message: "Kode aktivasi sementara tidak valid." });
    return;
  }
  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password: newPassword,
    email_confirm: true,
    user_metadata: { full_name: fullName }
  });
  if (createErr || !created.user) {
    res.status(400).json({
      error: "USER_CREATE_FAILED",
      message: createErr?.message || "Gagal membuat akun pengguna baru."
    });
    return;
  }
  await admin.from("profiles").insert({
    id: created.user.id,
    full_name: fullName,
    email,
    nip: nip || null,
    must_change_password: false
  });
  const allowedTeacherRoles = [
    "guru_mapel",
    "guru_piket",
    "wali_kelas",
    "guru_bk",
    "waka_kurikulum",
    "waka_kesiswaan",
    "waka_sarpras",
    "waka_humas",
    "pengawas_ujian",
    "pembimbing_osn",
    "pembina_osis",
    "pembina_ekskul"
  ];
  const assignRoles = category === "tata_usaha" ? ["tata_usaha"] : (roles || ["guru_mapel"]).filter((r) => allowedTeacherRoles.includes(r));
  const finalRoles = assignRoles.length > 0 ? assignRoles : [category === "tata_usaha" ? "tata_usaha" : "guru_mapel"];
  for (const role of finalRoles) {
    await admin.from("user_roles").insert({ user_id: created.user.id, role });
  }
  if (category === "guru" || isPrimaryOwnerEmail(email)) {
    const ownerDefaultName = isPrimaryOwnerEmail(email) ? PRIMARY_OWNER_NAME : fullName;
    const ownerDefaultNip = isPrimaryOwnerEmail(email) ? nip || PRIMARY_OWNER_NIP : nip || null;
    await syncTeacherRecordOnAuth(admin, {
      userId: created.user.id,
      fullName: fullName.trim() || ownerDefaultName,
      email,
      nip: ownerDefaultNip,
      roles: finalRoles
    });
  }
  await writeAuditLog({
    action: "ACTIVATE_ACCOUNT",
    entityName: "profiles",
    entityId: created.user.id,
    detail: { category, email, roles: finalRoles }
  });
  res.status(201).json({
    message: "Akun berhasil diaktifkan dengan kata sandi pribadi Anda. Silakan masuk menggunakan email dan kata sandi baru."
  });
});
app.post("/api/auth/lookup-student", async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    fullName: z.string().min(2),
    className: z.string().min(2),
    nisn: z.string().min(5)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Lengkapi nama siswa, kelas, dan NISN untuk verifikasi identitas." });
    return;
  }
  const { data: student, error } = await admin.from("students").select("id, full_name, class_name, account_activated").ilike("full_name", parsed.data.fullName.trim()).eq("class_name", parsed.data.className.trim()).eq("nisn", parsed.data.nisn.trim()).is("deleted_at", null).maybeSingle();
  if (error || !student) {
    res.status(404).json({
      error: "STUDENT_NOT_FOUND",
      message: "Data siswa tidak ditemukan atau NISN tidak cocok. Pastikan Tata Usaha telah mengimpor data Anda."
    });
    return;
  }
  res.json({
    found: true,
    studentId: student.id,
    fullName: student.full_name,
    className: student.class_name,
    accountActivated: Boolean(student.account_activated)
  });
});
var activateStudentSchema = z.object({
  studentId: z.string().uuid(),
  nisn: z.string().min(5),
  email: z.string().email(),
  newPassword: z.string().min(8, "Kata sandi minimal 8 karakter."),
  confirmPassword: z.string().min(8)
});
app.post("/api/auth/activate-student", async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = activateStudentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data tidak valid." });
    return;
  }
  const { studentId, nisn, email, newPassword, confirmPassword } = parsed.data;
  if (newPassword !== confirmPassword) {
    res.status(400).json({ error: "PASSWORD_MISMATCH", message: "Konfirmasi kata sandi tidak cocok." });
    return;
  }
  if (newPassword === nisn) {
    res.status(400).json({ error: "WEAK_PASSWORD", message: "Kata sandi tidak boleh sama dengan NISN." });
    return;
  }
  const { data: student } = await admin.from("students").select("id, full_name, nisn, account_activated").eq("id", studentId).eq("nisn", nisn.trim()).is("deleted_at", null).maybeSingle();
  if (!student) {
    res.status(404).json({ error: "STUDENT_NOT_FOUND", message: "Verifikasi identitas siswa gagal." });
    return;
  }
  if (student.account_activated) {
    res.status(409).json({ error: "ALREADY_ACTIVATED", message: "Akun siswa ini sudah aktif. Silakan masuk atau hubungi Tata Usaha untuk reset." });
    return;
  }
  const { data: created, error: createErr } = await admin.auth.admin.createUser({
    email,
    password: newPassword,
    email_confirm: true,
    user_metadata: { full_name: student.full_name }
  });
  if (createErr || !created.user) {
    res.status(400).json({ error: "USER_CREATE_FAILED", message: createErr?.message || "Gagal mengaktifkan akun siswa." });
    return;
  }
  await admin.from("profiles").insert({
    id: created.user.id,
    full_name: student.full_name,
    email,
    must_change_password: false
  });
  await admin.from("user_roles").insert({ user_id: created.user.id, role: "murid" });
  await admin.from("students").update({ user_id: created.user.id, account_activated: true }).eq("id", student.id);
  res.status(201).json({ message: "Akun murid berhasil diaktifkan. Silakan masuk dengan email dan kata sandi baru Anda." });
});
app.get("/api/auth/me", requireAuth, (req, res) => {
  res.json({ user: req.authUser });
});
app.post("/api/auth/change-password", requireAuth, async (req, res) => {
  const schema = z.object({ newPassword: z.string().min(8, "Kata sandi baru minimal 8 karakter.") });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const userClient = createSupabaseUserClient(req.authUser.accessToken);
  if (!userClient) {
    res.status(503).json({ error: "SUPABASE_NOT_CONFIGURED", message: "Supabase belum dikonfigurasi." });
    return;
  }
  const { error } = await userClient.auth.updateUser({ password: parsed.data.newPassword });
  if (error) {
    res.status(400).json({ error: "UPDATE_FAILED", message: error.message });
    return;
  }
  const admin = createSupabaseAdminClient();
  if (admin) {
    await admin.from("profiles").update({ must_change_password: false }).eq("id", req.authUser.id);
  }
  invalidateAuthCacheByToken(req.authUser.accessToken);
  res.json({ message: "Kata sandi berhasil diperbarui." });
});
app.get("/api/school", async (_req, res) => {
  const cached = getCachedResponse("school_public");
  if (cached) {
    res.json(cached);
    return;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.json({ configured: false, school: SCHOOL_INFO, academicYears: [], classrooms: [], subjects: [] });
    return;
  }
  const [{ data: schools }, { data: academicYears }, { data: classrooms }, { data: subjects }] = await Promise.all([
    admin.from("schools").select("*").limit(1),
    admin.from("academic_years").select("*").order("label", { ascending: false }),
    admin.from("classrooms").select("*").order("name"),
    admin.from("subjects").select("*").order("name")
  ]);
  const payload = {
    configured: true,
    school: schools?.[0] || SCHOOL_INFO,
    academicYears: academicYears || [],
    classrooms: classrooms || [],
    subjects: subjects || []
  };
  setCachedResponse("school_public", payload, 6e4);
  res.json(payload);
});
app.put("/api/school", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    name: z.string().min(2),
    npsn: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    phone: z.string().optional().nullable(),
    email: z.string().optional().nullable(),
    principal_name: z.string().optional().nullable(),
    principal_nip: z.string().optional().nullable(),
    letterhead_header: z.string().optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data: existing } = await admin.from("schools").select("id").limit(1).maybeSingle();
  const result = existing ? await admin.from("schools").update(parsed.data).eq("id", existing.id).select().single() : await admin.from("schools").insert(parsed.data).select().single();
  if (result.error) {
    res.status(500).json({ error: "DB_ERROR", message: result.error.message });
    return;
  }
  invalidateCachedResponse("school_public");
  invalidateCachedResponse("system_status");
  await writeAuditLog({ user: req.authUser, action: "UPDATE_SCHOOL", entityName: "schools", entityId: result.data.id });
  res.json({ data: result.data, message: "Profil sekolah berhasil disimpan." });
});
var ROLE_TO_POSITION_LABEL = {
  admin_sekolah: "Kepala Sekolah / Admin",
  guru_mapel: "Guru Mapel",
  guru_piket: "Guru Piket",
  wali_kelas: "Wali Kelas",
  guru_bk: "Guru BK",
  waka_kurikulum: "Waka Kurikulum",
  waka_kesiswaan: "Waka Kesiswaan",
  waka_sarpras: "Waka Sarpras",
  waka_humas: "Waka Humas",
  pengawas_ujian: "Pengawas Ujian",
  pembimbing_osn: "Pembimbing OSN",
  pembina_osis: "Pembina OSIS",
  pembina_ekskul: "Pembina Ekskul"
};
function isMissingTeacherExtraColumnError(error) {
  if (!error) return false;
  const msg = (error.message || "").toLowerCase();
  return error.code === "42703" || error.code === "PGRST204" || msg.includes("homeroom_class") || msg.includes("subject_names");
}
function normalizeTeacherRow(row) {
  const rawPositions = Array.isArray(row.extra_positions) ? row.extra_positions.map((p) => String(p || "").trim()).filter(Boolean) : [];
  let homeroomClass = typeof row.homeroom_class === "string" && row.homeroom_class.trim() ? row.homeroom_class.trim() : null;
  let subjectNames = Array.isArray(row.subject_names) ? row.subject_names.map((s) => String(s || "").trim()).filter(Boolean) : [];
  const cleanPositions = [];
  for (const pos of rawPositions) {
    if (/^wali kelas:\s*/i.test(pos)) {
      if (!homeroomClass) homeroomClass = pos.replace(/^wali kelas:\s*/i, "").trim() || null;
      continue;
    }
    if (/^mapel:\s*/i.test(pos)) {
      if (subjectNames.length === 0) {
        subjectNames = pos.replace(/^mapel:\s*/i, "").split(",").map((s) => s.trim()).filter(Boolean);
      }
      continue;
    }
    cleanPositions.push(pos);
  }
  return {
    ...row,
    homeroom_class: homeroomClass,
    subject_names: subjectNames,
    assigned_classes: Array.isArray(row.assigned_classes) ? row.assigned_classes : [],
    extra_positions: cleanPositions
  };
}
function buildFallbackExtraPositions(positions, homeroomClass, subjectNames) {
  const clean = (positions || []).map((p) => p.trim()).filter((p) => p && !/^wali kelas:\s*/i.test(p) && !/^mapel:\s*/i.test(p));
  if (homeroomClass && homeroomClass.trim()) {
    clean.push(`Wali Kelas: ${homeroomClass.trim()}`);
  }
  if (subjectNames && subjectNames.length > 0) {
    clean.push(`Mapel: ${subjectNames.map((s) => s.trim()).filter(Boolean).join(", ")}`);
  }
  return clean;
}
async function syncTeacherRecordOnAuth(admin, params) {
  if (!admin) return;
  const cleanEmail = (params.email || "").trim();
  const isOwner = isPrimaryOwnerEmail(cleanEmail);
  const teacherRoles = params.roles.filter((r) => r !== "murid" && r !== "tata_usaha");
  if (teacherRoles.length === 0 && !isOwner) return;
  try {
    let existing = null;
    const byUser = await admin.from("teachers").select("id").eq("user_id", params.userId).is("deleted_at", null).maybeSingle();
    if (byUser.data) existing = byUser.data;
    const cleanNip = (params.nip || (isOwner ? PRIMARY_OWNER_NIP : "")).trim();
    if (!existing && cleanNip) {
      const byNip = await admin.from("teachers").select("id").eq("nip", cleanNip).is("deleted_at", null).maybeSingle();
      if (byNip.data) existing = byNip.data;
    }
    if (!existing && isOwner) {
      for (const ownerEmail of PRIMARY_OWNER_EMAILS) {
        const byOwnerEmail = await admin.from("teachers").select("id").ilike("email", ownerEmail).is("deleted_at", null).maybeSingle();
        if (byOwnerEmail.data) {
          existing = byOwnerEmail.data;
          break;
        }
      }
      if (!existing) {
        const byName = await admin.from("teachers").select("id").ilike("full_name", "%Dedi Sutanto%").is("deleted_at", null).maybeSingle();
        if (byName.data) existing = byName.data;
      }
    } else if (!existing && cleanEmail) {
      const byEmail = await admin.from("teachers").select("id").ilike("email", cleanEmail).is("deleted_at", null).maybeSingle();
      if (byEmail.data) existing = byEmail.data;
    }
    if (existing) {
      const updatePatch = {
        user_id: params.userId,
        full_name: params.fullName.trim() || (isOwner ? PRIMARY_OWNER_NAME : ""),
        is_active: true
      };
      if (cleanNip) updatePatch.nip = cleanNip;
      if (cleanEmail) updatePatch.email = cleanEmail;
      await admin.from("teachers").update(updatePatch).eq("id", existing.id);
      return;
    }
    const defaultPositions = Array.from(
      new Set(
        teacherRoles.map((r) => ROLE_TO_POSITION_LABEL[r]).filter((lbl) => Boolean(lbl))
      )
    );
    const insertPayload = {
      user_id: params.userId,
      full_name: params.fullName.trim(),
      nip: cleanNip || null,
      email: cleanEmail || null,
      employment_status: "PNS",
      assigned_classes: [],
      extra_positions: defaultPositions,
      is_active: true
    };
    const { error: insertErr } = await admin.from("teachers").insert({
      ...insertPayload,
      homeroom_class: null,
      subject_names: []
    });
    if (isMissingTeacherExtraColumnError(insertErr)) {
      await admin.from("teachers").insert(insertPayload);
    }
  } catch {
  }
}
var teacherSchema = z.object({
  full_name: z.string().min(2, "Nama guru wajib diisi."),
  nip: z.string().optional().nullable(),
  nuptk: z.string().optional().nullable(),
  employment_status: z.enum(["PNS", "PPPK", "GTT", "Honorer", "Lainnya"]).default("PNS"),
  homeroom_class: z.string().optional().nullable(),
  subject_names: z.array(z.string()).default([]),
  assigned_classes: z.array(z.string()).default([]),
  extra_positions: z.array(z.string()).default([]),
  phone: z.string().optional().nullable(),
  email: z.string().optional().nullable(),
  is_active: z.boolean().default(true)
});
app.get("/api/teachers", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const search = String(req.query.search || "").trim().toLowerCase();
  const searchDigits = search.replace(/\D/g, "");
  const { data, error } = await admin.from("teachers").select("*").is("deleted_at", null).order("full_name");
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  const normalized = (data || []).map((r) => normalizeTeacherRow(r));
  if (!search) {
    res.json({ data: normalized });
    return;
  }
  const filtered = normalized.filter((row) => {
    const r = row;
    const nipRaw = String(r.nip || "").toLowerCase();
    const nipDigits = nipRaw.replace(/\D/g, "");
    const haystack = [
      String(r.full_name || ""),
      nipRaw,
      String(r.nuptk || ""),
      String(r.employment_status || ""),
      String(r.homeroom_class || ""),
      String(r.email || ""),
      String(r.phone || ""),
      ...Array.isArray(r.extra_positions) ? r.extra_positions.map(String) : [],
      ...Array.isArray(r.subject_names) ? r.subject_names.map(String) : [],
      ...Array.isArray(r.assigned_classes) ? r.assigned_classes.map(String) : []
    ].join(" ").toLowerCase();
    if (haystack.includes(search)) return true;
    if (searchDigits.length >= 4 && nipDigits.includes(searchDigits)) return true;
    return false;
  });
  res.json({ data: filtered });
});
app.post("/api/teachers", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = teacherSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const cleanHomeroom = parsed.data.homeroom_class?.trim() || null;
  const cleanSubjects = parsed.data.subject_names.map((s) => s.trim()).filter(Boolean);
  const cleanPositions = parsed.data.extra_positions.map((s) => s.trim()).filter(Boolean);
  let { data, error } = await admin.from("teachers").insert({
    ...parsed.data,
    homeroom_class: cleanHomeroom,
    subject_names: cleanSubjects,
    extra_positions: cleanPositions
  }).select().single();
  if (isMissingTeacherExtraColumnError(error)) {
    const { homeroom_class: _hc, subject_names: _sn, ...baseData } = parsed.data;
    const retry = await admin.from("teachers").insert({
      ...baseData,
      extra_positions: buildFallbackExtraPositions(cleanPositions, cleanHomeroom, cleanSubjects)
    }).select().single();
    data = retry.data;
    error = retry.error;
  }
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: "CREATE_TEACHER", entityName: "teachers", entityId: data.id });
  res.status(201).json({
    data: normalizeTeacherRow(data),
    message: "Data guru berhasil ditambahkan."
  });
});
app.put("/api/teachers/:id", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = teacherSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const patch = { ...parsed.data };
  if (patch.homeroom_class !== void 0) {
    patch.homeroom_class = typeof patch.homeroom_class === "string" ? patch.homeroom_class.trim() || null : null;
  }
  if (Array.isArray(patch.subject_names)) {
    patch.subject_names = patch.subject_names.map((s) => String(s).trim()).filter(Boolean);
  }
  if (Array.isArray(patch.extra_positions)) {
    patch.extra_positions = patch.extra_positions.map((s) => String(s).trim()).filter(Boolean);
  }
  let { data, error } = await admin.from("teachers").update(patch).eq("id", req.params.id).select().single();
  if (isMissingTeacherExtraColumnError(error)) {
    const { homeroom_class, subject_names, extra_positions, ...restPatch } = patch;
    const fallbackPatch = {
      ...restPatch,
      extra_positions: buildFallbackExtraPositions(
        extra_positions,
        homeroom_class,
        subject_names
      )
    };
    const retry = await admin.from("teachers").update(fallbackPatch).eq("id", req.params.id).select().single();
    data = retry.data;
    error = retry.error;
  }
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: "UPDATE_TEACHER", entityName: "teachers", entityId: String(req.params.id) });
  res.json({
    data: normalizeTeacherRow(data),
    message: "Data guru dan penugasan berhasil diperbarui."
  });
});
app.delete("/api/teachers/:id", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from("teachers").update({ deleted_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", req.params.id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Data guru berhasil dihapus." });
});
function isValidCalendarDate(year, month, day) {
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false;
  const dt = new Date(Date.UTC(year, month - 1, day));
  return dt.getUTCFullYear() === year && dt.getUTCMonth() === month - 1 && dt.getUTCDate() === day;
}
var IMPORT_MONTH_MAP_ID = {
  jan: 1,
  januari: 1,
  january: 1,
  feb: 2,
  februari: 2,
  february: 2,
  mar: 3,
  maret: 3,
  march: 3,
  apr: 4,
  april: 4,
  mei: 5,
  may: 5,
  jun: 6,
  juni: 6,
  june: 6,
  jul: 7,
  juli: 7,
  july: 7,
  agu: 8,
  agt: 8,
  agustus: 8,
  aug: 8,
  august: 8,
  sep: 9,
  sept: 9,
  september: 9,
  okt: 10,
  oktober: 10,
  oct: 10,
  october: 10,
  nov: 11,
  november: 11,
  des: 12,
  desember: 12,
  dec: 12,
  december: 12
};
function normalizeBirthDate(raw) {
  if (!raw) return null;
  const s = String(raw).trim();
  if (!s) return null;
  const ymd = s.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
  if (ymd) {
    const y = Number(ymd[1]);
    const m = Number(ymd[2]);
    const d = Number(ymd[3]);
    if (isValidCalendarDate(y, m, d)) {
      return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }
    return null;
  }
  const dmy = s.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})$/);
  if (dmy) {
    const a = Number(dmy[1]);
    const b = Number(dmy[2]);
    let y = Number(dmy[3]);
    if (y < 100) y += y >= 50 ? 1900 : 2e3;
    if (isValidCalendarDate(y, b, a)) {
      return `${String(y).padStart(4, "0")}-${String(b).padStart(2, "0")}-${String(a).padStart(2, "0")}`;
    }
    if (isValidCalendarDate(y, a, b)) {
      return `${String(y).padStart(4, "0")}-${String(a).padStart(2, "0")}-${String(b).padStart(2, "0")}`;
    }
    return null;
  }
  const textDate = s.match(/^(\d{1,2})\s+([A-Za-z\.]+)\s+(\d{4})$/);
  if (textDate) {
    const d = Number(textDate[1]);
    const mKey = textDate[2].toLowerCase().replace(/\./g, "");
    const y = Number(textDate[3]);
    const m = IMPORT_MONTH_MAP_ID[mKey];
    if (m && isValidCalendarDate(y, m, d)) {
      return `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    }
  }
  if (/^\d{4,6}$/.test(s)) {
    const serial = Number(s);
    if (serial > 1e4 && serial < 9e4) {
      const utc = new Date(Math.round((serial - 25569) * 86400 * 1e3));
      if (!Number.isNaN(utc.getTime())) {
        return utc.toISOString().slice(0, 10);
      }
    }
  }
  return null;
}
function normalizeGenderInput(raw) {
  const g = String(raw || "").trim().toUpperCase();
  if (!g) return null;
  if (g === "L" || g.startsWith("LAKI") || g === "PRIA" || g === "M" || g === "MALE") return "L";
  if (g === "P" || g.startsWith("PEREMPUAN") || g.startsWith("WANITA") || g === "F" || g === "FEMALE") return "P";
  return null;
}
function emptyToNull(value) {
  if (value == null) return null;
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
}
function normalizeClassName(value) {
  return String(value || "").trim().toUpperCase().replace(/\s+/g, "");
}
var studentSchema = z.object({
  full_name: z.string().trim().min(2, "Nama lengkap siswa wajib diisi."),
  nis: z.string().trim().optional().nullable().default(""),
  nisn: z.string().trim().regex(/^\d{10}$/, "NISN harus terdiri atas tepat 10 digit angka."),
  gender: z.enum(["L", "P"]),
  birth_place: z.string().optional().nullable(),
  birth_date: z.string().optional().nullable(),
  class_name: z.string().trim().min(2, "Kelas wajib dipilih."),
  guardian_name: z.string().optional().nullable(),
  guardian_phone: z.string().optional().nullable(),
  address: z.string().optional().nullable(),
  status: z.enum(["Aktif", "Mutasi Masuk", "Mutasi Keluar", "Lulus", "Alumni", "Nonaktif"]).default("Aktif")
});
function canonicalClassKey(value) {
  return String(value || "").trim().toUpperCase().replace(/[\s._-]+/g, "");
}
function compareClassNames(a, b) {
  const rankGrade = (s) => {
    const k = canonicalClassKey(s);
    if (k.startsWith("XII")) return 12;
    if (k.startsWith("XI")) return 11;
    if (k.startsWith("X")) return 10;
    return 99;
  };
  const ga = rankGrade(a);
  const gb = rankGrade(b);
  if (ga !== gb) return ga - gb;
  return a.localeCompare(b, "id", { numeric: true, sensitivity: "base" });
}
app.get("/api/students", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const isStaff = user.roles.some((r) => r !== "murid");
  const className = String(req.query.className || "").trim();
  const search = String(req.query.search || "").trim().toLowerCase();
  if (!isStaff) {
    const { data, error } = await admin.from("students").select("*").is("deleted_at", null).eq("user_id", user.id).order("class_name").order("full_name");
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    res.json({ data: data || [], availableClasses: [], totalActive: (data || []).length });
    return;
  }
  const allRows = [];
  const pageSize = 1e3;
  let from = 0;
  while (from < 1e4) {
    const { data, error } = await admin.from("students").select("*").is("deleted_at", null).order("class_name").order("full_name").range(from, from + pageSize - 1);
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    const batch = data || [];
    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }
  const classCountMap = /* @__PURE__ */ new Map();
  for (const row of allRows) {
    const rawName = String(row.class_name || "").trim();
    if (!rawName) continue;
    const key = canonicalClassKey(rawName);
    const existing = classCountMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      classCountMap.set(key, { name: rawName, count: 1, key });
    }
  }
  const availableClasses = Array.from(classCountMap.values()).sort((a, b) => compareClassNames(a.name, b.name)).map(({ name, count }) => ({ name, count }));
  let filtered = allRows;
  if (className) {
    const targetKey = canonicalClassKey(className);
    filtered = filtered.filter((r) => canonicalClassKey(String(r.class_name || "")) === targetKey);
  }
  if (search) {
    filtered = filtered.filter((r) => {
      const fn = String(r.full_name || "").toLowerCase();
      const nisn = String(r.nisn || "").toLowerCase();
      const nis = String(r.nis || "").toLowerCase();
      const cls = String(r.class_name || "").toLowerCase();
      return fn.includes(search) || nisn.includes(search) || nis.includes(search) || cls.includes(search);
    });
  }
  filtered.sort((a, b) => {
    const cmpClass = compareClassNames(String(a.class_name || ""), String(b.class_name || ""));
    if (cmpClass !== 0) return cmpClass;
    return String(a.full_name || "").localeCompare(String(b.full_name || ""), "id");
  });
  res.json({ data: filtered, availableClasses, totalActive: allRows.length });
});
app.post("/api/students", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = studentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const normalizedClass = normalizeClassName(parsed.data.class_name);
  const { data: dup } = await admin.from("students").select("id, full_name").eq("nisn", parsed.data.nisn).eq("status", "Aktif").is("deleted_at", null).maybeSingle();
  if (dup) {
    res.status(409).json({
      error: "DUPLICATE_NISN",
      message: `NISN ${parsed.data.nisn} sudah terdaftar atas nama ${dup.full_name}.`
    });
    return;
  }
  const [{ data: classroom }, { data: activeYear }] = await Promise.all([
    admin.from("classrooms").select("id").eq("name", normalizedClass).maybeSingle(),
    admin.from("academic_years").select("id").eq("is_active", true).maybeSingle()
  ]);
  const { data, error } = await admin.from("students").insert({
    ...parsed.data,
    nis: (parsed.data.nis ?? "").trim(),
    class_name: normalizedClass,
    birth_place: emptyToNull(parsed.data.birth_place),
    birth_date: normalizeBirthDate(parsed.data.birth_date),
    guardian_name: emptyToNull(parsed.data.guardian_name),
    guardian_phone: emptyToNull(parsed.data.guardian_phone),
    address: emptyToNull(parsed.data.address),
    classroom_id: classroom?.id || null,
    academic_year_id: activeYear?.id || null
  }).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: "CREATE_STUDENT", entityName: "students", entityId: data.id });
  res.status(201).json({ data, message: "Data siswa berhasil disimpan dan disinkronkan ke seluruh modul." });
});
app.put("/api/students/:id", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const parsed = studentSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const updatePayload = { ...parsed.data };
  if ("nis" in parsed.data) updatePayload.nis = (parsed.data.nis ?? "").trim();
  if ("birth_date" in parsed.data) updatePayload.birth_date = normalizeBirthDate(parsed.data.birth_date);
  if ("birth_place" in parsed.data) updatePayload.birth_place = emptyToNull(parsed.data.birth_place);
  if ("guardian_name" in parsed.data) updatePayload.guardian_name = emptyToNull(parsed.data.guardian_name);
  if ("guardian_phone" in parsed.data) updatePayload.guardian_phone = emptyToNull(parsed.data.guardian_phone);
  if ("address" in parsed.data) updatePayload.address = emptyToNull(parsed.data.address);
  if (parsed.data.class_name) {
    const normalizedClass = normalizeClassName(parsed.data.class_name);
    updatePayload.class_name = normalizedClass;
    const { data: classroom } = await admin.from("classrooms").select("id").eq("name", normalizedClass).maybeSingle();
    updatePayload.classroom_id = classroom?.id || null;
  }
  const { data, error } = await admin.from("students").update(updatePayload).eq("id", req.params.id).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: "UPDATE_STUDENT", entityName: "students", entityId: data.id });
  res.json({ data, message: "Data siswa berhasil diperbarui." });
});
app.delete("/api/students/:id", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from("students").update({ deleted_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", req.params.id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({ user: req.authUser, action: "DELETE_STUDENT", entityName: "students", entityId: String(req.params.id) });
  res.json({ message: "Data siswa berhasil dihapus dari daftar aktif." });
});
app.post("/api/students/clear-nis", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { count, error } = await admin.from("students").update({ nis: "" }, { count: "exact" }).is("deleted_at", null).neq("nis", "");
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  const clearedCount = count ?? 0;
  await writeAuditLog({
    user: req.authUser,
    action: "CLEAR_STUDENTS_NIS",
    entityName: "students",
    entityId: "all",
    detail: { clearedCount }
  });
  res.json({
    clearedCount,
    message: clearedCount > 0 ? `NIS berhasil dikosongkan untuk ${clearedCount} data siswa aktif.` : "Seluruh data siswa aktif sudah memiliki kolom NIS kosong."
  });
});
app.post("/api/students/delete-all", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    confirm: z.literal(true, {
      message: "Konfirmasi penghapusan seluruh database siswa diperlukan."
    })
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Konfirmasi tidak valid." });
    return;
  }
  const { count, error } = await admin.from("students").delete({ count: "exact" }).not("id", "is", null);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: `Gagal menghapus database siswa: ${error.message}` });
    return;
  }
  const deletedCount = count ?? 0;
  await writeAuditLog({
    user: req.authUser,
    action: "DELETE_ALL_STUDENTS",
    entityName: "students",
    entityId: "all",
    detail: { deletedCount }
  });
  res.json({
    deletedCount,
    message: deletedCount > 0 ? `Seluruh database siswa lama (${deletedCount} data) berhasil dihapus. Silakan unggah file Excel baru.` : "Database siswa sudah kosong dan siap menerima unggahan file Excel baru."
  });
});
app.post("/api/students/import", requireAuth, requireRoles(["tata_usaha"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const importStudentRowSchema = z.object({
    full_name: z.string().trim().min(2, "Nama siswa wajib diisi."),
    nisn: z.string().trim().regex(/^\d{10}$/, "NISN harus terdiri atas tepat 10 digit angka."),
    class_name: z.string().trim().min(1, "Kelas wajib diisi."),
    nis: z.string().optional().nullable(),
    gender: z.string().optional().nullable(),
    birth_place: z.string().optional().nullable(),
    birth_date: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    guardian_name: z.string().optional().nullable(),
    guardian_phone: z.string().optional().nullable()
  });
  const schema = z.object({
    rows: z.array(importStudentRowSchema).min(1, "Minimal 1 baris siswa diperlukan.").max(2e3, "Maksimal 2000 baris per impor."),
    replaceExisting: z.boolean().default(false)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const rowIdx = typeof issue?.path?.[1] === "number" ? issue.path[1] + 1 : null;
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: rowIdx ? `Validasi gagal pada baris #${rowIdx}: ${issue?.message || "Format tidak valid."}` : issue?.message || "Format baris impor tidak valid."
    });
    return;
  }
  const [{ data: classrooms, error: classErr }, { data: activeYear }] = await Promise.all([
    admin.from("classrooms").select("id, name"),
    admin.from("academic_years").select("id").eq("is_active", true).maybeSingle()
  ]);
  if (classErr) {
    const isMissingTable = classErr.message.toLowerCase().includes("does not exist") || classErr.code === "42P01";
    res.status(500).json({
      error: "DB_ERROR",
      message: isMissingTable ? "Tabel classrooms belum tersedia di Supabase. Pastikan migrasi SQL 001 \u2192 002 \u2192 003 sudah dijalankan berurutan di SQL Editor Supabase." : `Gagal membaca data kelas di Supabase: ${classErr.message}`
    });
    return;
  }
  const classroomMap = /* @__PURE__ */ new Map();
  for (const c of classrooms || []) {
    classroomMap.set(normalizeClassName(c.name), c.id);
  }
  const seen = /* @__PURE__ */ new Set();
  const uniqueRows = [];
  const skipped = [];
  for (const row of parsed.data.rows) {
    if (seen.has(row.nisn)) {
      skipped.push({ nisn: row.nisn, full_name: row.full_name, reason: "NISN ganda dalam file (diabaikan)" });
      continue;
    }
    seen.add(row.nisn);
    uniqueRows.push({
      full_name: row.full_name.trim(),
      nisn: row.nisn.trim(),
      class_name: normalizeClassName(row.class_name),
      nis: emptyToNull(row.nis),
      gender: normalizeGenderInput(row.gender),
      birth_place: emptyToNull(row.birth_place),
      birth_date: normalizeBirthDate(row.birth_date),
      address: emptyToNull(row.address),
      guardian_name: emptyToNull(row.guardian_name),
      guardian_phone: emptyToNull(row.guardian_phone)
    });
  }
  const existingByNisn = /* @__PURE__ */ new Map();
  const allExistingIds = [];
  const PAGE_SIZE = 1e3;
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data: page, error: fetchErr } = await admin.from("students").select("id, nisn, deleted_at").range(offset, offset + PAGE_SIZE - 1);
    if (fetchErr) {
      const isMissingTable = fetchErr.message.toLowerCase().includes("does not exist") || fetchErr.code === "42P01";
      res.status(500).json({
        error: "DB_ERROR",
        message: isMissingTable ? "Tabel students belum tersedia di Supabase. Pastikan migrasi SQL 001 \u2192 002 \u2192 003 sudah dijalankan berurutan di SQL Editor Supabase." : `Gagal membaca data siswa lama di Supabase: ${fetchErr.message}`
      });
      return;
    }
    const rowsPage = page || [];
    for (const r of rowsPage) {
      allExistingIds.push({ id: r.id, nisn: r.nisn });
      if (!existingByNisn.has(r.nisn) || r.deleted_at === null) {
        existingByNisn.set(r.nisn, { id: r.id, deleted_at: r.deleted_at });
      }
    }
    if (rowsPage.length < PAGE_SIZE) break;
  }
  const toInsert = [];
  const toUpdate = [];
  const keepIds = /* @__PURE__ */ new Set();
  for (const row of uniqueRows) {
    const basePayload = {
      full_name: row.full_name,
      nisn: row.nisn,
      class_name: row.class_name,
      classroom_id: classroomMap.get(row.class_name) || null,
      academic_year_id: activeYear?.id || null,
      status: "Aktif",
      deleted_at: null
    };
    const found = existingByNisn.get(row.nisn);
    if (found) {
      if (row.nis !== null) basePayload.nis = row.nis;
      if (row.gender !== null) basePayload.gender = row.gender;
      if (row.birth_place !== null) basePayload.birth_place = row.birth_place;
      if (row.birth_date !== null) basePayload.birth_date = row.birth_date;
      if (row.address !== null) basePayload.address = row.address;
      if (row.guardian_name !== null) basePayload.guardian_name = row.guardian_name;
      if (row.guardian_phone !== null) basePayload.guardian_phone = row.guardian_phone;
      keepIds.add(found.id);
      toUpdate.push({ id: found.id, patch: basePayload });
    } else {
      toInsert.push({
        ...basePayload,
        nis: row.nis ?? "",
        gender: row.gender ?? "L",
        birth_place: row.birth_place,
        birth_date: row.birth_date,
        address: row.address,
        guardian_name: row.guardian_name,
        guardian_phone: row.guardian_phone
      });
    }
  }
  let updatedCount = 0;
  for (const item of toUpdate) {
    const { error: updErr } = await admin.from("students").update(item.patch).eq("id", item.id);
    if (!updErr) {
      updatedCount += 1;
    }
  }
  let deletedCount = 0;
  if (parsed.data.replaceExisting) {
    const staleIds = allExistingIds.filter((r) => !keepIds.has(r.id)).map((r) => r.id);
    const DELETE_CHUNK = 200;
    for (let i = 0; i < staleIds.length; i += DELETE_CHUNK) {
      const chunk = staleIds.slice(i, i + DELETE_CHUNK);
      const { error: delErr } = await admin.from("students").delete().in("id", chunk);
      if (delErr) {
        res.status(500).json({
          error: "DB_ERROR",
          message: `Gagal menghapus data siswa lama otomatis: ${delErr.message}`
        });
        return;
      }
      deletedCount += chunk.length;
    }
  }
  const INSERT_CHUNK = 200;
  let insertedCount = 0;
  for (let i = 0; i < toInsert.length; i += INSERT_CHUNK) {
    const batch = toInsert.slice(i, i + INSERT_CHUNK);
    const { data, error } = await admin.from("students").insert(batch).select("id");
    if (error) {
      if (error.code === "23505") {
        for (const item of batch) {
          const { data: single, error: singleErr } = await admin.from("students").insert(item).select("id").single();
          if (singleErr) {
            if (singleErr.code === "23505") {
              skipped.push({
                nisn: String(item.nisn),
                full_name: String(item.full_name),
                reason: "NISN ganda (diabaikan)"
              });
              continue;
            }
            res.status(500).json({
              error: "DB_ERROR",
              insertedCount,
              updatedCount,
              deletedCount,
              message: `Gagal menyimpan data siswa baru ke Supabase: ${singleErr.message}`
            });
            return;
          }
          if (single) insertedCount += 1;
        }
        continue;
      }
      res.status(500).json({
        error: "DB_ERROR",
        insertedCount,
        updatedCount,
        deletedCount,
        message: `Gagal menyimpan data siswa baru ke Supabase: ${error.message}`
      });
      return;
    }
    insertedCount += data?.length || 0;
  }
  await writeAuditLog({
    user: req.authUser,
    action: parsed.data.replaceExisting ? "REPLACE_IMPORT_STUDENTS" : "IMPORT_STUDENTS",
    entityName: "students",
    detail: { inserted: insertedCount, updated: updatedCount, deleted: deletedCount, skipped: skipped.length }
  });
  const parts = [`${insertedCount} siswa baru ditambahkan`];
  if (updatedCount > 0) parts.push(`${updatedCount} siswa diperbarui`);
  if (deletedCount > 0) parts.push(`${deletedCount} data siswa lama terhapus otomatis`);
  if (skipped.length > 0) parts.push(`${skipped.length} baris ganda diabaikan`);
  res.status(201).json({
    insertedCount,
    updatedCount,
    deletedCount,
    skipped,
    message: `Database siswa diperbarui ke data terbaru: ${parts.join(", ")}.`
  });
});
app.get("/api/attendance/daily", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const date = String(req.query.date || "").trim();
  const className = String(req.query.className || "").trim();
  let query = admin.from("attendance_daily").select("*, students(full_name, nisn, class_name, guardian_name, guardian_phone)").order("attendance_date", { ascending: false }).limit(500);
  if (date) query = query.eq("attendance_date", date);
  const { data, error } = await query;
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  const filtered = className ? (data || []).filter((r) => r.students?.class_name === className) : data || [];
  res.json({ data: filtered });
});
app.post(
  "/api/attendance/daily",
  requireAuth,
  requireRoles(["tata_usaha", "guru_piket", "wali_kelas", "waka_kesiswaan"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      student_id: z.string().uuid(),
      attendance_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      status: z.enum(["H", "S", "I", "A", "T"]),
      notes: z.string().optional().nullable()
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("attendance_daily").upsert({ ...parsed.data, recorded_by: req.authUser.id }, { onConflict: "student_id,attendance_date" }).select().single();
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    let alertCreated = null;
    if (parsed.data.status === "A") {
      const monthPrefix = parsed.data.attendance_date.slice(0, 7);
      const { data: monthAlpa } = await admin.from("attendance_daily").select("attendance_date").eq("student_id", parsed.data.student_id).eq("status", "A").gte("attendance_date", `${monthPrefix}-01`).order("attendance_date", { ascending: false });
      const totalMonthly = monthAlpa?.length || 0;
      const dates = (monthAlpa || []).map((r) => r.attendance_date);
      let maxStreak = 0;
      let streak = 0;
      let prevTime = null;
      for (const d of [...dates].sort()) {
        const cur = (/* @__PURE__ */ new Date(`${d}T00:00:00Z`)).getTime();
        if (prevTime !== null && (cur - prevTime) / 864e5 <= 3) {
          streak += 1;
        } else {
          streak = 1;
        }
        prevTime = cur;
        if (streak > maxStreak) maxStreak = streak;
      }
      if (totalMonthly > 7 || maxStreak >= 4) {
        const { data: student } = await admin.from("students").select("full_name, class_name, guardian_name").eq("id", parsed.data.student_id).maybeSingle();
        const triggerRule = totalMonthly > 7 ? `Alpa ${totalMonthly} hari pada bulan ${monthPrefix} (> 7 hari)` : `Alpa ${maxStreak} hari sekolah berturut-turut`;
        await admin.from("parent_summons").insert({
          student_id: parsed.data.student_id,
          parent_name: student?.guardian_name || "Orang Tua/Wali",
          reason: `Peringatan otomatis ketidakhadiran: ${triggerRule}`,
          trigger_rule: triggerRule,
          status: "Draft",
          created_by: req.authUser.id
        });
        alertCreated = triggerRule;
      }
    }
    res.status(201).json({
      data,
      alertCreated,
      message: alertCreated ? `Presensi disimpan. PERINGATAN OTOMATIS: Draft surat panggilan dibuat (${alertCreated}) dan menunggu pemeriksaan petugas.` : "Presensi harian berhasil disimpan."
    });
  }
);
app.get("/api/late-arrivals", requireAuth, async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from("late_arrivals").select("*, students(full_name, class_name)").order("arrival_date", { ascending: false }).limit(200);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/late-arrivals", requireAuth, requireRoles(["guru_piket", "guru_mapel", "tata_usaha", "wali_kelas", "waka_kesiswaan"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    student_id: z.string().uuid(),
    arrival_date: z.string().optional(),
    arrival_time: z.string().optional(),
    reason: z.string().min(1),
    action_taken: z.string().optional(),
    duty_teacher_name: z.string().optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("late_arrivals").insert({ ...parsed.data, recorded_by: req.authUser.id }).select("*, students(full_name, class_name)").single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Catatan siswa terlambat berhasil disimpan." });
});
app.get("/api/leave-permissions", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Riwayat izin pulang hanya dapat diakses guru/staf sekolah." });
    return;
  }
  const { data, error } = await admin.from("leave_permissions").select("*, students(full_name, nisn, class_name)").order("created_at", { ascending: false }).limit(200);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post(
  "/api/leave-permissions",
  requireAuth,
  requireRoles(["guru_piket", "guru_mapel", "tata_usaha", "wali_kelas", "waka_kesiswaan", "guru_bk"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      student_id: z.string().uuid("Siswa wajib dipilih."),
      leave_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid.").optional(),
      leave_time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, "Format jam tidak valid.").optional(),
      return_time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/).optional().nullable().or(z.literal("")),
      purpose: z.string().trim().min(2, "Keperluan izin pulang wajib diisi.").max(400),
      destination: z.string().trim().min(2, "Tujuan izin pulang wajib diisi.").max(250),
      approved_by_name: z.string().trim().min(2).max(150).optional(),
      notes: z.string().trim().max(500).optional().nullable()
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data izin pulang tidak valid." });
      return;
    }
    const now = /* @__PURE__ */ new Date();
    const leaveDate = parsed.data.leave_date || now.toISOString().slice(0, 10);
    const leaveTime = parsed.data.leave_time || `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const approvedByName = parsed.data.approved_by_name?.trim() || req.authUser.fullName;
    const { data, error } = await admin.from("leave_permissions").insert({
      student_id: parsed.data.student_id,
      leave_date: leaveDate,
      leave_time: leaveTime,
      return_time: parsed.data.return_time ? parsed.data.return_time : null,
      purpose: parsed.data.purpose,
      destination: parsed.data.destination,
      approved_by_name: approvedByName,
      notes: emptyToNull(parsed.data.notes),
      recorded_by: req.authUser.id
    }).select("*, students(full_name, nisn, class_name)").single();
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "CREATE_LEAVE_PERMISSION",
      entityName: "leave_permissions",
      entityId: data.id,
      detail: { student_id: data.student_id, leave_date: data.leave_date, purpose: data.purpose }
    });
    res.status(201).json({ data, message: "Izin pulang siswa berhasil dicatat. Bukti surat izin siap dicetak." });
  }
);
var TEACHER_ATTENDANCE_STATUSES = ["Hadir", "Sakit", "Izin", "Alpha", "Dinas Keluar"];
var teacherAttendanceSchema = z.object({
  teacher_id: z.string().uuid().optional().nullable(),
  teacher_name: z.string().trim().min(2, "Nama guru wajib diisi.").max(150),
  teacher_nip: z.string().trim().max(40).optional().nullable(),
  attendance_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid."),
  period_info: z.string().trim().max(100).optional().nullable(),
  status: z.enum(TEACHER_ATTENDANCE_STATUSES),
  notes: z.string().trim().max(1e3).optional().nullable(),
  substitute_info: z.string().trim().max(250).optional().nullable()
}).superRefine((val, ctx) => {
  if (val.status !== "Hadir" && (!val.notes || val.notes.trim().length < 3)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["notes"],
      message: `Keterangan wajib diisi untuk status ${val.status}.`
    });
  }
});
app.get("/api/teacher-attendance", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  if (!user.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Akses khusus guru dan staf sekolah." });
    return;
  }
  const date = String(req.query.date || "").trim();
  const month = String(req.query.month || "").trim();
  const status = String(req.query.status || "").trim();
  const search = String(req.query.search || "").trim().toLowerCase();
  let query = admin.from("teacher_attendance").select("*").order("attendance_date", { ascending: false }).order("created_at", { ascending: false }).limit(500);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    query = query.eq("attendance_date", date);
  } else if (/^\d{4}-\d{2}$/.test(month)) {
    const [y, m] = month.split("-").map(Number);
    const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    query = query.gte("attendance_date", `${month}-01`).lte("attendance_date", `${month}-${String(lastDay).padStart(2, "0")}`);
  }
  if (TEACHER_ATTENDANCE_STATUSES.includes(status)) {
    query = query.eq("status", status);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "teacher_attendance")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel teacher_attendance belum tersedia di Supabase. Jalankan Migrasi 006 (006_absensi_guru.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  let rows = data || [];
  if (search) {
    rows = rows.filter(
      (r) => String(r.teacher_name || "").toLowerCase().includes(search) || String(r.teacher_nip || "").toLowerCase().includes(search) || String(r.notes || "").toLowerCase().includes(search) || String(r.substitute_info || "").toLowerCase().includes(search)
    );
  }
  const summary = {
    total: rows.length,
    hadir: rows.filter((r) => r.status === "Hadir").length,
    sakit: rows.filter((r) => r.status === "Sakit").length,
    izin: rows.filter((r) => r.status === "Izin").length,
    alpha: rows.filter((r) => r.status === "Alpha").length,
    dinasKeluar: rows.filter((r) => r.status === "Dinas Keluar").length
  };
  res.json({ data: rows, summary });
});
app.post(
  "/api/teacher-attendance",
  requireAuth,
  requireRoles(["guru_piket", "guru_mapel", "waka_kurikulum", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = teacherAttendanceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("teacher_attendance").insert({
      teacher_id: parsed.data.teacher_id || null,
      teacher_name: parsed.data.teacher_name,
      teacher_nip: emptyToNull(parsed.data.teacher_nip),
      attendance_date: parsed.data.attendance_date,
      period_info: emptyToNull(parsed.data.period_info) || "Seharian",
      status: parsed.data.status,
      notes: emptyToNull(parsed.data.notes),
      substitute_info: emptyToNull(parsed.data.substitute_info),
      academic_year_label: SCHOOL_INFO.defaultAcademicYear,
      recorded_by: req.authUser.id,
      recorded_by_name: req.authUser.fullName
    }).select().single();
    if (error) {
      if (isMissingTableError(error, "teacher_attendance")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Tabel teacher_attendance belum tersedia di Supabase. Jalankan Migrasi 006 (006_absensi_guru.sql) di menu Database."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "CREATE_TEACHER_ATTENDANCE",
      entityName: "teacher_attendance",
      entityId: data.id,
      detail: {
        teacher_name: data.teacher_name,
        attendance_date: data.attendance_date,
        status: data.status
      }
    });
    res.status(201).json({
      data,
      message: `Kehadiran guru ${data.teacher_name} (${data.status}) berhasil dicatat dan langsung terhubung ke Waka Kurikulum.`
    });
  }
);
app.delete("/api/teacher-attendance/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const id = String(req.params.id || "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: "INVALID_ID", message: "ID catatan tidak valid." });
    return;
  }
  const { data: existing, error: fetchErr } = await admin.from("teacher_attendance").select("id, recorded_by, teacher_name, attendance_date, status").eq("id", id).maybeSingle();
  if (fetchErr) {
    if (isMissingTableError(fetchErr, "teacher_attendance")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Jalankan Migrasi 006 (006_absensi_guru.sql) di menu Database terlebih dahulu."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: fetchErr.message });
    return;
  }
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Catatan kehadiran guru tidak ditemukan." });
    return;
  }
  const isPrivileged = user.roles.some(
    (r) => ["admin_sekolah", "waka_kurikulum", "tata_usaha"].includes(r)
  );
  if (!isPrivileged && existing.recorded_by !== user.id) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Piket pencatat, Waka Kurikulum, Tata Usaha, atau Admin yang dapat menghapus catatan ini."
    });
    return;
  }
  const { error } = await admin.from("teacher_attendance").delete().eq("id", id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({
    user,
    action: "DELETE_TEACHER_ATTENDANCE",
    entityName: "teacher_attendance",
    entityId: id,
    detail: {
      teacher_name: existing.teacher_name,
      attendance_date: existing.attendance_date,
      status: existing.status
    }
  });
  res.json({ message: "Catatan kehadiran guru berhasil dihapus." });
});
var disciplineRuleSchema = z.object({
  code: z.string().trim().max(30).optional().nullable(),
  category: z.enum(["Pelanggaran", "Prestasi"]),
  rule_group: z.string().trim().max(80).optional().nullable(),
  title: z.string().trim().min(2, "Uraian tata tertib/prestasi wajib diisi.").max(250),
  description: z.string().trim().max(1e3).optional().nullable(),
  points: z.coerce.number().int().min(0).max(1e3),
  handling_note: z.string().trim().max(500).optional().nullable()
});
app.get("/api/discipline-rules", async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const category = String(req.query.category || "").trim();
  const search = String(req.query.search || "").trim().toLowerCase();
  let query = admin.from("discipline_rules").select("*").eq("is_active", true).order("category").order("points", { ascending: true }).order("title");
  if (category === "Pelanggaran" || category === "Prestasi") {
    query = query.eq("category", category);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "discipline_rules")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel discipline_rules belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  let rows = data || [];
  if (search) {
    rows = rows.filter(
      (r) => String(r.title || "").toLowerCase().includes(search) || String(r.code || "").toLowerCase().includes(search) || String(r.rule_group || "").toLowerCase().includes(search) || String(r.description || "").toLowerCase().includes(search)
    );
  }
  res.json({ data: rows });
});
app.post(
  "/api/discipline-rules",
  requireAuth,
  requireRoles(["tata_usaha", "waka_kesiswaan", "kepala_sekolah", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = disciplineRuleSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("discipline_rules").insert({
      code: emptyToNull(parsed.data.code),
      category: parsed.data.category,
      rule_group: emptyToNull(parsed.data.rule_group) || "Umum",
      title: parsed.data.title,
      description: emptyToNull(parsed.data.description),
      points: parsed.data.points,
      handling_note: emptyToNull(parsed.data.handling_note),
      created_by: req.authUser.id
    }).select().single();
    if (error) {
      if (isMissingTableError(error, "discipline_rules")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "CREATE_DISCIPLINE_RULE",
      entityName: "discipline_rules",
      entityId: data.id,
      detail: { category: data.category, title: data.title, points: data.points }
    });
    res.status(201).json({ data, message: "Aturan tata tertib / poin berhasil disimpan." });
  }
);
app.post(
  "/api/discipline-rules/import",
  requireAuth,
  requireRoles(["tata_usaha", "waka_kesiswaan", "kepala_sekolah", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const rowsSchema = z.object({
      rows: z.array(disciplineRuleSchema).min(1, "Tidak ada baris data untuk diimpor.").max(500)
    });
    const parsed = rowsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const payload = parsed.data.rows.map((r) => ({
      code: emptyToNull(r.code),
      category: r.category,
      rule_group: emptyToNull(r.rule_group) || "Umum",
      title: r.title,
      description: emptyToNull(r.description),
      points: r.points,
      handling_note: emptyToNull(r.handling_note),
      created_by: req.authUser.id
    }));
    const { data, error } = await admin.from("discipline_rules").insert(payload).select();
    if (error) {
      if (isMissingTableError(error, "discipline_rules")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "IMPORT_DISCIPLINE_RULES",
      entityName: "discipline_rules",
      detail: { importedCount: (data || []).length }
    });
    res.status(201).json({
      data: data || [],
      message: `${(data || []).length} aturan tata tertib & poin berhasil diimpor ke database dan langsung tampil di profil siswa.`
    });
  }
);
app.post(
  "/api/discipline-rules/seed-tatib-2026",
  requireAuth,
  requireRoles(["tata_usaha", "waka_kesiswaan", "kepala_sekolah", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const { data: existing, error: existingErr } = await admin.from("discipline_rules").select("code");
    if (existingErr) {
      if (isMissingTableError(existingErr, "discipline_rules")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Jalankan Migrasi 007 & 008 di menu Database terlebih dahulu."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: existingErr.message });
      return;
    }
    const existingCodes = new Set(
      (existing || []).map((r) => (r.code || "").trim().toUpperCase()).filter(Boolean)
    );
    const toInsert = TATIB_2026_RULES.filter(
      (r) => !existingCodes.has(r.code.trim().toUpperCase())
    ).map((r) => ({
      code: r.code,
      category: r.category,
      rule_group: r.rule_group,
      title: r.title,
      description: r.isDirectExpulsion ? "Sanksi Langsung: Keluar / Dikembalikan kepada Orangtua" : r.pointRange ? `Rentang poin: ${r.pointRange[0]} s/d ${r.pointRange[1]} poin` : null,
      points: r.points,
      handling_note: r.handling_note,
      created_by: req.authUser.id
    }));
    if (toInsert.length === 0) {
      res.json({
        insertedCount: 0,
        totalOfficial: TATIB_2026_RULES.length,
        message: `Seluruh ${TATIB_2026_RULES.length} aturan Tata Tertib Resmi SMAN 2 Buay Bahuga (TP. 2026\u20132027) sudah lengkap di database.`
      });
      return;
    }
    const { data, error } = await admin.from("discipline_rules").insert(toInsert).select();
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "SEED_TATIB_2026",
      entityName: "discipline_rules",
      detail: { insertedCount: (data || []).length }
    });
    res.status(201).json({
      insertedCount: (data || []).length,
      totalOfficial: TATIB_2026_RULES.length,
      message: `${(data || []).length} aturan Tata Tertib Resmi TP. 2026\u20132027 berhasil dimuat ke database (${TATIB_2026_RULES.length - (data || []).length} sudah ada sebelumnya).`
    });
  }
);
app.delete(
  "/api/discipline-rules/:id",
  requireAuth,
  requireRoles(["tata_usaha", "waka_kesiswaan", "kepala_sekolah", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const id = String(req.params.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      res.status(400).json({ error: "INVALID_ID", message: "ID aturan tidak valid." });
      return;
    }
    const { error } = await admin.from("discipline_rules").delete().eq("id", id);
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "DELETE_DISCIPLINE_RULE",
      entityName: "discipline_rules",
      entityId: id
    });
    res.json({ message: "Aturan tata tertib berhasil dihapus." });
  }
);
var studentPointSchema = z.object({
  student_id: z.string().uuid("Siswa wajib dipilih."),
  rule_id: z.string().uuid().optional().nullable(),
  category: z.enum(["Pelanggaran", "Prestasi"]),
  title: z.string().trim().min(2, "Uraian pelanggaran/prestasi wajib diisi.").max(250),
  points: z.coerce.number().int().min(0).max(1e3),
  record_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid.").optional(),
  description: z.string().trim().max(1e3).optional().nullable(),
  follow_up: z.string().trim().max(500).optional().nullable()
});
app.get("/api/student-points", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const isStaff = user.roles.some((r) => r !== "murid");
  const studentIdParam = String(req.query.studentId || "").trim();
  const category = String(req.query.category || "").trim();
  const className = String(req.query.className || "").trim();
  let studentProfile = null;
  let ownStudentId = null;
  if (!isStaff) {
    const { data: ownStudent } = await admin.from("students").select("id, full_name, nis, nisn, class_name, status").eq("user_id", user.id).is("deleted_at", null).maybeSingle();
    if (!ownStudent) {
      res.json({
        data: [],
        unreadCount: 0,
        totals: { violationPoints: 0, achievementPoints: 0, violationCount: 0, achievementCount: 0 },
        studentProfile: null
      });
      return;
    }
    ownStudentId = ownStudent.id;
    studentProfile = ownStudent;
  }
  let query = admin.from("student_points").select("*, students(full_name, nisn, class_name)").order("record_date", { ascending: false }).order("created_at", { ascending: false }).limit(500);
  if (!isStaff && ownStudentId) {
    query = query.eq("student_id", ownStudentId);
  } else if (studentIdParam && /^[0-9a-f-]{36}$/i.test(studentIdParam)) {
    query = query.eq("student_id", studentIdParam);
  }
  if (category === "Pelanggaran" || category === "Prestasi") {
    query = query.eq("category", category);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "student_points")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel student_points belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  let rows = data || [];
  if (isStaff && className) {
    const targetKey = canonicalClassKey(className);
    rows = rows.filter((r) => canonicalClassKey(String(r.students?.class_name || "")) === targetKey);
  }
  const violationRows = rows.filter((r) => r.category === "Pelanggaran");
  const achievementRows = rows.filter((r) => r.category === "Prestasi");
  const totals = {
    violationPoints: violationRows.reduce((sum, r) => sum + Number(r.points || 0), 0),
    achievementPoints: achievementRows.reduce((sum, r) => sum + Number(r.points || 0), 0),
    violationCount: violationRows.length,
    achievementCount: achievementRows.length
  };
  const unreadCount = rows.filter((r) => !r.student_acknowledged_at).length;
  res.json({ data: rows, unreadCount, totals, studentProfile });
});
app.post(
  "/api/student-points",
  requireAuth,
  requireRoles(["waka_kesiswaan", "kepala_sekolah", "wali_kelas", "guru_bk", "guru_piket", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = studentPointSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("student_points").insert({
      student_id: parsed.data.student_id,
      rule_id: parsed.data.rule_id || null,
      category: parsed.data.category,
      title: parsed.data.title,
      points: parsed.data.points,
      record_date: parsed.data.record_date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
      description: emptyToNull(parsed.data.description),
      follow_up: emptyToNull(parsed.data.follow_up),
      academic_year_label: SCHOOL_INFO.defaultAcademicYear,
      recorded_by: req.authUser.id,
      recorded_by_name: req.authUser.fullName
    }).select("*, students(full_name, nisn, class_name)").single();
    if (error) {
      if (isMissingTableError(error, "student_points")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    let totalViolationPoints = 0;
    let triggeredEscalationLabels = [];
    let currentEscalation = getEscalationStatus(0);
    if (data.category === "Pelanggaran") {
      const { data: studentViolations } = await admin.from("student_points").select("points").eq("student_id", data.student_id).eq("category", "Pelanggaran").eq("academic_year_label", SCHOOL_INFO.defaultAcademicYear);
      totalViolationPoints = (studentViolations || []).reduce(
        (sum, row) => sum + Number(row.points || 0),
        0
      );
      currentEscalation = getEscalationStatus(totalViolationPoints);
      const crossedStep = currentEscalation.step;
      if (crossedStep) {
        const existingRes = await admin.from("discipline_escalations").select("threshold_points").eq("student_id", data.student_id).eq("academic_year_label", SCHOOL_INFO.defaultAcademicYear);
        if (!existingRes.error) {
          const alreadyLogged = new Set(
            (existingRes.data || []).map((r) => r.threshold_points)
          );
          const stepsToCreate = ESCALATION_STEPS.filter(
            (s) => s.threshold === crossedStep.threshold && !alreadyLogged.has(s.threshold)
          );
          if (stepsToCreate.length > 0) {
            const { error: escInsertErr } = await admin.from("discipline_escalations").insert(
              stepsToCreate.map((step) => ({
                student_id: data.student_id,
                proses_number: step.prosesNumber,
                call_label: step.callLabel,
                threshold_points: step.threshold,
                total_points_at_trigger: totalViolationPoints,
                handler_role: step.handlerRole,
                target_roles: step.notifyRoles,
                warning_level: step.warningLevel,
                action_required: step.actionText,
                status: "Menunggu Tindak Lanjut",
                academic_year_label: SCHOOL_INFO.defaultAcademicYear,
                triggered_by: req.authUser.id,
                triggered_by_name: req.authUser.fullName
              }))
            );
            if (!escInsertErr) {
              triggeredEscalationLabels = stepsToCreate.map((s) => `${s.prosesLabel} \u2014 ${s.callLabel} (${s.handlerLabel})`);
            }
          }
        }
      }
    }
    await writeAuditLog({
      user: req.authUser,
      action: "CREATE_STUDENT_POINT",
      entityName: "student_points",
      entityId: data.id,
      detail: {
        student_id: data.student_id,
        category: data.category,
        points: data.points,
        title: data.title,
        totalViolationPoints,
        prosesNumber: currentEscalation.prosesNumber
      }
    });
    const roleNotifText = currentEscalation.step && currentEscalation.notifyRoles.length > 0 ? ` Tahap aktif: ${currentEscalation.statusLabel} (Total ${totalViolationPoints} poin). Pemberitahuan otomatis diteruskan ke ${currentEscalation.notifyRoles.map((r) => ROLE_LABEL_MAP[r]).join(", ")}.` : "";
    res.status(201).json({
      data,
      totalViolationPoints,
      escalation: currentEscalation,
      triggeredEscalationLabels,
      message: `${data.category} (${data.points} poin) berhasil dicatat.${roleNotifText} Pemberitahuan otomatis juga muncul saat siswa membuka aplikasi.`
    });
  }
);
app.get("/api/discipline-escalations", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const isStaff = user.roles.some((r) => r !== "murid");
  let query = admin.from("discipline_escalations").select("*, students(full_name, nisn, class_name, user_id)").order("proses_number", { ascending: false }).order("created_at", { ascending: false });
  if (!isStaff) {
    const { data: myStudent } = await admin.from("students").select("id").eq("user_id", user.id).maybeSingle();
    if (!myStudent) {
      res.json({ data: [], migrationMissing: false });
      return;
    }
    query = query.eq("student_id", myStudent.id);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "discipline_escalations")) {
      res.json({
        data: [],
        migrationMissing: true,
        message: "Jalankan Migrasi 008 (008_tatib_dan_pembinaan_berjenjang.sql) untuk menyimpan log koordinasi & notifikasi tahap pembinaan."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [], migrationMissing: false });
});
app.patch("/api/discipline-escalations/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const isStaff = user.roles.some((r) => r !== "murid");
  if (!isStaff) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/staf yang dapat memperbarui status pembinaan." });
    return;
  }
  const patchSchema = z.object({
    status: z.enum(["Menunggu Tindak Lanjut", "Dalam Pembinaan", "Orang Tua Dihubungi", "Surat Diterbitkan", "Selesai"]).optional(),
    meeting_date: z.string().nullable().optional(),
    notes: z.string().max(1500).nullable().optional(),
    acknowledge_role: z.enum(["wali_kelas", "guru_bk", "waka_kesiswaan", "kepala_sekolah", "rapat_dewan_guru"]).optional()
  });
  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data: current, error: curErr } = await admin.from("discipline_escalations").select("*").eq("id", req.params.id).single();
  if (curErr || !current) {
    res.status(404).json({ error: "NOT_FOUND", message: "Data tahapan pembinaan tidak ditemukan." });
    return;
  }
  const ackMap = current.acknowledged_roles && typeof current.acknowledged_roles === "object" ? { ...current.acknowledged_roles } : {};
  if (parsed.data.acknowledge_role) {
    ackMap[parsed.data.acknowledge_role] = {
      by: user.fullName,
      at: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  const updatePayload = {
    acknowledged_roles: ackMap,
    handled_by: user.id,
    handled_by_name: user.fullName
  };
  if (parsed.data.status !== void 0) updatePayload.status = parsed.data.status;
  if (parsed.data.meeting_date !== void 0) updatePayload.meeting_date = emptyToNull(parsed.data.meeting_date);
  if (parsed.data.notes !== void 0) updatePayload.notes = emptyToNull(parsed.data.notes);
  const { data, error } = await admin.from("discipline_escalations").update(updatePayload).eq("id", req.params.id).select("*, students(full_name, nisn, class_name)").single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({
    user,
    action: "UPDATE_DISCIPLINE_ESCALATION",
    entityName: "discipline_escalations",
    entityId: data.id,
    detail: { status: data.status, acknowledge_role: parsed.data.acknowledge_role }
  });
  res.json({ data, message: "Status koordinasi pembinaan berjenjang berhasil diperbarui." });
});
app.patch("/api/student-points/:id/acknowledge", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const id = String(req.params.id || "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: "INVALID_ID", message: "ID catatan tidak valid." });
    return;
  }
  const { data: ownStudent } = await admin.from("students").select("id").eq("user_id", user.id).is("deleted_at", null).maybeSingle();
  const { data: row } = await admin.from("student_points").select("id, student_id").eq("id", id).maybeSingle();
  if (!row) {
    res.status(404).json({ error: "NOT_FOUND", message: "Catatan poin tidak ditemukan." });
    return;
  }
  const isStaff = user.roles.some((r) => r !== "murid");
  if (!isStaff && (!ownStudent || ownStudent.id !== row.student_id)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Tidak dapat menandai catatan milik siswa lain." });
    return;
  }
  const { data, error } = await admin.from("student_points").update({ student_acknowledged_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", id).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data, message: "Pemberitahuan telah ditandai sudah dibaca." });
});
app.delete("/api/student-points/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const id = String(req.params.id || "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: "INVALID_ID", message: "ID catatan tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("student_points").select("id, recorded_by").eq("id", id).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Catatan poin tidak ditemukan." });
    return;
  }
  const isPrivileged = user.roles.some((r) => ["admin_sekolah", "waka_kesiswaan", "tata_usaha"].includes(r));
  if (!isPrivileged && existing.recorded_by !== user.id) {
    res.status(403).json({ error: "FORBIDDEN", message: "Anda tidak berwenang menghapus catatan ini." });
    return;
  }
  const { error } = await admin.from("student_points").delete().eq("id", id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({ user, action: "DELETE_STUDENT_POINT", entityName: "student_points", entityId: id });
  res.json({ message: "Catatan poin siswa berhasil dihapus." });
});
var sarprasSchema = z.object({
  class_name: z.string().trim().min(1, "Kelas wajib dipilih.").max(30),
  report_type: z.enum(["Kerusakan", "Kebutuhan Kelas"]),
  item_name: z.string().trim().min(2, "Nama sarana/prasarana wajib diisi.").max(150),
  quantity: z.coerce.number().int().min(1).max(500).default(1),
  urgency: z.enum(["Rendah", "Sedang", "Tinggi"]).default("Sedang"),
  description: z.string().trim().min(5, "Uraian kerusakan/kebutuhan minimal 5 karakter.").max(1e3)
});
app.get("/api/sarpras-reports", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Akses khusus guru dan staf sekolah." });
    return;
  }
  const status = String(req.query.status || "").trim();
  let query = admin.from("sarpras_reports").select("*").order("created_at", { ascending: false }).limit(300);
  if (["Menunggu", "Diproses", "Selesai", "Ditolak"].includes(status)) {
    query = query.eq("status", status);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "sarpras_reports")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel sarpras_reports belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post(
  "/api/sarpras-reports",
  requireAuth,
  requireRoles(["wali_kelas", "waka_sarpras", "guru_mapel", "guru_piket", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = sarprasSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("sarpras_reports").insert({
      ...parsed.data,
      academic_year_label: SCHOOL_INFO.defaultAcademicYear,
      reported_by: req.authUser.id,
      reported_by_name: req.authUser.fullName
    }).select().single();
    if (error) {
      if (isMissingTableError(error, "sarpras_reports")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "CREATE_SARPRAS_REPORT",
      entityName: "sarpras_reports",
      entityId: data.id,
      detail: { class_name: data.class_name, report_type: data.report_type, item_name: data.item_name }
    });
    res.status(201).json({ data, message: "Laporan Sarpras kelas berhasil dikirim ke Waka Sarpras." });
  }
);
app.patch(
  "/api/sarpras-reports/:id",
  requireAuth,
  requireRoles(["waka_sarpras", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const id = String(req.params.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      res.status(400).json({ error: "INVALID_ID", message: "ID laporan tidak valid." });
      return;
    }
    const patchSchema = z.object({
      status: z.enum(["Menunggu", "Diproses", "Selesai", "Ditolak"]),
      sarpras_response: z.string().trim().max(1e3).optional().nullable()
    });
    const parsed = patchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("sarpras_reports").update({
      status: parsed.data.status,
      sarpras_response: emptyToNull(parsed.data.sarpras_response),
      handled_by: req.authUser.id,
      handled_by_name: req.authUser.fullName
    }).eq("id", id).select().single();
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "UPDATE_SARPRAS_REPORT",
      entityName: "sarpras_reports",
      entityId: id,
      detail: { status: data.status }
    });
    res.json({ data, message: `Status laporan Sarpras diperbarui menjadi ${data.status}.` });
  }
);
app.delete("/api/sarpras-reports/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const id = String(req.params.id || "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: "INVALID_ID", message: "ID laporan tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("sarpras_reports").select("id, reported_by").eq("id", id).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Laporan Sarpras tidak ditemukan." });
    return;
  }
  const isPrivileged = user.roles.some((r) => ["admin_sekolah", "waka_sarpras", "tata_usaha"].includes(r));
  if (!isPrivileged && existing.reported_by !== user.id) {
    res.status(403).json({ error: "FORBIDDEN", message: "Tidak berwenang menghapus laporan ini." });
    return;
  }
  const { error } = await admin.from("sarpras_reports").delete().eq("id", id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Laporan Sarpras berhasil dihapus." });
});
var humasVisitSchema = z.object({
  student_id: z.string().uuid().optional().nullable(),
  student_name: z.string().trim().min(2, "Nama siswa wajib diisi.").max(150),
  class_name: z.string().trim().min(1, "Kelas wajib diisi.").max(30),
  visit_type: z.enum(["Penjengukan Siswa Sakit", "Takziah / Duka", "Kunjungan Rumah", "Kegiatan Sosial Lainnya"]).default("Penjengukan Siswa Sakit"),
  visit_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid."),
  visit_time: z.string().trim().max(20).optional().nullable(),
  location_address: z.string().trim().min(3, "Alamat/lokasi kunjungan wajib diisi.").max(300),
  reason_notes: z.string().trim().min(4, "Keterangan kondisi/keperluan wajib diisi.").max(1e3)
});
app.get("/api/humas-visits", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Akses khusus guru dan staf sekolah." });
    return;
  }
  const { data, error } = await admin.from("humas_visits").select("*").order("visit_date", { ascending: false }).order("created_at", { ascending: false }).limit(300);
  if (error) {
    if (isMissingTableError(error, "humas_visits")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel humas_visits belum tersedia. Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post(
  "/api/humas-visits",
  requireAuth,
  requireRoles(["wali_kelas", "waka_humas", "guru_bk", "waka_kesiswaan", "guru_mapel", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const parsed = humasVisitSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("humas_visits").insert({
      student_id: parsed.data.student_id || null,
      student_name: parsed.data.student_name,
      class_name: parsed.data.class_name,
      visit_type: parsed.data.visit_type,
      visit_date: parsed.data.visit_date,
      visit_time: emptyToNull(parsed.data.visit_time),
      location_address: parsed.data.location_address,
      reason_notes: parsed.data.reason_notes,
      academic_year_label: SCHOOL_INFO.defaultAcademicYear,
      reported_by: req.authUser.id,
      reported_by_name: req.authUser.fullName
    }).select().single();
    if (error) {
      if (isMissingTableError(error, "humas_visits")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Jalankan Migrasi 007 (007_koordinasi_waka_dan_poin.sql) di menu Database terlebih dahulu."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "CREATE_HUMAS_VISIT",
      entityName: "humas_visits",
      entityId: data.id,
      detail: { student_name: data.student_name, class_name: data.class_name, visit_type: data.visit_type }
    });
    res.status(201).json({ data, message: "Laporan penjengukan/kunjungan siswa berhasil dikirim ke Waka Humas." });
  }
);
app.patch(
  "/api/humas-visits/:id",
  requireAuth,
  requireRoles(["waka_humas", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const id = String(req.params.id || "");
    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      res.status(400).json({ error: "INVALID_ID", message: "ID kunjungan tidak valid." });
      return;
    }
    const patchSchema = z.object({
      status: z.enum(["Menunggu", "Didampingi Waka", "Diutus Guru", "Selesai"]),
      assigned_companion_name: z.string().trim().max(200).optional().nullable(),
      humas_response: z.string().trim().max(1e3).optional().nullable()
    });
    const parsed = patchSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const companion = parsed.data.status === "Didampingi Waka" && !parsed.data.assigned_companion_name?.trim() ? req.authUser.fullName : emptyToNull(parsed.data.assigned_companion_name);
    const { data, error } = await admin.from("humas_visits").update({
      status: parsed.data.status,
      assigned_companion_name: companion,
      humas_response: emptyToNull(parsed.data.humas_response),
      handled_by: req.authUser.id,
      handled_by_name: req.authUser.fullName
    }).eq("id", id).select().single();
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    await writeAuditLog({
      user: req.authUser,
      action: "UPDATE_HUMAS_VISIT",
      entityName: "humas_visits",
      entityId: id,
      detail: { status: data.status, companion: data.assigned_companion_name }
    });
    res.json({ data, message: `Tindak lanjut kunjungan berhasil diperbarui (${data.status}).` });
  }
);
app.delete("/api/humas-visits/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const id = String(req.params.id || "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) {
    res.status(400).json({ error: "INVALID_ID", message: "ID kunjungan tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("humas_visits").select("id, reported_by").eq("id", id).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Laporan kunjungan tidak ditemukan." });
    return;
  }
  const isPrivileged = user.roles.some((r) => ["admin_sekolah", "waka_humas", "tata_usaha"].includes(r));
  if (!isPrivileged && existing.reported_by !== user.id) {
    res.status(403).json({ error: "FORBIDDEN", message: "Tidak berwenang menghapus laporan ini." });
    return;
  }
  const { error } = await admin.from("humas_visits").delete().eq("id", id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Laporan kunjungan berhasil dihapus." });
});
app.get("/api/discipline-incidents", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const isBkOrAdmin = user.roles.some((r) => r === "guru_bk" || r === "admin_sekolah");
  let query = admin.from("discipline_incidents").select("*, students(full_name, class_name)").order("incident_date", { ascending: false }).limit(200);
  if (!isBkOrAdmin) {
    query = query.eq("is_confidential_bk", false);
  }
  const { data, error } = await query;
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/discipline-incidents", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    student_id: z.string().uuid(),
    incident_type: z.string().min(2),
    location: z.string().optional(),
    chronology: z.string().min(5),
    initial_action: z.string().optional(),
    is_confidential_bk: z.boolean().default(false),
    visible_to_student: z.boolean().default(false)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("discipline_incidents").insert({ ...parsed.data, recorded_by: req.authUser.id, recorded_by_name: req.authUser.fullName }).select("*, students(full_name, class_name)").single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Catatan kejadian/pembinaan berhasil disimpan." });
});
app.get("/api/parent-summons", requireAuth, requireRoles(["tata_usaha", "wali_kelas", "guru_bk", "waka_kesiswaan"]), async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from("parent_summons").select("*, students(full_name, nisn, class_name, guardian_phone)").order("created_at", { ascending: false });
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.put("/api/parent-summons/:id", requireAuth, requireRoles(["tata_usaha", "wali_kelas", "guru_bk", "waka_kesiswaan"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    letter_number: z.string().optional().nullable(),
    meeting_date: z.string().optional().nullable(),
    meeting_time: z.string().optional().nullable(),
    meeting_place: z.string().optional().nullable(),
    signatory_name: z.string().optional().nullable(),
    signatory_nip: z.string().optional().nullable(),
    status: z.enum(["Draft", "Menunggu Persetujuan", "Disetujui", "Diberikan", "Selesai", "Dibatalkan"]).optional(),
    follow_up_notes: z.string().optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const updatePayload = { ...parsed.data };
  if (parsed.data.status === "Disetujui") {
    updatePayload.approved_by = req.authUser.id;
    updatePayload.approved_at = (/* @__PURE__ */ new Date()).toISOString();
  }
  const { data, error } = await admin.from("parent_summons").update(updatePayload).eq("id", req.params.id).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data, message: "Surat panggilan orang tua berhasil diperbarui." });
});
app.get("/api/teaching-modules", requireAuth, async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from("teaching_modules").select("*").order("created_at", { ascending: false });
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/teaching-modules", requireAuth, requireRoles(["guru_mapel", "waka_kurikulum"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    subject_name: z.string().min(2),
    grade_level: z.enum(["X", "XI", "XII"]),
    phase: z.string().default("E"),
    semester_name: z.enum(["Ganjil", "Genap"]),
    academic_year_label: z.string().default("2026/2027"),
    doc_type: z.string().default("Modul Ajar/RPP"),
    chapter: z.string().min(1),
    title: z.string().min(2),
    content_markdown: z.string().min(10),
    author_name: z.string().optional(),
    author_nip: z.string().optional(),
    is_ai_assisted: z.boolean().default(true)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("teaching_modules").insert({ ...parsed.data, created_by: req.authUser.id }).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Perangkat pembelajaran berhasil disimpan ke database." });
});
app.delete("/api/teaching-modules/:id", requireAuth, requireRoles(["guru_mapel", "waka_kurikulum"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from("teaching_modules").delete().eq("id", req.params.id);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Perangkat pembelajaran berhasil dihapus." });
});
var MEDIA_LINK_SECTIONS = [
  "modul-ajar",
  "video-pembelajaran",
  "bank-soal",
  "ruang-murid",
  "osn-tka",
  "ekskul-osis",
  "informasi"
];
var MEDIA_LINK_WRITE_ROLES = [
  "admin_sekolah",
  "waka_kurikulum",
  "waka_kesiswaan",
  "guru_mapel",
  "pembimbing_osn",
  "pembina_osis",
  "pembina_ekskul",
  "wali_kelas",
  "guru_bk",
  "guru_piket",
  "tata_usaha"
];
function parseSafeMediaUrl(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return null;
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return null;
  }
  const safeUrl = parsed.toString();
  const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
  const pathname = parsed.pathname;
  if (host === "youtu.be") {
    const id = pathname.replace(/^\/+/, "").split("/")[0];
    if (id && /^[a-zA-Z0-9_-]{6,15}$/.test(id)) {
      return { safeUrl, provider: "youtube", embedUrl: `https://www.youtube.com/embed/${id}` };
    }
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com" || host === "youtube-nocookie.com") {
    const vParam = parsed.searchParams.get("v");
    if (vParam && /^[a-zA-Z0-9_-]{6,15}$/.test(vParam)) {
      return { safeUrl, provider: "youtube", embedUrl: `https://www.youtube.com/embed/${vParam}` };
    }
    const shortsMatch = pathname.match(/^\/(shorts|embed|live)\/([a-zA-Z0-9_-]{6,15})/);
    if (shortsMatch?.[2]) {
      return { safeUrl, provider: "youtube", embedUrl: `https://www.youtube.com/embed/${shortsMatch[2]}` };
    }
  }
  if (host === "drive.google.com") {
    const fileMatch = pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParam = parsed.searchParams.get("id");
    const fileId = fileMatch?.[1] || idParam;
    if (fileId && /^[a-zA-Z0-9_-]{10,}$/.test(fileId)) {
      return { safeUrl, provider: "gdrive", embedUrl: `https://drive.google.com/file/d/${fileId}/preview` };
    }
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const vimeoMatch = pathname.match(/\/(?:video\/)?(\d{5,15})/);
    if (vimeoMatch?.[1]) {
      return { safeUrl, provider: "vimeo", embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
    }
  }
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(pathname)) {
    return { safeUrl, provider: "direct-video", embedUrl: safeUrl };
  }
  return { safeUrl, provider: "link", embedUrl: null };
}
function isMissingMediaLinksTableError(err) {
  if (!err) return false;
  const msg = String(err.message || "").toLowerCase();
  return err.code === "42P01" || err.code === "PGRST205" || msg.includes("media_links") && (msg.includes("does not exist") || msg.includes("schema cache"));
}
app.get("/api/media-links", async (req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({
      error: "SUPABASE_NOT_CONFIGURED",
      message: "Database Supabase belum dikonfigurasi."
    });
    return;
  }
  const sectionsParam = String(req.query.sections || "").trim();
  const subjectParam = String(req.query.subject || "").trim();
  let query = admin.from("media_links").select("*").eq("is_published", true).order("created_at", { ascending: false }).limit(200);
  if (sectionsParam) {
    const validSections = sectionsParam.split(",").map((s) => s.trim()).filter(
      (s) => MEDIA_LINK_SECTIONS.includes(s)
    );
    if (validSections.length > 0) {
      query = query.in("section", validSections);
    }
  }
  if (subjectParam) {
    query = query.eq("subject_name", subjectParam);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingMediaLinksTableError(error)) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel media_links belum tersedia di Supabase. Silakan jalankan Migrasi 004 (004_media_links.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/media-links", requireAuth, requireRoles(MEDIA_LINK_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    section: z.enum(MEDIA_LINK_SECTIONS),
    subject_name: z.string().trim().max(120).optional().nullable(),
    grade_level: z.string().trim().max(20).optional().nullable(),
    title: z.string().trim().min(2, "Judul video/materi minimal 2 karakter.").max(180),
    notes: z.string().trim().max(600).optional().nullable(),
    url: z.string().trim().min(5, "Alamat link wajib diisi.").max(1e3)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data link tidak valid."
    });
    return;
  }
  const detected = parseSafeMediaUrl(parsed.data.url);
  if (!detected) {
    res.status(400).json({
      error: "INVALID_URL",
      message: "Format link tidak valid. Gunakan tautan yang diawali https:// atau http://."
    });
    return;
  }
  const { data, error } = await admin.from("media_links").insert({
    section: parsed.data.section,
    subject_name: emptyToNull(parsed.data.subject_name),
    grade_level: emptyToNull(parsed.data.grade_level),
    title: parsed.data.title,
    notes: emptyToNull(parsed.data.notes),
    url: detected.safeUrl,
    provider: detected.provider,
    embed_url: detected.embedUrl,
    created_by: req.authUser.id,
    created_by_name: req.authUser.fullName,
    is_published: true
  }).select().single();
  if (error) {
    if (isMissingMediaLinksTableError(error)) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel media_links belum tersedia di Supabase. Jalankan Migrasi 004 (004_media_links.sql) di menu Database terlebih dahulu."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({
    user: req.authUser,
    action: "CREATE_MEDIA_LINK",
    entityName: "media_links",
    entityId: data.id,
    detail: { section: data.section, subject_name: data.subject_name, provider: data.provider }
  });
  res.status(201).json({
    data,
    message: "Link video/materi berhasil disimpan ke database sekolah dan langsung tampil di perangkat murid."
  });
});
app.delete("/api/media-links/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idSchema = z.string().uuid("ID tautan tidak valid.");
  const idParsed = idSchema.safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: idParsed.error.issues[0]?.message });
    return;
  }
  const { data: existing, error: fetchErr } = await admin.from("media_links").select("id, title, created_by, subject_name").eq("id", idParsed.data).maybeSingle();
  if (fetchErr) {
    if (isMissingMediaLinksTableError(fetchErr)) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel media_links belum tersedia di Supabase. Jalankan Migrasi 004 terlebih dahulu."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: fetchErr.message });
    return;
  }
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Tautan video/materi tidak ditemukan atau sudah dihapus." });
    return;
  }
  const user = req.authUser;
  const isOwner = Boolean(existing.created_by && existing.created_by === user.id);
  const isPrivileged = user.roles.some((r) => r === "admin_sekolah" || r === "waka_kurikulum");
  if (!isOwner && !isPrivileged) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya guru mata pelajaran yang menambahkan link ini (atau Admin/Waka Kurikulum) yang dapat menghapusnya."
    });
    return;
  }
  const { error: delErr } = await admin.from("media_links").delete().eq("id", idParsed.data);
  if (delErr) {
    res.status(500).json({ error: "DB_ERROR", message: delErr.message });
    return;
  }
  await writeAuditLog({
    user,
    action: "DELETE_MEDIA_LINK",
    entityName: "media_links",
    entityId: idParsed.data,
    detail: { title: existing.title, subject_name: existing.subject_name }
  });
  res.json({ message: "Link video/materi berhasil dihapus dari database sekolah." });
});
app.get("/api/questions", requireAuth, requireRoles(["guru_mapel", "waka_kurikulum", "pengawas_ujian", "pembimbing_osn"]), async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from("questions").select("*, question_answer_keys(correct_answer, explanation, rubric_text)").order("created_at", { ascending: false }).limit(300);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/questions", requireAuth, requireRoles(["guru_mapel", "waka_kurikulum", "pembimbing_osn"]), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    subject_name: z.string().min(2),
    grade_level: z.enum(["X", "XI", "XII"]),
    semester_name: z.enum(["Ganjil", "Genap"]),
    chapter: z.string().min(1),
    question_type: z.enum(["PG", "Uraian"]),
    difficulty: z.enum(["Mudah", "Sedang", "Sulit", "Olimpiade"]).default("Sedang"),
    assessment_type: z.string().default("Kuis"),
    question_text: z.string().min(5),
    options: z.array(z.object({ key: z.string(), text: z.string() })).optional(),
    correct_answer: z.string().min(1),
    explanation: z.string().optional(),
    is_ai_assisted: z.boolean().default(false)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { correct_answer, explanation, ...questionFields } = parsed.data;
  const { data: q, error: qErr } = await admin.from("questions").insert({ ...questionFields, created_by: req.authUser.id }).select().single();
  if (qErr) {
    res.status(500).json({ error: "DB_ERROR", message: qErr.message });
    return;
  }
  await admin.from("question_answer_keys").insert({
    question_id: q.id,
    correct_answer,
    explanation: explanation || null
  });
  res.status(201).json({ data: q, message: "Soal dan kunci jawaban terproteksi berhasil disimpan." });
});
var EXAM_SEMESTER_SESSION_SECRET = process.env.EXAM_SESSION_SECRET || crypto.randomBytes(32).toString("hex");
var memoryActiveExamTokens = [];
var memoryCompletedExamLocks = /* @__PURE__ */ new Set();
var examVerifyAttemptTracker = /* @__PURE__ */ new Map();
function normalizeExamToken(value) {
  return String(value || "").replace(/[^A-Z0-9]/gi, "").toUpperCase();
}
function canManageExamTokens(user) {
  if (!user) return false;
  if (isPrimaryOwnerEmail(user.email)) return true;
  return user.roles.some(
    (r) => ["pengawas_ujian", "waka_kurikulum", "kepala_sekolah", "admin_sekolah", "guru_mapel", "tata_usaha"].includes(r)
  );
}
function safeTokenEquals(a, b) {
  const bufA = Buffer.from(normalizeExamToken(a), "utf8");
  const bufB = Buffer.from(normalizeExamToken(b), "utf8");
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
function pruneExpiredTokens(list) {
  const now = Date.now();
  return list.filter((t) => {
    const exp = Date.parse(t.expiresAt);
    return Number.isFinite(exp) && exp > now;
  });
}
async function readActiveExamTokens() {
  const memValid = pruneExpiredTokens(memoryActiveExamTokens);
  const admin = createSupabaseAdminClient();
  if (!admin) {
    memoryActiveExamTokens = memValid;
    return memValid;
  }
  try {
    const { data, error } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "exam_active_tokens").maybeSingle();
    if (error || !data?.state_json) {
      memoryActiveExamTokens = memValid;
      return memValid;
    }
    const stateJson = data.state_json;
    const remoteValid = pruneExpiredTokens(Array.isArray(stateJson.tokens) ? stateJson.tokens : []);
    const merged = /* @__PURE__ */ new Map();
    [...remoteValid, ...memValid].forEach((t) => merged.set(t.token, t));
    const list = pruneExpiredTokens(Array.from(merged.values())).sort(
      (a, b) => b.issuedAt.localeCompare(a.issuedAt)
    );
    memoryActiveExamTokens = list;
    return list;
  } catch {
    memoryActiveExamTokens = memValid;
    return memValid;
  }
}
async function writeActiveExamTokens(tokens, actorEmail) {
  const clean = pruneExpiredTokens(tokens).slice(0, 60);
  memoryActiveExamTokens = clean;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  try {
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: "exam_active_tokens",
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `TK-${Date.now()}`,
        state_json: { tokens: clean, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
function buildExamLockKeys(params) {
  const keys = [];
  const pkt = params.packetId.trim();
  const cls = params.className.trim().toLowerCase();
  const name = params.studentName.trim().toLowerCase().replace(/\s+/g, " ");
  const no = String(params.examNumber || "").trim().toLowerCase().replace(/\s+/g, "");
  if (no) keys.push(`${pkt}::no::${no}`);
  if (cls && name) keys.push(`${pkt}::name::${cls}::${name}`);
  return keys;
}
function signExamSessionToken(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", EXAM_SEMESTER_SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
function verifyExamSessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac("sha256", EXAM_SEMESTER_SESSION_SECRET).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!payload.packetId || !payload.expiresAtMs || Date.now() > payload.expiresAtMs) {
      return null;
    }
    return {
      packetId: String(payload.packetId),
      className: String(payload.className || ""),
      studentName: String(payload.studentName || ""),
      examNumber: String(payload.examNumber || ""),
      tokenUsed: String(payload.tokenUsed || ""),
      roomCode: String(payload.roomCode || "R01"),
      expiresAtMs: Number(payload.expiresAtMs)
    };
  } catch {
    return null;
  }
}
function isSemesterExamPreset(presetId) {
  return presetId === "uas_ganjil" || presetId === "uas_genap";
}
function packetTargetsClass(packet, className) {
  if (!className || className === "Semua Kelas") return true;
  if (Array.isArray(packet.targetClasses) && packet.targetClasses.length > 0) {
    return packet.targetClasses.includes(className) || packet.targetClasses.includes("Semua Kelas");
  }
  if (!packet.targetClass || packet.targetClass === "Semua Kelas") return true;
  return packet.targetClass.split(",").map((s) => s.trim()).includes(className);
}
app.post("/api/exams/token/rotate", requireAuth, async (req, res) => {
  if (!canManageExamTokens(req.authUser)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Pengawas Ujian, Guru, atau Panitia Ujian yang dapat menerbitkan token."
    });
    return;
  }
  const schema = z.object({
    className: z.string().max(40).optional(),
    roomCode: z.string().max(30).optional(),
    subjectName: z.string().max(120).optional(),
    semester: z.enum(["Ganjil", "Genap"]).optional(),
    proctorName: z.string().max(140).optional(),
    durationMinutes: z.number().int().min(5).max(180).optional()
  }).optional();
  const parsed = schema.safeParse(req.body || {});
  const meta = parsed.success && parsed.data ? parsed.data : {};
  const durationMinutes = meta.durationMinutes || 60;
  const rawClass = meta.className?.trim() || "";
  if (!rawClass || rawClass.toLowerCase() === "semua kelas" || rawClass.toLowerCase() === "semua") {
    res.status(400).json({
      error: "CLASS_REQUIRED",
      message: "Pilih kelas spesifik yang sedang diawas terlebih dahulu. Token ujian tidak dapat diterbitkan untuk semua kelas."
    });
    return;
  }
  const scopedClass = rawClass;
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(6);
  let token = "";
  for (let i = 0; i < 6; i++) {
    token += chars[bytes[i] % chars.length];
  }
  const issuedAt = (/* @__PURE__ */ new Date()).toISOString();
  const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1e3).toISOString();
  const record = {
    token,
    issuedAt,
    expiresAt,
    durationMinutes,
    className: scopedClass,
    roomCode: meta.roomCode?.trim() || void 0,
    subjectName: meta.subjectName?.trim() || void 0,
    semester: meta.semester,
    proctorName: meta.proctorName?.trim() || req.authUser?.fullName,
    issuedByEmail: req.authUser?.email
  };
  const existing = await readActiveExamTokens();
  const persistedRemote = await writeActiveExamTokens([record, ...existing], req.authUser?.email);
  res.json({
    ...record,
    persistedRemote
  });
});
app.get("/api/exams/tokens/active", requireAuth, async (req, res) => {
  if (!canManageExamTokens(req.authUser)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Akses daftar token hanya untuk Pengawas Ujian, Guru, atau Panitia Ujian."
    });
    return;
  }
  const tokens = await readActiveExamTokens();
  res.json({ data: tokens });
});
app.delete("/api/exams/tokens/:token", requireAuth, async (req, res) => {
  if (!canManageExamTokens(req.authUser)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Anda tidak memiliki izin mencabut token ujian."
    });
    return;
  }
  const target = normalizeExamToken(String(req.params.token || ""));
  if (!target) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Kode token tidak valid." });
    return;
  }
  const existing = await readActiveExamTokens();
  const next = existing.filter((t) => normalizeExamToken(t.token) !== target);
  await writeActiveExamTokens(next, req.authUser?.email);
  res.json({ deleted: true, data: next, message: `Token ${target} berhasil dicabut.` });
});
app.get("/api/grades", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  const isStaff = user.roles.some((r) => r !== "murid");
  const className = String(req.query.className || "").trim();
  const subjectName = String(req.query.subject || "").trim();
  const semesterName = String(req.query.semester || "").trim();
  const componentName = String(req.query.component || "").trim();
  if (!isStaff) {
    const { data: student } = await admin.from("students").select("id").eq("user_id", user.id).maybeSingle();
    if (!student) {
      res.json({ data: [] });
      return;
    }
    let studentQuery = admin.from("grades").select("*").eq("student_id", student.id).eq("is_published", true).order("updated_at", { ascending: false });
    if (subjectName) studentQuery = studentQuery.eq("subject_name", subjectName);
    if (semesterName) studentQuery = studentQuery.eq("semester_name", semesterName);
    const { data: data2, error: error2 } = await studentQuery;
    if (error2) {
      res.status(500).json({ error: "DB_ERROR", message: error2.message });
      return;
    }
    res.json({ data: data2 || [] });
    return;
  }
  let staffQuery = admin.from("grades").select("*, students(full_name, class_name, nisn)").order("updated_at", { ascending: false }).limit(600);
  if (className) staffQuery = staffQuery.eq("class_name", className);
  if (subjectName) staffQuery = staffQuery.eq("subject_name", subjectName);
  if (semesterName) staffQuery = staffQuery.eq("semester_name", semesterName);
  if (componentName) staffQuery = staffQuery.eq("component_name", componentName);
  const { data, error } = await staffQuery;
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
function isMissingTableError(err, tableName) {
  if (!err) return false;
  const msg = String(err.message || "").toLowerCase();
  return err.code === "42P01" || err.code === "PGRST205" || msg.includes(tableName.toLowerCase()) && (msg.includes("does not exist") || msg.includes("schema cache"));
}
function parseSafeHttpUrl(rawUrl) {
  try {
    const trimmed = rawUrl.trim();
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    if (!parsed.hostname || !parsed.hostname.includes(".")) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}
async function resolveActiveAcademicYearId(admin) {
  const { data: active } = await admin.from("academic_years").select("id").eq("is_active", true).limit(1).maybeSingle();
  if (active?.id) return active.id;
  const { data: byLabel } = await admin.from("academic_years").select("id").eq("label", SCHOOL_INFO.defaultAcademicYear).limit(1).maybeSingle();
  if (byLabel?.id) return byLabel.id;
  const { data: created } = await admin.from("academic_years").insert({ label: SCHOOL_INFO.defaultAcademicYear, is_active: true }).select("id").maybeSingle();
  return created?.id || null;
}
var GRADE_WRITE_ROLES = ["guru_mapel", "wali_kelas", "waka_kurikulum"];
var ATTENDANCE_WRITE_ROLES = ["tata_usaha", "guru_piket", "wali_kelas", "waka_kesiswaan", "guru_mapel"];
var JOURNAL_WRITE_ROLES = ["guru_mapel", "wali_kelas", "guru_piket", "waka_kurikulum"];
var SCHEDULE_WRITE_ROLES = ["tata_usaha", "waka_kurikulum", "guru_mapel"];
var CALENDAR_WRITE_ROLES = ["tata_usaha", "waka_kurikulum", "waka_kesiswaan"];
var ANNOUNCEMENT_WRITE_ROLES = [
  "tata_usaha",
  "guru_mapel",
  "guru_piket",
  "wali_kelas",
  "guru_bk",
  "waka_kurikulum",
  "waka_kesiswaan",
  "waka_sarpras",
  "waka_humas",
  "pembimbing_osn",
  "pembina_osis",
  "pembina_ekskul"
];
var ASSIGNMENT_WRITE_ROLES = ["guru_mapel", "wali_kelas", "waka_kurikulum", "pembimbing_osn"];
app.post("/api/attendance/daily/bulk", requireAuth, requireRoles(ATTENDANCE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    attendance_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid (YYYY-MM-DD)."),
    records: z.array(
      z.object({
        student_id: z.string().uuid(),
        status: z.enum(["H", "S", "I", "A", "T"]),
        notes: z.string().max(300).optional().nullable()
      })
    ).min(1, "Minimal 1 data kehadiran siswa.").max(100)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data absensi tidak valid." });
    return;
  }
  const rows = parsed.data.records.map((r) => ({
    student_id: r.student_id,
    attendance_date: parsed.data.attendance_date,
    status: r.status,
    notes: emptyToNull(r.notes),
    recorded_by: req.authUser.id
  }));
  const { error } = await admin.from("attendance_daily").upsert(rows, { onConflict: "student_id,attendance_date" });
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  const alpaIds = parsed.data.records.filter((r) => r.status === "A").map((r) => r.student_id);
  const alerts = [];
  if (alpaIds.length > 0) {
    const monthPrefix = parsed.data.attendance_date.slice(0, 7);
    const { data: monthAlpa } = await admin.from("attendance_daily").select("student_id, attendance_date").in("student_id", alpaIds).eq("status", "A").gte("attendance_date", `${monthPrefix}-01`);
    const countMap = /* @__PURE__ */ new Map();
    for (const row of monthAlpa || []) {
      countMap.set(row.student_id, (countMap.get(row.student_id) || 0) + 1);
    }
    const flaggedIds = [...countMap.entries()].filter(([, cnt]) => cnt > 7).map(([id]) => id);
    if (flaggedIds.length > 0) {
      const { data: flaggedStudents } = await admin.from("students").select("id, full_name, guardian_name").in("id", flaggedIds);
      for (const s of flaggedStudents || []) {
        const cnt = countMap.get(s.id) || 0;
        const triggerRule = `Alpa ${cnt} hari pada bulan ${monthPrefix} (> 7 hari)`;
        alerts.push(`${s.full_name} (${triggerRule})`);
        await admin.from("parent_summons").insert({
          student_id: s.id,
          parent_name: s.guardian_name || "Orang Tua/Wali",
          reason: `Peringatan otomatis ketidakhadiran: ${triggerRule}`,
          trigger_rule: triggerRule,
          status: "Draft",
          created_by: req.authUser.id
        });
      }
    }
  }
  await writeAuditLog({
    user: req.authUser,
    action: "BULK_ATTENDANCE_DAILY",
    entityName: "attendance_daily",
    detail: { date: parsed.data.attendance_date, count: rows.length, alerts: alerts.length }
  });
  res.status(201).json({
    savedCount: rows.length,
    alerts,
    message: alerts.length > 0 ? `Absensi ${rows.length} siswa tersimpan. PERINGATAN: ${alerts.length} draft surat panggilan otomatis dibuat.` : `Absensi ${rows.length} siswa berhasil disimpan ke database.`
  });
});
app.get("/api/attendance/monthly-recap", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  if (!user.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Rekap kelas hanya untuk guru dan staf sekolah." });
    return;
  }
  const className = String(req.query.className || "").trim();
  const month = String(req.query.month || (/* @__PURE__ */ new Date()).toISOString().slice(0, 7)).trim();
  if (!/^\d{4}-\d{2}$/.test(month)) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Format bulan harus YYYY-MM." });
    return;
  }
  const [yStr, mStr] = month.split("-");
  const year = Number(yStr);
  const mon = Number(mStr);
  const lastDay = new Date(Date.UTC(year, mon, 0)).getUTCDate();
  const startDate = `${month}-01`;
  const endDate = `${month}-${String(lastDay).padStart(2, "0")}`;
  let studentsQuery = admin.from("students").select("id, full_name, nisn, class_name").is("deleted_at", null).eq("status", "Aktif").order("full_name", { ascending: true });
  if (className) studentsQuery = studentsQuery.eq("class_name", className);
  const { data: students, error: sErr } = await studentsQuery;
  if (sErr) {
    res.status(500).json({ error: "DB_ERROR", message: sErr.message });
    return;
  }
  const studentList = students || [];
  if (studentList.length === 0) {
    res.json({ data: [], month, className });
    return;
  }
  const ids = studentList.map((s) => s.id);
  const { data: logs, error: aErr } = await admin.from("attendance_daily").select("student_id, status").in("student_id", ids).gte("attendance_date", startDate).lte("attendance_date", endDate);
  if (aErr) {
    res.status(500).json({ error: "DB_ERROR", message: aErr.message });
    return;
  }
  const summary = /* @__PURE__ */ new Map();
  for (const s of studentList) {
    summary.set(s.id, { H: 0, S: 0, I: 0, A: 0, T: 0 });
  }
  for (const row of logs || []) {
    const entry = summary.get(row.student_id);
    if (!entry) continue;
    const key = row.status;
    if (key in entry) entry[key] += 1;
  }
  const data = studentList.map((s) => {
    const st = summary.get(s.id) || { H: 0, S: 0, I: 0, A: 0, T: 0 };
    const total = st.H + st.S + st.I + st.A + st.T;
    const pct = total > 0 ? Math.round((st.H + st.T) / total * 100) : 0;
    return {
      student_id: s.id,
      full_name: s.full_name,
      nisn: s.nisn,
      class_name: s.class_name,
      ...st,
      total_days: total,
      attendance_pct: pct
    };
  });
  res.json({ data, month, className });
});
app.get("/api/attendance/semester-recap", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const user = req.authUser;
  if (!user.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Daftar hadir kelas hanya untuk guru dan staf sekolah." });
    return;
  }
  const className = String(req.query.className || "").trim();
  const semesterRaw = String(req.query.semester || "").trim();
  const now = /* @__PURE__ */ new Date();
  const semester = semesterRaw === "Ganjil" || semesterRaw === "Genap" ? semesterRaw : now.getMonth() + 1 >= 7 ? "Ganjil" : "Genap";
  const yearParam = Number(req.query.year);
  const year = Number.isInteger(yearParam) && yearParam >= 2020 && yearParam <= 2035 ? yearParam : now.getFullYear();
  const startDate = semester === "Ganjil" ? `${year}-07-01` : `${year}-01-01`;
  const endDate = semester === "Ganjil" ? `${year}-12-31` : `${year}-06-30`;
  const monthKeys = semester === "Ganjil" ? ["07", "08", "09", "10", "11", "12"].map((m) => `${year}-${m}`) : ["01", "02", "03", "04", "05", "06"].map((m) => `${year}-${m}`);
  let studentsQuery = admin.from("students").select("id, full_name, nisn, class_name, guardian_name, guardian_phone").is("deleted_at", null).eq("status", "Aktif").order("full_name", { ascending: true });
  if (className) studentsQuery = studentsQuery.eq("class_name", className);
  const { data: students, error: sErr } = await studentsQuery;
  if (sErr) {
    res.status(500).json({ error: "DB_ERROR", message: sErr.message });
    return;
  }
  const studentList = students || [];
  if (studentList.length === 0) {
    res.json({
      data: [],
      dailyLogs: [],
      monthlyBreakdown: monthKeys.map((month) => ({ month, H: 0, S: 0, I: 0, A: 0, T: 0, latePiket: 0 })),
      recordedDates: [],
      totalClassDays: 0,
      semester,
      year,
      startDate,
      endDate,
      className
    });
    return;
  }
  const studentMap = /* @__PURE__ */ new Map();
  const ids = studentList.map((s) => {
    studentMap.set(s.id, { full_name: s.full_name, nisn: s.nisn ?? null, class_name: s.class_name });
    return s.id;
  });
  const [attResult, lateResult] = await Promise.all([
    admin.from("attendance_daily").select("id, student_id, attendance_date, status, notes, recorded_by").in("student_id", ids).gte("attendance_date", startDate).lte("attendance_date", endDate).order("attendance_date", { ascending: false }),
    admin.from("late_arrivals").select("id, student_id, arrival_date, arrival_time, reason, action_taken, duty_teacher_name").in("student_id", ids).gte("arrival_date", startDate).lte("arrival_date", endDate).order("arrival_date", { ascending: false })
  ]);
  if (attResult.error) {
    res.status(500).json({ error: "DB_ERROR", message: attResult.error.message });
    return;
  }
  const attLogs = attResult.data || [];
  const lateLogs = lateResult.error ? [] : lateResult.data || [];
  const summary = /* @__PURE__ */ new Map();
  for (const s of studentList) {
    summary.set(s.id, {
      H: 0,
      S: 0,
      I: 0,
      A: 0,
      T: 0,
      latePiket: 0,
      lateDates: /* @__PURE__ */ new Set(),
      tDates: /* @__PURE__ */ new Set()
    });
  }
  const monthAgg = /* @__PURE__ */ new Map();
  for (const mk of monthKeys) {
    monthAgg.set(mk, { H: 0, S: 0, I: 0, A: 0, T: 0, latePiket: 0 });
  }
  const classDates = /* @__PURE__ */ new Set();
  const dailyLogs = [];
  for (const row of attLogs) {
    const entry = summary.get(row.student_id);
    if (!entry) continue;
    const key = row.status;
    if (key in entry) entry[key] += 1;
    if (key === "T" && row.attendance_date) entry.tDates.add(row.attendance_date);
    if (row.attendance_date) classDates.add(row.attendance_date);
    const mk = String(row.attendance_date || "").slice(0, 7);
    const mEntry = monthAgg.get(mk);
    if (mEntry && key in mEntry) mEntry[key] += 1;
    const info = studentMap.get(row.student_id);
    dailyLogs.push({
      id: `att_${row.id}`,
      student_id: row.student_id,
      full_name: info?.full_name || "-",
      nisn: info?.nisn || null,
      class_name: info?.class_name || className,
      date: row.attendance_date,
      status: key,
      source: key === "S" || key === "I" || key === "A" ? "Guru Piket" : "Presensi Harian",
      notes: row.notes || null
    });
  }
  for (const row of lateLogs) {
    const entry = summary.get(row.student_id);
    if (!entry) continue;
    entry.latePiket += 1;
    if (row.arrival_date) {
      entry.lateDates.add(row.arrival_date);
      classDates.add(row.arrival_date);
    }
    const mk = String(row.arrival_date || "").slice(0, 7);
    const mEntry = monthAgg.get(mk);
    if (mEntry) mEntry.latePiket += 1;
    const info = studentMap.get(row.student_id);
    dailyLogs.push({
      id: `late_${row.id}`,
      student_id: row.student_id,
      full_name: info?.full_name || "-",
      nisn: info?.nisn || null,
      class_name: info?.class_name || className,
      date: row.arrival_date,
      status: "T",
      source: "Guru Piket",
      time: row.arrival_time || null,
      notes: [row.reason, row.action_taken].filter(Boolean).join(" \xB7 ") || null,
      teacher_name: row.duty_teacher_name || null
    });
  }
  dailyLogs.sort((a, b) => (b.date || "").localeCompare(a.date || "") || a.full_name.localeCompare(b.full_name));
  const data = studentList.map((s) => {
    const st = summary.get(s.id);
    const uniqueLateDays = (/* @__PURE__ */ new Set([...st.tDates, ...st.lateDates])).size;
    const effectiveLate = Math.max(st.T, st.latePiket, uniqueLateDays);
    const totalAbsence = st.S + st.I + st.A;
    const totalRecorded = st.H + st.S + st.I + st.A + st.T;
    const effectiveTotal = Math.max(totalRecorded, classDates.size > 0 && st.H === 0 ? st.S + st.I + st.A + uniqueLateDays : totalRecorded);
    const attendancePct = totalRecorded > 0 ? Math.round((st.H + st.T) / totalRecorded * 100) : classDates.size > 0 ? Math.max(0, Math.round((classDates.size - totalAbsence) / classDates.size * 100)) : 0;
    return {
      student_id: s.id,
      full_name: s.full_name,
      nisn: s.nisn,
      class_name: s.class_name,
      guardian_name: s.guardian_name || null,
      guardian_phone: s.guardian_phone || null,
      H: st.H,
      S: st.S,
      I: st.I,
      A: st.A,
      T: st.T,
      late_piket: st.latePiket,
      total_terlambat: effectiveLate,
      total_absen: totalAbsence,
      total_days: effectiveTotal,
      recorded_days: totalRecorded,
      attendance_pct: attendancePct
    };
  });
  res.json({
    data,
    dailyLogs: dailyLogs.slice(0, 400),
    monthlyBreakdown: monthKeys.map((month) => ({ month, ...monthAgg.get(month) || { H: 0, S: 0, I: 0, A: 0, T: 0, latePiket: 0 } })),
    recordedDates: Array.from(classDates).sort((a, b) => b.localeCompare(a)),
    totalClassDays: classDates.size,
    semester,
    year,
    startDate,
    endDate,
    className
  });
});
app.get("/api/teaching-journals", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  if (!req.authUser.roles.some((r) => r !== "murid")) {
    res.status(403).json({ error: "FORBIDDEN", message: "Jurnal mengajar hanya dapat diakses guru/staf." });
    return;
  }
  const className = String(req.query.className || "").trim();
  const subjectName = String(req.query.subject || "").trim();
  const month = String(req.query.month || "").trim();
  let query = admin.from("teaching_journals").select("*").order("journal_date", { ascending: false }).order("created_at", { ascending: false }).limit(250);
  if (className) query = query.eq("class_name", className);
  if (subjectName) query = query.eq("subject_name", subjectName);
  if (/^\d{4}-\d{2}$/.test(month)) {
    const [y, m] = month.split("-").map(Number);
    const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
    query = query.gte("journal_date", `${month}-01`).lte("journal_date", `${month}-${String(lastDay).padStart(2, "0")}`);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "teaching_journals")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel teaching_journals belum tersedia di Supabase. Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/teaching-journals", requireAuth, requireRoles(JOURNAL_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    journal_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    lesson_period: z.string().trim().min(1).max(30),
    class_name: z.string().trim().min(1).max(20),
    subject_name: z.string().trim().min(2).max(120),
    semester_name: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    topic: z.string().trim().min(2, "Materi/topik minimal 2 karakter.").max(180),
    learning_summary: z.string().trim().min(3, "Ringkasan kegiatan belajar wajib diisi.").max(1500),
    present_count: z.coerce.number().int().min(0).max(100).default(0),
    sick_count: z.coerce.number().int().min(0).max(100).default(0),
    permit_count: z.coerce.number().int().min(0).max(100).default(0),
    alpha_count: z.coerce.number().int().min(0).max(100).default(0),
    notes: z.string().trim().max(500).optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("teaching_journals").insert({
    ...parsed.data,
    notes: emptyToNull(parsed.data.notes),
    academic_year_label: SCHOOL_INFO.defaultAcademicYear,
    created_by: req.authUser.id,
    created_by_name: req.authUser.fullName
  }).select().single();
  if (error) {
    if (isMissingTableError(error, "teaching_journals")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database terlebih dahulu."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({
    user: req.authUser,
    action: "CREATE_TEACHING_JOURNAL",
    entityName: "teaching_journals",
    entityId: data.id,
    detail: { class_name: data.class_name, subject_name: data.subject_name, date: data.journal_date }
  });
  res.status(201).json({ data, message: "Jurnal mengajar harian berhasil disimpan." });
});
app.delete("/api/teaching-journals/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid("ID jurnal tidak valid.").safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: idParsed.error.issues[0]?.message });
    return;
  }
  const { data: existing } = await admin.from("teaching_journals").select("id, created_by, topic").eq("id", idParsed.data).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Jurnal mengajar tidak ditemukan." });
    return;
  }
  const user = req.authUser;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) => r === "admin_sekolah" || r === "waka_kurikulum");
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru pembuat jurnal (atau Admin/Waka Kurikulum) yang dapat menghapus." });
    return;
  }
  const { error } = await admin.from("teaching_journals").delete().eq("id", idParsed.data);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Jurnal mengajar berhasil dihapus." });
});
app.post("/api/grades/bulk", requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    class_name: z.string().trim().min(1).max(20),
    subject_name: z.string().trim().min(2).max(120),
    semester_name: z.enum(["Ganjil", "Genap"]),
    component_name: z.string().trim().min(1, "Nama komponen penilaian wajib diisi.").max(80),
    kktp: z.coerce.number().min(0).max(100).default(75),
    is_published: z.boolean().default(false),
    entries: z.array(
      z.object({
        student_id: z.string().uuid(),
        score: z.coerce.number().min(0).max(100),
        notes: z.string().max(300).optional().nullable()
      })
    ).min(1, "Masukkan minimal 1 nilai siswa.").max(100)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { class_name, subject_name, semester_name, component_name, kktp, is_published, entries } = parsed.data;
  const studentIds = entries.map((e) => e.student_id);
  const { data: existingRows, error: fetchErr } = await admin.from("grades").select("id, student_id").eq("class_name", class_name).eq("subject_name", subject_name).eq("semester_name", semester_name).eq("component_name", component_name).eq("academic_year_label", SCHOOL_INFO.defaultAcademicYear).in("student_id", studentIds);
  if (fetchErr) {
    res.status(500).json({ error: "DB_ERROR", message: fetchErr.message });
    return;
  }
  const existingByStudent = /* @__PURE__ */ new Map();
  for (const r of existingRows || []) {
    existingByStudent.set(r.student_id, r.id);
  }
  let savedCount = 0;
  for (const entry of entries) {
    const existingId = existingByStudent.get(entry.student_id);
    if (existingId) {
      const { error: upErr } = await admin.from("grades").update({
        score: entry.score,
        kktp,
        is_published,
        notes: emptyToNull(entry.notes),
        recorded_by: req.authUser.id,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("id", existingId);
      if (upErr) {
        res.status(500).json({ error: "DB_ERROR", message: upErr.message });
        return;
      }
      savedCount += 1;
    } else {
      const { error: inErr } = await admin.from("grades").insert({
        student_id: entry.student_id,
        class_name,
        subject_name,
        academic_year_label: SCHOOL_INFO.defaultAcademicYear,
        semester_name,
        component_name,
        score: entry.score,
        kktp,
        is_published,
        notes: emptyToNull(entry.notes),
        recorded_by: req.authUser.id
      });
      if (inErr) {
        res.status(500).json({ error: "DB_ERROR", message: inErr.message });
        return;
      }
      savedCount += 1;
    }
  }
  await writeAuditLog({
    user: req.authUser,
    action: "BULK_SAVE_GRADES",
    entityName: "grades",
    detail: { class_name, subject_name, component_name, savedCount, is_published }
  });
  res.status(201).json({
    savedCount,
    message: is_published ? `${savedCount} nilai berhasil disimpan dan DITERBITKAN ke Ruang Murid.` : `${savedCount} nilai berhasil disimpan sebagai draft guru.`
  });
});
app.patch("/api/grades/publish", requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    class_name: z.string().trim().min(1),
    subject_name: z.string().trim().min(2),
    semester_name: z.enum(["Ganjil", "Genap"]),
    component_name: z.string().trim().min(1),
    is_published: z.boolean()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { error } = await admin.from("grades").update({ is_published: parsed.data.is_published, updated_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("class_name", parsed.data.class_name).eq("subject_name", parsed.data.subject_name).eq("semester_name", parsed.data.semester_name).eq("component_name", parsed.data.component_name);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({
    message: parsed.data.is_published ? "Nilai berhasil diterbitkan sehingga murid dapat melihat nilainya sendiri." : "Publikasi nilai ditarik kembali ke mode draft."
  });
});
app.delete("/api/grades/:id", requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID nilai tidak valid." });
    return;
  }
  const { error } = await admin.from("grades").delete().eq("id", idParsed.data);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Nilai berhasil dihapus." });
});
app.get("/api/schedules", async (req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({ error: "SUPABASE_NOT_CONFIGURED", message: "Database Supabase belum dikonfigurasi." });
    return;
  }
  const className = String(req.query.className || "").trim();
  const semesterName = String(req.query.semester || "").trim();
  const teacherQuery = String(req.query.teacher || "").trim();
  let query = admin.from("class_schedules").select("*").order("start_time", { ascending: true }).limit(500);
  if (className) query = query.eq("class_name", className);
  if (semesterName) query = query.eq("semester_name", semesterName);
  if (teacherQuery) query = query.ilike("teacher_name", `%${teacherQuery}%`);
  const { data, error } = await query;
  if (error) {
    if (isMissingTableError(error, "class_schedules")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Tabel class_schedules belum tersedia. Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/schedules", requireAuth, requireRoles(SCHEDULE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    day_name: z.enum(["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"]),
    period_label: z.string().trim().min(1).max(30),
    start_time: z.string().regex(/^\d{2}:\d{2}$/, "Format jam mulai harus JJ:MM (mis. 07:15)."),
    end_time: z.string().regex(/^\d{2}:\d{2}$/, "Format jam selesai harus JJ:MM (mis. 08:45)."),
    class_name: z.string().trim().min(1).max(20),
    subject_name: z.string().trim().min(2).max(120),
    teacher_name: z.string().trim().min(2).max(120),
    room: z.string().trim().max(40).optional().nullable(),
    semester_name: z.enum(["Ganjil", "Genap"]).default("Ganjil")
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("class_schedules").insert({
    ...parsed.data,
    room: emptyToNull(parsed.data.room),
    academic_year_label: SCHOOL_INFO.defaultAcademicYear,
    created_by: req.authUser.id
  }).select().single();
  if (error) {
    if (isMissingTableError(error, "class_schedules")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database terlebih dahulu."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Jadwal pelajaran berhasil ditambahkan." });
});
app.delete("/api/schedules/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID jadwal tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("class_schedules").select("id, created_by").eq("id", idParsed.data).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Jadwal tidak ditemukan." });
    return;
  }
  const user = req.authUser;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) => r === "admin_sekolah" || r === "tata_usaha" || r === "waka_kurikulum");
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya pembuat jadwal atau Admin/TU/Waka Kurikulum yang dapat menghapus." });
    return;
  }
  const { error } = await admin.from("class_schedules").delete().eq("id", idParsed.data);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Jadwal pelajaran berhasil dihapus." });
});
app.post(
  "/api/curriculum/sync-to-tu",
  requireAuth,
  requireRoles(["waka_kurikulum", "tata_usaha", "admin_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      teachers: z.array(
        z.object({
          name: z.string().trim().min(2),
          nip: z.string().trim().optional().nullable(),
          employmentStatus: z.enum(["PNS", "PPPK", "GTT", "Honorer", "Lainnya"]).optional(),
          subjectNames: z.array(z.string().trim()).default([]),
          classNames: z.array(z.string().trim()).default([]),
          homeroomClass: z.string().trim().optional().nullable(),
          wakaRoles: z.array(z.string().trim()).default([]),
          piketDays: z.array(z.string().trim()).default([]),
          extraPositions: z.array(z.string().trim()).optional()
        })
      ).min(1).max(200)
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data: existingRows, error: fetchErr } = await admin.from("teachers").select("*").is("deleted_at", null);
    if (fetchErr) {
      res.status(500).json({ error: "DB_ERROR", message: fetchErr.message });
      return;
    }
    const normalizeSyncName = (raw) => raw.toLowerCase().replace(/,/g, " ").replace(/\b(s\s*\.?\s*pd\s*\.?\s*si|s\s*\.?\s*pd\s*\.?\s*i|s\s*\.?\s*pd|s\s*\.?\s*e|s\s*\.?\s*t|s\s*\.?\s*sos|s\s*\.?\s*si|s\s*\.?\s*kom|s\s*\.?\s*i\s*\.?\s*pust|m\s*\.?\s*pd\s*\.?\s*i|m\s*\.?\s*m\s*\.?\s*pd|m\s*\.?\s*pd|m\s*\.?\s*m)\b\.?/gi, " ").replace(/[^a-z0-9]/g, "").replace(/fery/g, "ferry");
    const rows = existingRows || [];
    const byNip = /* @__PURE__ */ new Map();
    const byName = /* @__PURE__ */ new Map();
    const byCoreName = /* @__PURE__ */ new Map();
    for (const r of rows) {
      const nipKey = String(r.nip || "").replace(/\D/g, "");
      const fullName = String(r.full_name || "");
      const nameKey = fullName.toLowerCase().replace(/[^a-z0-9]/g, "");
      const coreKey = normalizeSyncName(fullName);
      if (nipKey.length >= 8) byNip.set(nipKey, r);
      if (nameKey) byName.set(nameKey, r);
      if (coreKey.length >= 4 && !byCoreName.has(coreKey)) byCoreName.set(coreKey, r);
    }
    let updatedCount = 0;
    let insertedCount = 0;
    const errors = [];
    for (const item of parsed.data.teachers) {
      const nipKey = (item.nip || "").replace(/\D/g, "");
      const nameKey = item.name.toLowerCase().replace(/[^a-z0-9]/g, "");
      const coreKey = normalizeSyncName(item.name);
      const match = nipKey.length >= 8 && byNip.get(nipKey) || byName.get(nameKey) || (coreKey.length >= 4 ? byCoreName.get(coreKey) : void 0);
      const extraPositions = item.extraPositions && item.extraPositions.length > 0 ? Array.from(new Set(item.extraPositions.filter(Boolean))) : [
        ...item.wakaRoles,
        ...item.piketDays.length > 0 ? [`Guru Piket (${item.piketDays.join(", ")})`] : []
      ];
      const inferredStatus = item.employmentStatus || (nipKey.length >= 18 ? nipKey.slice(12, 14) === "21" ? "PPPK" : "PNS" : "GTT");
      const fullPayload = {
        full_name: item.name,
        nip: item.nip?.trim() || null,
        employment_status: inferredStatus,
        subject_names: item.subjectNames,
        assigned_classes: item.classNames,
        homeroom_class: item.homeroomClass?.trim() || null,
        extra_positions: extraPositions,
        is_active: true
      };
      if (match && match.id) {
        let { error: updErr } = await admin.from("teachers").update(fullPayload).eq("id", match.id);
        if (isMissingTeacherExtraColumnError(updErr)) {
          const retry = await admin.from("teachers").update({
            full_name: item.name,
            nip: item.nip?.trim() || null,
            employment_status: inferredStatus,
            assigned_classes: item.classNames,
            extra_positions: buildFallbackExtraPositions(
              extraPositions,
              item.homeroomClass || null,
              item.subjectNames
            ),
            is_active: true
          }).eq("id", match.id);
          updErr = retry.error;
        }
        if (updErr) errors.push(`${item.name}: ${updErr.message}`);
        else updatedCount++;
      } else {
        let { error: insErr } = await admin.from("teachers").insert(fullPayload);
        if (isMissingTeacherExtraColumnError(insErr)) {
          const retry = await admin.from("teachers").insert({
            full_name: item.name,
            nip: item.nip?.trim() || null,
            employment_status: inferredStatus,
            assigned_classes: item.classNames,
            extra_positions: buildFallbackExtraPositions(
              extraPositions,
              item.homeroomClass || null,
              item.subjectNames
            ),
            is_active: true
          });
          insErr = retry.error;
        }
        if (insErr) errors.push(`${item.name}: ${insErr.message}`);
        else insertedCount++;
      }
    }
    await writeAuditLog({
      user: req.authUser,
      action: "SYNC_CURRICULUM_TO_TU",
      entityName: "teachers",
      detail: { updatedCount, insertedCount, errorsCount: errors.length }
    });
    res.json({
      updatedCount,
      insertedCount,
      errors: errors.slice(0, 5),
      message: `Sinkronisasi ke Database TU selesai: ${insertedCount} guru baru ditambahkan, ${updatedCount} data guru diperbarui.`
    });
  }
);
app.get("/api/curriculum/state", requireAuth, async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from("curriculum_workspace_state").select("workspace_key, revision_code, state_json, updated_by_email, updated_at").eq("workspace_key", "main").maybeSingle();
  if (error) {
    if (isMissingRelationError(error)) {
      res.json({
        found: false,
        migrationMissing: true,
        message: "Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di Supabase untuk mengaktifkan penyimpanan cloud penuh."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  if (!data || !data.state_json) {
    res.json({ found: false, migrationMissing: false, state: null });
    return;
  }
  res.json({
    found: true,
    migrationMissing: false,
    revisionCode: data.revision_code,
    updatedByEmail: data.updated_by_email,
    updatedAt: data.updated_at,
    state: data.state_json
  });
});
app.put("/api/curriculum/state", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => ["admin_sekolah", "waka_kurikulum", "tata_usaha"].includes(r));
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Waka Kurikulum, TU, Admin, atau akun Dedi Sutanto, S.E. yang dapat menyimpan data pembagian tugas ke Supabase."
    });
    return;
  }
  const schema = z.object({
    state: z.record(z.string(), z.unknown())
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Format data pembagian tugas tidak valid." });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const revCode = String(parsed.data.state.revisionCode || "1B");
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert({
    workspace_key: "main",
    owner_group: getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP,
    owner_email: user.email,
    revision_code: revCode,
    state_json: parsed.data.state,
    updated_by: user.id,
    updated_by_email: user.email,
    updated_at: nowIso
  });
  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: "MIGRATION_MISSING",
        message: "Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di Supabase SQL Editor."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({
    saved: true,
    updatedAt: nowIso,
    updatedByEmail: user.email,
    message: `Seluruh data pembagian tugas & jadwal berhasil disimpan ke Supabase (${user.email}).`
  });
});
app.get("/api/app-documents", requireAuth, async (req, res) => {
  const user = req.authUser;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docType = typeof req.query.docType === "string" ? req.query.docType.trim() : "";
  let query = admin.from("app_user_documents").select("id, owner_email, owner_group, doc_type, title, class_name, academic_year, content_json, content_text, created_at, updated_at").order("updated_at", { ascending: false }).limit(50);
  if (docType) query = query.eq("doc_type", docType);
  if (isPrimaryOwnerEmail(user.email)) {
    query = query.or(
      `owner_group.eq.${PRIMARY_OWNER_GROUP},owner_email.ilike.${PRIMARY_OWNER_EMAILS[0]},owner_email.ilike.${PRIMARY_OWNER_EMAILS[1]}`
    );
  } else if (!user.roles.includes("admin_sekolah")) {
    query = query.eq("owner_user_id", user.id);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingRelationError(error)) {
      res.json({ data: [], migrationMissing: true });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [], migrationMissing: false });
});
app.post("/api/app-documents", requireAuth, async (req, res) => {
  const user = req.authUser;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    id: z.string().uuid().optional(),
    docType: z.string().min(2).max(60),
    title: z.string().min(2).max(200),
    className: z.string().max(40).optional().nullable(),
    academicYear: z.string().max(40).optional().nullable(),
    contentJson: z.record(z.string(), z.unknown()).optional(),
    contentText: z.string().optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Data dokumen tidak lengkap." });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const payload = {
    owner_user_id: user.id,
    owner_email: user.email,
    owner_group: getOwnerGroup(user.email),
    doc_type: parsed.data.docType,
    title: parsed.data.title,
    class_name: parsed.data.className || null,
    academic_year: parsed.data.academicYear || null,
    content_json: parsed.data.contentJson || {},
    content_text: parsed.data.contentText || null,
    updated_at: nowIso
  };
  if (parsed.data.id) {
    payload.id = parsed.data.id;
  }
  const { data, error } = await admin.from("app_user_documents").upsert(payload).select("id, owner_email, owner_group, doc_type, title, class_name, academic_year, updated_at").single();
  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: "MIGRATION_MISSING",
        message: "Tabel dokumen Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql) di Supabase SQL Editor."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({
    document: data,
    message: `"${parsed.data.title}" berhasil disimpan di aplikasi (Supabase) atas nama ${user.fullName}.`
  });
});
app.delete("/api/app-documents/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docId = String(req.params.id || "");
  if (!docId) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID dokumen tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("app_user_documents").select("id, owner_user_id, owner_email, owner_group").eq("id", docId).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Dokumen tidak ditemukan." });
    return;
  }
  const canDelete = existing.owner_user_id === user.id || String(existing.owner_email || "").toLowerCase() === user.email.toLowerCase() || isPrimaryOwnerEmail(user.email) && existing.owner_group === PRIMARY_OWNER_GROUP || user.roles.includes("admin_sekolah");
  if (!canDelete) {
    res.status(403).json({ error: "FORBIDDEN", message: "Anda tidak memiliki izin menghapus dokumen ini." });
    return;
  }
  const { error } = await admin.from("app_user_documents").delete().eq("id", docId);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ deleted: true, message: "Dokumen berhasil dihapus dari Supabase." });
});
app.get("/api/exam-committee/state", async (_req, res) => {
  const cached = getCachedResponse("exam_committee_state");
  if (cached) {
    res.json(cached);
    return;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.json({ found: false, migrationMissing: false, state: null });
    return;
  }
  const { data, error } = await admin.from("curriculum_workspace_state").select("state_json, updated_at, updated_by_email").eq("workspace_key", "exam_committee").maybeSingle();
  if (error) {
    res.json({
      found: false,
      migrationMissing: isMissingRelationError(error),
      state: null
    });
    return;
  }
  if (!data || !data.state_json) {
    const emptyPayload = { found: false, migrationMissing: false, state: null };
    setCachedResponse("exam_committee_state", emptyPayload, 1e4);
    res.json(emptyPayload);
    return;
  }
  const payload = {
    found: true,
    migrationMissing: false,
    updatedAt: data.updated_at,
    updatedByEmail: data.updated_by_email,
    state: data.state_json
  };
  setCachedResponse("exam_committee_state", payload, 1e4);
  res.json(payload);
});
app.put("/api/exam-committee/state", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some(
    (r) => ["admin_sekolah", "waka_kurikulum", "pengawas_ujian", "tata_usaha", "kepala_sekolah", "guru_mapel"].includes(r)
  );
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Anda tidak memiliki akses mengubah data kepanitiaan ujian."
    });
    return;
  }
  const schema = z.object({
    state: z.record(z.string(), z.unknown())
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Format data kepanitiaan tidak valid." });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const incomingState = parsed.data.state;
  const existingOfficers = incomingState.officers && typeof incomingState.officers === "object" ? incomingState.officers : {};
  const ownerGroup = getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP;
  const enrichedState = {
    ...incomingState,
    savedAsKetuaAt: nowIso,
    officers: {
      ...existingOfficers,
      ketuaUserId: user.id,
      ketuaEmail: user.email,
      ketuaName: String(existingOfficers.ketuaName || user.fullName),
      ketuaNip: String(existingOfficers.ketuaNip || user.nip || "-")
    }
  };
  const { error } = await admin.from("curriculum_workspace_state").upsert({
    workspace_key: "exam_committee",
    owner_group: ownerGroup,
    owner_email: user.email,
    revision_code: String(incomingState.semester || "Ganjil"),
    state_json: enrichedState,
    updated_by: user.id,
    updated_by_email: user.email,
    updated_at: nowIso
  });
  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: "MIGRATION_MISSING",
        message: "Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql)."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  invalidateCachedResponse("exam_committee_state");
  res.json({
    saved: true,
    updatedAt: nowIso,
    ketuaEmail: user.email,
    ketuaName: String(existingOfficers.ketuaName || user.fullName),
    message: `Data kepanitiaan ujian tersimpan di Supabase atas nama Ketua: ${String(existingOfficers.ketuaName || user.fullName)} (${user.email}).`
  });
});
app.post("/api/exam-committee/save-as-ketua", requireAuth, async (req, res) => {
  const user = req.authUser;
  const schema = z.object({
    state: z.record(z.string(), z.unknown()),
    beritaAcaraCount: z.number().int().min(0).optional(),
    resultCount: z.number().int().min(0).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Format data kepanitiaan tidak valid." });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const ownerGroup = getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP;
  const rawState = parsed.data.state;
  const existingOfficers = rawState.officers && typeof rawState.officers === "object" ? rawState.officers : {};
  const ketuaName = String(user.fullName || existingOfficers.ketuaName || user.email);
  const ketuaNip = String(user.nip || existingOfficers.ketuaNip || "-");
  const examTitle = String(rawState.examTitle || "Asesmen Sumatif Akhir Semester");
  const semester = String(rawState.semester || "Ganjil");
  const academicYear = String(rawState.academicYear || "2026/2027");
  const finalState = {
    ...rawState,
    savedAsKetuaAt: nowIso,
    officers: {
      ...existingOfficers,
      ketuaUserId: user.id,
      ketuaEmail: user.email,
      ketuaName,
      ketuaNip
    }
  };
  const { error: wsErr } = await admin.from("curriculum_workspace_state").upsert({
    workspace_key: "exam_committee",
    owner_group: ownerGroup,
    owner_email: user.email,
    revision_code: semester,
    state_json: finalState,
    updated_by: user.id,
    updated_by_email: user.email,
    updated_at: nowIso
  });
  if (wsErr) {
    if (isMissingRelationError(wsErr)) {
      res.status(409).json({
        error: "MIGRATION_MISSING",
        message: "Tabel penyimpanan Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql)."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: wsErr.message });
    return;
  }
  invalidateCachedResponse("exam_committee_state");
  const archiveTitle = `Arsip Kepanitiaan Ujian (Ketua: ${ketuaName}) \u2014 ${semester} ${academicYear}`;
  const { data: existingArchive } = await admin.from("app_user_documents").select("id").eq("doc_type", "exam_ketua_archive").eq("owner_email", user.email).eq("academic_year", academicYear).maybeSingle();
  const archivePayload = {
    owner_user_id: user.id,
    owner_email: user.email,
    owner_group: ownerGroup,
    doc_type: "exam_ketua_archive",
    title: archiveTitle,
    class_name: "SEMUA",
    academic_year: academicYear,
    content_json: {
      role: "Ketua Panitia Ujian",
      ketuaUserId: user.id,
      ketuaEmail: user.email,
      ketuaName,
      ketuaNip,
      examTitle,
      semester,
      academicYear,
      beritaAcaraCount: parsed.data.beritaAcaraCount ?? 0,
      resultCount: parsed.data.resultCount ?? 0,
      state: finalState,
      savedAt: nowIso
    },
    updated_at: nowIso
  };
  if (existingArchive?.id) {
    await admin.from("app_user_documents").update(archivePayload).eq("id", existingArchive.id);
  } else {
    await admin.from("app_user_documents").insert(archivePayload);
  }
  res.json({
    saved: true,
    savedAt: nowIso,
    ketuaName,
    ketuaNip,
    ketuaEmail: user.email,
    state: finalState,
    message: `Seluruh data Ruang Kepanitiaan Ujian berhasil disimpan pada akun ${ketuaName} (${user.email}) sebagai Ketua.`
  });
});
app.get("/api/exam-committee/students-roster", requireAuth, async (req, res) => {
  const user = req.authUser;
  const isStaff = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!isStaff) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya guru, panitia ujian, dan staf sekolah yang dapat menarik daftar seluruh siswa."
    });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const classFilter = typeof req.query.className === "string" ? req.query.className.trim() : "";
  const allRows = [];
  const pageSize = 1e3;
  let from = 0;
  while (from < 1e4) {
    const { data, error } = await admin.from("students").select("id, full_name, class_name, nisn").is("deleted_at", null).order("class_name", { ascending: true }).order("full_name", { ascending: true }).range(from, from + pageSize - 1);
    if (error) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    const batch = data || [];
    allRows.push(...batch);
    if (batch.length < pageSize) break;
    from += pageSize;
  }
  const sortedAll = [...allRows].sort((a, b) => {
    const cDiff = compareClassNames(String(a.class_name || ""), String(b.class_name || ""));
    if (cDiff !== 0) return cDiff;
    return String(a.full_name || "").localeCompare(String(b.full_name || ""), "id");
  });
  const classCountMap = /* @__PURE__ */ new Map();
  for (const row of sortedAll) {
    const rawName = String(row.class_name || "").trim();
    if (!rawName) continue;
    const key = canonicalClassKey(rawName);
    const existing = classCountMap.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      classCountMap.set(key, { name: key, count: 1 });
    }
  }
  const availableClasses = Array.from(classCountMap.values()).sort(
    (a, b) => compareClassNames(a.name, b.name)
  );
  const filtered = classFilter ? sortedAll.filter(
    (r) => canonicalClassKey(String(r.class_name || "")) === canonicalClassKey(classFilter)
  ) : sortedAll;
  res.json({
    data: filtered,
    availableClasses,
    totalActive: sortedAll.length
  });
});
app.get("/api/exam-committee/submissions", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docType = typeof req.query.docType === "string" ? req.query.docType.trim() : "";
  let query = admin.from("app_user_documents").select("id, owner_email, doc_type, title, class_name, academic_year, content_json, updated_at").order("updated_at", { ascending: false }).limit(300);
  if (docType) {
    query = query.eq("doc_type", docType);
  } else {
    query = query.in("doc_type", ["exam_berita_acara", "exam_student_checkin", "exam_result_record"]);
  }
  const { data, error } = await query;
  if (error) {
    if (isMissingRelationError(error)) {
      res.json({ beritaAcara: [], checkins: [], results: [], migrationMissing: true });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  const rows = data || [];
  const beritaAcara = rows.filter((r) => r.doc_type === "exam_berita_acara").map((r) => ({ id: r.id, ...r.content_json || {}, updatedAt: r.updated_at }));
  const checkins = rows.filter((r) => r.doc_type === "exam_student_checkin").map((r) => ({ id: r.id, ...r.content_json || {}, updatedAt: r.updated_at }));
  const results = rows.filter((r) => r.doc_type === "exam_result_record").map((r) => ({ id: r.id, ...r.content_json || {}, updatedAt: r.updated_at }));
  res.json({ beritaAcara, checkins, results, migrationMissing: false });
});
app.post("/api/exam-committee/berita-acara", requireAuth, async (req, res) => {
  const user = req.authUser;
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    record: z.record(z.string(), z.unknown())
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Data Berita Acara tidak valid." });
    return;
  }
  const rec = parsed.data.record;
  const className = String(rec.className || "");
  const subjectName = String(rec.subjectName || "");
  const academicYear = String(rec.academicYear || "");
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { data, error } = await admin.from("app_user_documents").insert({
    owner_user_id: user.id,
    owner_email: user.email,
    owner_group: getOwnerGroup(user.email) || PRIMARY_OWNER_GROUP,
    doc_type: "exam_berita_acara",
    title: `Berita Acara & Absensi \u2014 ${className} \xB7 ${subjectName}`,
    class_name: className || null,
    academic_year: academicYear || null,
    content_json: rec,
    updated_at: nowIso
  }).select("id, title, updated_at").single();
  if (error) {
    if (isMissingRelationError(error)) {
      res.status(409).json({
        error: "MIGRATION_MISSING",
        message: "Tabel dokumen Supabase belum dibuat. Jalankan Migrasi SQL 010 (010_supabase_app_data_storage.sql)."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({
    id: data.id,
    updatedAt: data.updated_at,
    message: "Berita Acara dan Absensi ujian berhasil dikirim ke Kepanitiaan Ujian & tersimpan di Supabase."
  });
});
app.post("/api/exam-committee/student-checkin", async (req, res) => {
  const schema = z.object({
    className: z.string().min(1).max(30),
    subjectName: z.string().min(1).max(120),
    subjectCode: z.string().max(10).optional(),
    semester: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    examNumber: z.string().min(1).max(50),
    studentName: z.string().min(2).max(120),
    tokenUsed: z.string().max(20).optional(),
    roomCode: z.string().max(30).optional(),
    scheduleId: z.string().max(120).optional(),
    signatureDataUrl: z.string().max(8e5).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Lengkapi data peserta dan tanda tangan terlebih dahulu." });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const payload = {
    ...parsed.data,
    status: "Hadir",
    checkedInAt: nowIso
  };
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(201).json({
      id: `local-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: "Kehadiran dan tanda tangan siswa tercatat untuk Absensi Pengawas."
    });
    return;
  }
  const { data: activeCommittee } = await admin.from("curriculum_workspace_state").select("owner_email, owner_group").eq("workspace_key", "exam_committee").maybeSingle();
  const targetOwnerEmail = String(activeCommittee?.owner_email || PRIMARY_OWNER_EMAILS[0]);
  const targetOwnerGroup = String(activeCommittee?.owner_group || PRIMARY_OWNER_GROUP);
  const { data, error } = await admin.from("app_user_documents").insert({
    owner_user_id: null,
    owner_email: targetOwnerEmail,
    owner_group: targetOwnerGroup,
    doc_type: "exam_student_checkin",
    title: `Absensi ${parsed.data.className} \u2014 ${parsed.data.studentName} (${parsed.data.subjectName})`,
    class_name: parsed.data.className,
    academic_year: "2026/2027",
    content_json: payload,
    updated_at: nowIso
  }).select("id").single();
  if (error) {
    res.status(201).json({
      id: `local-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: "Kehadiran dan tanda tangan siswa tercatat di perangkat (jalankan Migrasi 010 untuk sinkron Supabase)."
    });
    return;
  }
  res.status(201).json({
    id: data.id,
    record: { id: data.id, ...payload },
    persistedRemote: true,
    message: `Kehadiran & foto tanda tangan ${parsed.data.studentName} otomatis dikirim ke Pengawas dan Ketua Panitia Ujian.`
  });
});
app.post("/api/exam-committee/result", async (req, res) => {
  const schema = z.object({
    examNumber: z.string().min(1).max(50),
    studentName: z.string().min(2).max(120),
    className: z.string().min(1).max(30),
    subjectCode: z.string().max(10).optional(),
    subjectName: z.string().min(1).max(120),
    teacherCode: z.number().int().optional(),
    teacherName: z.string().max(120).optional(),
    semester: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    academicYear: z.string().max(30).default("2026/2027"),
    score: z.number().min(0).max(100),
    correctCount: z.number().int().min(0).optional(),
    totalQuestions: z.number().int().min(1).optional(),
    scheduleId: z.string().max(120).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Data hasil ujian tidak valid." });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const payload = {
    ...parsed.data,
    teacherName: parsed.data.teacherName || "Guru Mata Pelajaran",
    submittedAt: nowIso
  };
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(201).json({
      id: `res-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: "Hasil ujian tersimpan lokal untuk Guru Mapel & Ketua Panitia."
    });
    return;
  }
  const { data: activeCommitteeRes } = await admin.from("curriculum_workspace_state").select("owner_email, owner_group").eq("workspace_key", "exam_committee").maybeSingle();
  const targetResOwnerEmail = String(activeCommitteeRes?.owner_email || PRIMARY_OWNER_EMAILS[0]);
  const targetResOwnerGroup = String(activeCommitteeRes?.owner_group || PRIMARY_OWNER_GROUP);
  const { data, error } = await admin.from("app_user_documents").insert({
    owner_user_id: null,
    owner_email: targetResOwnerEmail,
    owner_group: targetResOwnerGroup,
    doc_type: "exam_result_record",
    title: `Nilai ${parsed.data.subjectName} \u2014 ${parsed.data.studentName} (${parsed.data.className})`,
    class_name: parsed.data.className,
    academic_year: parsed.data.academicYear,
    content_json: payload,
    updated_at: nowIso
  }).select("id").single();
  if (error) {
    res.status(201).json({
      id: `res-${Date.now()}`,
      record: payload,
      persistedRemote: false,
      message: "Hasil ujian tersimpan lokal (jalankan Migrasi 010 untuk sinkron Supabase)."
    });
    return;
  }
  res.status(201).json({
    id: data.id,
    record: { id: data.id, ...payload },
    persistedRemote: true,
    message: `Nilai ujian otomatis terkirim ke arsip Guru Mapel (${payload.teacherName}) dan Ketua Panitia Ujian.`
  });
});
var memoryBankSoalFallback = {
  packets: [],
  submissions: []
};
async function readPublishedBankSoalPackets() {
  const cached = getCachedResponse("bank_soal_published_internal");
  if (cached) return cached;
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryBankSoalFallback.packets;
  const { data, error } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "bank_soal_published").maybeSingle();
  if (error || !data?.state_json) {
    return memoryBankSoalFallback.packets;
  }
  const stateJson = data.state_json;
  const packets = Array.isArray(stateJson.packets) ? stateJson.packets : [];
  setCachedResponse("bank_soal_published_internal", packets, 1e4);
  return packets;
}
async function writePublishedBankSoalPackets(packets, actor) {
  memoryBankSoalFallback.packets = packets;
  invalidateCachedResponse("bank_soal_published_internal");
  const admin = createSupabaseAdminClient();
  if (!admin) return { persistedRemote: false, errorMessage: "Supabase belum dikonfigurasi." };
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert(
    {
      workspace_key: "bank_soal_published",
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `BS-${Date.now()}`,
      state_json: { packets, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso
    },
    { onConflict: "workspace_key" }
  );
  if (error) {
    return { persistedRemote: false, errorMessage: error.message };
  }
  return { persistedRemote: true };
}
function stripBankSoalKeys(packet, options) {
  const pgCount = packet.questions.filter((q) => q.type === "PG").length;
  const uraianCount = packet.questions.filter((q) => q.type === "Uraian").length;
  const requiresToken = isSemesterExamPreset(packet.presetId);
  const omitQuestions = Boolean(options?.hideQuestions && requiresToken);
  return {
    id: packet.id,
    title: packet.title,
    subjectName: packet.subjectName,
    presetId: packet.presetId,
    presetLabel: packet.presetLabel,
    gradeLevel: packet.gradeLevel,
    targetClass: packet.targetClass,
    targetClasses: packet.targetClasses,
    semester: packet.semester,
    academicYear: packet.academicYear,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    showExplanationAfterSubmit: packet.showExplanationAfterSubmit,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    questionCount: packet.questions.length,
    pgCount,
    uraianCount,
    requiresToken,
    questions: omitQuestions ? [] : packet.questions.map((q) => ({
      id: q.id,
      subjectName: q.subjectName,
      type: q.type,
      difficulty: q.difficulty,
      topic: q.topic,
      tpCode: q.tpCode,
      questionText: q.questionText,
      options: q.options
    }))
  };
}
async function hasCompletedSemesterExam(params) {
  const targetKeys = buildExamLockKeys(params);
  if (targetKeys.some((k) => memoryCompletedExamLocks.has(k))) {
    return true;
  }
  const normNo = String(params.examNumber || "").trim().toLowerCase().replace(/\s+/g, "");
  const normCls = params.className.trim().toLowerCase();
  const normName = params.studentName.trim().toLowerCase().replace(/\s+/g, " ");
  const matchesRecord = (rec) => {
    if (String(rec.packetId || "") !== params.packetId) return false;
    const recNo = String(rec.nisn || rec.examNumber || "").trim().toLowerCase().replace(/\s+/g, "");
    const recCls = String(rec.className || "").trim().toLowerCase();
    const recName = String(rec.studentName || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (normNo && recNo && normNo === recNo) return true;
    if (normCls && normName && recCls === normCls && recName === normName) return true;
    return false;
  };
  if (memoryBankSoalFallback.submissions.some(matchesRecord)) {
    targetKeys.forEach((k) => memoryCompletedExamLocks.add(k));
    return true;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  try {
    const { data, error } = await admin.from("app_user_documents").select("content_json").eq("doc_type", "bank_soal_submission").order("updated_at", { ascending: false }).limit(500);
    if (error || !Array.isArray(data)) return false;
    const found = data.some(
      (row) => row.content_json && typeof row.content_json === "object" ? matchesRecord(row.content_json) : false
    );
    if (found) {
      targetKeys.forEach((k) => memoryCompletedExamLocks.add(k));
    }
    return found;
  } catch {
    return false;
  }
}
app.get("/api/bank-soal/published", async (req, res) => {
  const subject = String(req.query.subject || "").trim();
  const className = String(req.query.className || "").trim();
  const presetId = String(req.query.presetId || "").trim();
  let list = await readPublishedBankSoalPackets();
  if (subject) list = list.filter((p) => p.subjectName === subject);
  if (className && className !== "Semua Kelas") {
    list = list.filter((p) => packetTargetsClass(p, className));
  }
  if (presetId) list = list.filter((p) => p.presetId === presetId);
  res.json({ data: list.map((p) => stripBankSoalKeys(p, { hideQuestions: true })) });
});
app.get("/api/ujian-semester/packets", async (req, res) => {
  const className = String(req.query.className || "").trim();
  const semester = String(req.query.semester || "").trim();
  let list = (await readPublishedBankSoalPackets()).filter((p) => isSemesterExamPreset(p.presetId));
  if (semester === "Ganjil" || semester === "Genap") {
    list = list.filter((p) => p.semester === semester);
  }
  if (className && className !== "Semua Kelas") {
    list = list.filter((p) => packetTargetsClass(p, className));
  }
  res.json({ data: list.map((p) => stripBankSoalKeys(p, { hideQuestions: true })) });
});
app.post("/api/ujian-semester/verify-entry", async (req, res) => {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
  const nowMs = Date.now();
  const tracker = examVerifyAttemptTracker.get(ip);
  if (tracker && tracker.resetAt > nowMs && tracker.count >= 20) {
    res.status(429).json({
      error: "TOO_MANY_ATTEMPTS",
      message: "Terlalu banyak percobaan token yang salah. Tunggu beberapa menit lalu minta token terbaru dari Pengawas Ujian."
    });
    return;
  }
  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2, "Nama lengkap siswa wajib diisi.").max(120),
    examNumber: z.string().trim().min(1, "Nomor Peserta Ujian / NISN wajib diisi.").max(50),
    className: z.string().trim().min(1, "Kelas wajib dipilih.").max(30),
    semester: z.enum(["Ganjil", "Genap"]).optional(),
    token: z.string().trim().min(4, "Masukkan token ujian dari Pengawas Ujian.").max(24),
    signatureDataUrl: z.string().max(8e5).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Lengkapi data peserta dan token ujian terlebih dahulu."
    });
    return;
  }
  const packets = await readPublishedBankSoalPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet || !isSemesterExamPreset(packet.presetId)) {
    res.status(404).json({
      error: "PACKET_NOT_FOUND",
      message: "Paket Ujian Semester tidak ditemukan atau belum dipublikasikan oleh guru."
    });
    return;
  }
  if (!packetTargetsClass(packet, parsed.data.className)) {
    res.status(403).json({
      error: "CLASS_MISMATCH",
      message: `Paket ujian ini tidak ditujukan untuk kelas ${parsed.data.className}. Periksa kembali pilihan kelas Anda.`
    });
    return;
  }
  const alreadyDone = await hasCompletedSemesterExam({
    packetId: packet.id,
    className: parsed.data.className,
    examNumber: parsed.data.examNumber,
    studentName: parsed.data.studentName
  });
  if (alreadyDone) {
    res.status(409).json({
      error: "ALREADY_COMPLETED",
      message: "Anda sudah menyelesaikan ujian semester ini dan tidak dapat masuk kembali."
    });
    return;
  }
  const activeTokens = await readActiveExamTokens();
  const inputToken = normalizeExamToken(parsed.data.token);
  const rawMatch = activeTokens.find((t) => safeTokenEquals(t.token, inputToken));
  const isClassAllowed = (t) => {
    if (!t.className) return false;
    const norm = t.className.trim().toLowerCase();
    if (norm === "semua kelas" || norm === "semua") return false;
    return norm === parsed.data.className.trim().toLowerCase();
  };
  const isSemesterAllowed = (t) => {
    if (!t.semester) return true;
    return t.semester === packet.semester;
  };
  const matchedToken = rawMatch && isClassAllowed(rawMatch) && isSemesterAllowed(rawMatch) ? rawMatch : activeTokens.find(
    (t) => safeTokenEquals(t.token, inputToken) && isClassAllowed(t) && isSemesterAllowed(t)
  );
  if (!matchedToken) {
    const prev = tracker && tracker.resetAt > nowMs ? tracker : { count: 0, resetAt: nowMs + 5 * 6e4 };
    examVerifyAttemptTracker.set(ip, { count: prev.count + 1, resetAt: prev.resetAt });
    let errorMessage = "Token ujian tidak valid atau sudah kedaluwarsa. Pastikan kode token benar atau minta token aktif khusus kelas Anda kepada Pengawas Ujian.";
    if (rawMatch && !isSemesterAllowed(rawMatch)) {
      errorMessage = `Token ${rawMatch.token} hanya berlaku untuk Semester ${rawMatch.semester}. Paket ini adalah Semester ${packet.semester}.`;
    } else if (rawMatch && !isClassAllowed(rawMatch)) {
      errorMessage = rawMatch.className && rawMatch.className.toLowerCase() !== "semua kelas" ? `Token ${rawMatch.token} khusus untuk Kelas ${rawMatch.className} dan tidak dapat digunakan di Kelas ${parsed.data.className}. Minta token khusus Kelas ${parsed.data.className} kepada Pengawas Ujian di ruang Anda.` : `Token ${rawMatch.token} tidak memiliki cakupan kelas spesifik. Minta Pengawas Ujian menerbitkan token baru khusus Kelas ${parsed.data.className}.`;
    }
    res.status(403).json({
      error: "INVALID_TOKEN",
      message: errorMessage
    });
    return;
  }
  examVerifyAttemptTracker.delete(ip);
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const roomCode = matchedToken.roomCode || "R01";
  const proctorName = matchedToken.proctorName || "Pengawas Ujian";
  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const { data: activeCommittee } = await admin.from("curriculum_workspace_state").select("owner_email, owner_group").eq("workspace_key", "exam_committee").maybeSingle();
      const targetOwnerEmail = String(activeCommittee?.owner_email || PRIMARY_OWNER_EMAILS[0]);
      const targetOwnerGroup = String(activeCommittee?.owner_group || PRIMARY_OWNER_GROUP);
      await admin.from("app_user_documents").insert({
        owner_user_id: null,
        owner_email: targetOwnerEmail,
        owner_group: targetOwnerGroup,
        doc_type: "exam_student_checkin",
        title: `Absensi ${packet.presetLabel} ${parsed.data.className} \u2014 ${parsed.data.studentName} (${packet.subjectName})`,
        class_name: parsed.data.className,
        academic_year: packet.academicYear,
        content_json: {
          examNumber: parsed.data.examNumber,
          studentName: parsed.data.studentName,
          className: parsed.data.className,
          subjectName: packet.subjectName,
          semester: packet.semester,
          roomCode,
          tokenUsed: matchedToken.token,
          proctorName,
          status: "Hadir",
          signatureDataUrl: parsed.data.signatureDataUrl || void 0,
          source: "Ruang Ujian Semester (Token Pengawas)",
          checkedInAt: nowIso
        },
        updated_at: nowIso
      });
    } catch {
    }
  }
  const expiresAtMs = Date.now() + (packet.durationMinutes + 15) * 60 * 1e3;
  const sessionToken = signExamSessionToken({
    packetId: packet.id,
    className: parsed.data.className,
    studentName: parsed.data.studentName,
    examNumber: parsed.data.examNumber,
    tokenUsed: matchedToken.token,
    roomCode,
    expiresAtMs
  });
  res.json({
    sessionToken,
    expiresAt: new Date(expiresAtMs).toISOString(),
    roomCode,
    proctorName,
    packet: stripBankSoalKeys(packet, { hideQuestions: false }),
    message: `Token terverifikasi! Selamat mengerjakan ${packet.title}. Kehadiran Anda otomatis tercatat di Ruang Pengawas (${roomCode}).`
  });
});
app.post("/api/bank-soal/publish", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat mempublikasikan paket soal ke Ruang Murid."
    });
    return;
  }
  const questionSchema = z.object({
    id: z.string().min(1).max(160),
    subjectName: z.string().min(2).max(120),
    type: z.enum(["PG", "Uraian"]),
    difficulty: z.enum(["Mudah", "Sedang", "Sulit"]),
    topic: z.string().min(1).max(160),
    tpCode: z.string().max(40).optional(),
    semesterTag: z.enum(["Ganjil", "Genap", "Semua"]).optional(),
    questionText: z.string().min(3).max(2500),
    options: z.array(z.object({ key: z.enum(["A", "B", "C", "D", "E"]), text: z.string().min(1).max(600) })).optional(),
    correctAnswer: z.enum(["A", "B", "C", "D", "E"]).optional(),
    explanation: z.string().max(1500).optional(),
    rubric: z.string().max(1500).optional(),
    modelAnswer: z.string().max(2e3).optional(),
    isAiGenerated: z.boolean().optional()
  });
  const packetSchema = z.object({
    packet: z.object({
      id: z.string().min(2).max(180),
      title: z.string().min(2).max(200),
      subjectName: z.string().min(2).max(120),
      presetId: z.string().min(2).max(40),
      presetLabel: z.string().min(2).max(80),
      gradeLevel: z.string().min(1).max(20),
      targetClass: z.string().min(1).max(160),
      targetClasses: z.array(z.string().min(1).max(30)).max(60).optional(),
      semester: z.enum(["Ganjil", "Genap"]),
      academicYear: z.string().min(4).max(30),
      durationMinutes: z.number().int().min(5).max(240),
      kktp: z.number().int().min(1).max(100),
      instructions: z.string().min(2).max(1500),
      showExplanationAfterSubmit: z.boolean().default(true),
      publishedByName: z.string().min(1).max(150),
      publishedByEmail: z.string().max(180).optional(),
      publishedAt: z.string().optional(),
      questions: z.array(questionSchema).min(1, "Minimal harus ada 1 butir soal.").max(100)
    })
  });
  const parsed = packetSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format paket soal tidak valid."
    });
    return;
  }
  const nextPacket = {
    ...parsed.data.packet,
    publishedByName: parsed.data.packet.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readPublishedBankSoalPackets();
  const updated = [nextPacket, ...current.filter((p) => p.id !== nextPacket.id)].slice(0, 300);
  const saveResult = await writePublishedBankSoalPackets(updated, { id: user.id, email: user.email });
  res.status(201).json({
    data: nextPacket,
    persistedRemote: saveResult.persistedRemote,
    message: saveResult.persistedRemote ? `Paket "${nextPacket.title}" berhasil dipublikasikan ke Ruang Murid (tersinkron ke server Supabase).` : `Paket "${nextPacket.title}" dipublikasikan di server aktif (cadangan lokal sementara: ${saveResult.errorMessage || "OK"}).`
  });
});
app.delete("/api/bank-soal/published/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/admin yang dapat membatalkan publikasi soal." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readPublishedBankSoalPackets();
  const updated = current.filter((p) => p.id !== targetId);
  await writePublishedBankSoalPackets(updated, { id: user.id, email: user.email });
  res.json({ message: "Publikasi paket soal telah ditarik dari Ruang Murid." });
});
app.post("/api/bank-soal/submit", async (req, res) => {
  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2, "Nama lengkap siswa wajib diisi.").max(120),
    className: z.string().trim().min(1, "Kelas wajib dipilih.").max(30),
    nisn: z.string().trim().max(50).optional(),
    examNumber: z.string().trim().max(50).optional(),
    examSessionToken: z.string().max(1200).optional(),
    pgAnswers: z.record(z.string(), z.string()).default({}),
    uraianAnswers: z.record(z.string(), z.string()).default({}),
    durationUsedSeconds: z.number().int().min(0).max(14400).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data jawaban siswa tidak valid."
    });
    return;
  }
  const packets = await readPublishedBankSoalPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet) {
    res.status(404).json({
      error: "PACKET_NOT_FOUND",
      message: "Paket soal tidak ditemukan atau sudah ditarik oleh guru."
    });
    return;
  }
  const effectiveExamNo = parsed.data.examNumber || parsed.data.nisn || "";
  const requiresSemesterGate = isSemesterExamPreset(packet.presetId);
  if (requiresSemesterGate) {
    const verifiedSession = verifyExamSessionToken(parsed.data.examSessionToken || "");
    if (!verifiedSession || verifiedSession.packetId !== packet.id) {
      res.status(403).json({
        error: "SESSION_REQUIRED",
        message: "Ujian Semester Ganjil/Genap wajib dibuka melalui Ruang Ujian Semester menggunakan token aktif dari Pengawas Ujian."
      });
      return;
    }
    const alreadyDone = await hasCompletedSemesterExam({
      packetId: packet.id,
      className: parsed.data.className,
      examNumber: effectiveExamNo || verifiedSession.examNumber,
      studentName: parsed.data.studentName
    });
    if (alreadyDone) {
      res.status(409).json({
        error: "ALREADY_COMPLETED",
        message: "Jawaban Anda sudah pernah dikirim. Anda sudah menyelesaikan ujian ini dan tidak dapat masuk kembali."
      });
      return;
    }
  }
  const pgItems = packet.questions.filter((q) => q.type === "PG");
  const uraianItems = packet.questions.filter((q) => q.type === "Uraian");
  let pgCorrect = 0;
  const feedback = packet.questions.map((q) => {
    if (q.type === "PG") {
      const selected = String(parsed.data.pgAnswers[q.id] || "").trim().toUpperCase();
      const isCorrect = Boolean(selected && q.correctAnswer && selected === q.correctAnswer);
      if (isCorrect) pgCorrect += 1;
      return {
        questionId: q.id,
        type: "PG",
        selectedAnswer: selected,
        isCorrect,
        correctAnswer: packet.showExplanationAfterSubmit ? q.correctAnswer : void 0,
        explanation: packet.showExplanationAfterSubmit ? q.explanation : void 0
      };
    }
    return {
      questionId: q.id,
      type: "Uraian",
      selectedAnswer: String(parsed.data.uraianAnswers[q.id] || "").trim(),
      modelAnswer: packet.showExplanationAfterSubmit ? q.modelAnswer : void 0
    };
  });
  const score = pgItems.length > 0 ? Math.round(pgCorrect / pgItems.length * 100) : 0;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const status = score >= packet.kktp ? "Tuntas (Pengayaan)" : "Perlu Remedial";
  const record = {
    id: `bs-sub-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    packetId: packet.id,
    packetTitle: packet.title,
    subjectName: packet.subjectName,
    presetId: packet.presetId,
    presetLabel: packet.presetLabel,
    semester: packet.semester,
    publishedByName: packet.publishedByName,
    studentName: parsed.data.studentName,
    className: parsed.data.className,
    nisn: effectiveExamNo || void 0,
    examNumber: effectiveExamNo || void 0,
    pgTotal: pgItems.length,
    pgCorrect,
    uraianTotal: uraianItems.length,
    score,
    kktp: packet.kktp,
    status,
    pgAnswers: parsed.data.pgAnswers,
    uraianAnswers: parsed.data.uraianAnswers,
    submittedAt: nowIso,
    durationUsedSeconds: parsed.data.durationUsedSeconds,
    feedback
  };
  memoryBankSoalFallback.submissions = [record, ...memoryBankSoalFallback.submissions].slice(0, 500);
  if (requiresSemesterGate) {
    buildExamLockKeys({
      packetId: packet.id,
      className: parsed.data.className,
      examNumber: effectiveExamNo,
      studentName: parsed.data.studentName
    }).forEach((k) => memoryCompletedExamLocks.add(k));
  }
  const isOfficialExam = packet.presetId === "uas_ganjil" || packet.presetId === "uas_genap" || packet.presetId === "uts";
  const admin = createSupabaseAdminClient();
  let persistedRemote = false;
  if (admin) {
    const { data: saved, error } = await admin.from("app_user_documents").insert({
      owner_user_id: null,
      owner_email: packet.publishedByEmail || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      doc_type: "bank_soal_submission",
      title: `${packet.presetLabel} ${packet.subjectName} \u2014 ${parsed.data.studentName} (${parsed.data.className})`,
      class_name: parsed.data.className,
      academic_year: packet.academicYear,
      content_json: record,
      updated_at: nowIso
    }).select("id").single();
    if (!error && saved?.id) {
      record.id = String(saved.id);
      persistedRemote = true;
    }
    if (isOfficialExam) {
      try {
        const { data: activeCommittee } = await admin.from("curriculum_workspace_state").select("owner_email, owner_group").eq("workspace_key", "exam_committee").maybeSingle();
        const targetOwnerEmail = String(activeCommittee?.owner_email || PRIMARY_OWNER_EMAILS[0]);
        const targetOwnerGroup = String(activeCommittee?.owner_group || PRIMARY_OWNER_GROUP);
        const examNumber = parsed.data.nisn || `RM-${parsed.data.className}`;
        await admin.from("app_user_documents").insert([
          {
            owner_user_id: null,
            owner_email: targetOwnerEmail,
            owner_group: targetOwnerGroup,
            doc_type: "exam_result_record",
            title: `Nilai ${packet.presetLabel} ${packet.subjectName} \u2014 ${parsed.data.studentName} (${parsed.data.className})`,
            class_name: parsed.data.className,
            academic_year: packet.academicYear,
            content_json: {
              examNumber,
              studentName: parsed.data.studentName,
              className: parsed.data.className,
              subjectName: packet.subjectName,
              teacherName: packet.publishedByName || `Guru ${packet.subjectName}`,
              semester: packet.semester,
              academicYear: packet.academicYear,
              presetId: packet.presetId,
              presetLabel: packet.presetLabel,
              score,
              correctCount: pgCorrect,
              totalQuestions: pgItems.length > 0 ? pgItems.length : void 0,
              submittedAt: nowIso,
              source: "Ruang Murid (Bank Soal Otomatis)"
            },
            updated_at: nowIso
          },
          {
            owner_user_id: null,
            owner_email: targetOwnerEmail,
            owner_group: targetOwnerGroup,
            doc_type: "exam_student_checkin",
            title: `Absensi ${packet.presetLabel} ${parsed.data.className} \u2014 ${parsed.data.studentName} (${packet.subjectName})`,
            class_name: parsed.data.className,
            academic_year: packet.academicYear,
            content_json: {
              examNumber,
              studentName: parsed.data.studentName,
              className: parsed.data.className,
              subjectName: packet.subjectName,
              semester: packet.semester,
              status: "Hadir",
              source: "Selesai Ujian Ruang Murid",
              checkedInAt: nowIso
            },
            updated_at: nowIso
          }
        ]);
      } catch {
      }
    }
  }
  res.status(201).json({
    data: record,
    persistedRemote,
    syncedToCommittee: isOfficialExam,
    message: pgItems.length > 0 ? `Jawaban berhasil dikirim! Skor Pilihan Ganda Anda: ${score} (${pgCorrect}/${pgItems.length} benar \xB7 ${status}).${isOfficialExam ? " Hasil otomatis diteruskan ke Guru Mapel, Pengawas Ujian, dan Kepanitiaan Ujian." : ""}` : `Jawaban Uraian berhasil dikirim untuk diperiksa oleh guru mata pelajaran.${isOfficialExam ? " Kehadiran otomatis tercatat pada Pengawas & Kepanitiaan Ujian." : ""}`
  });
});
app.get("/api/bank-soal/submissions", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/admin yang dapat melihat rekap hasil siswa." });
    return;
  }
  const subject = String(req.query.subject || "").trim();
  const packetId = String(req.query.packetId || "").trim();
  const admin = createSupabaseAdminClient();
  let rows = [];
  if (admin) {
    const { data, error } = await admin.from("app_user_documents").select("id, content_json, updated_at").eq("doc_type", "bank_soal_submission").order("updated_at", { ascending: false }).limit(300);
    if (!error && Array.isArray(data)) {
      rows = data.map((d) => {
        const payload = d.content_json || {};
        return { ...payload, id: d.id };
      });
    } else {
      rows = memoryBankSoalFallback.submissions;
    }
  } else {
    rows = memoryBankSoalFallback.submissions;
  }
  if (subject) rows = rows.filter((r) => String(r.subjectName || "") === subject);
  if (packetId) rows = rows.filter((r) => String(r.packetId || "") === packetId);
  res.json({ data: rows });
});
var bankSoalExtractRateMap = /* @__PURE__ */ new Map();
function checkExtractRateLimit(ip) {
  const now = Date.now();
  if (bankSoalExtractRateMap.size > 2e3) {
    for (const [k, v] of bankSoalExtractRateMap.entries()) {
      if (v.resetAt <= now) bankSoalExtractRateMap.delete(k);
    }
  }
  const entry = bankSoalExtractRateMap.get(ip);
  if (!entry || entry.resetAt <= now) {
    bankSoalExtractRateMap.set(ip, { count: 1, resetAt: now + 6e4 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}
var memoryOsnFallback = {
  packets: [],
  tokens: [],
  submissions: [],
  links: []
};
var memoryCompletedOsnLocks = /* @__PURE__ */ new Set();
var osnVerifyAttemptTracker = /* @__PURE__ */ new Map();
var osnEvalLookupTracker = /* @__PURE__ */ new Map();
function sameEmail(a, b) {
  const ea = String(a || "").trim().toLowerCase();
  const eb = String(b || "").trim().toLowerCase();
  return Boolean(ea && eb && ea === eb);
}
function isOsnAdminUser(user) {
  if (!user) return false;
  return isPrimaryOwnerEmail(user.email) || user.roles.includes("admin_sekolah");
}
function canManageOsn(user) {
  if (!user) return false;
  return isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
}
function buildOsnAutoEvaluationServer(params) {
  const masteredTopics = params.topicStats.filter((t) => t.percentage >= 75).map((t) => t.topic);
  const weakTopics = params.topicStats.filter((t) => t.percentage < 75).map((t) => t.topic);
  if (params.pgTotal <= 0) {
    return {
      masteredTopics,
      weakTopics,
      autoEvaluationText: `${params.studentName} telah menyelesaikan ${params.uraianTotal} butir soal uraian pada Pembinaan OSN cabang ${params.branchName}. Deskripsi capaian akhir akan diperbarui setelah Guru Pembimbing menyelesaikan koreksi rubrik uraian.`
    };
  }
  let opening = "";
  let recommendation = "";
  if (params.score >= Math.max(85, params.kktp)) {
    opening = `${params.studentName} menunjukkan penguasaan yang sangat baik pada Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, melampaui target ${params.kktp}).`;
    recommendation = "Rekomendasi: tingkatkan ke latihan soal OSN tingkat Kabupaten/Provinsi dengan tingkat kesulitan tinggi dan pembatasan waktu ketat.";
  } else if (params.score >= params.kktp) {
    opening = `${params.studentName} telah mencapai target Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation = "Rekomendasi: pertahankan konsistensi latihan soal bertingkat sedang\u2013sulit dan perdalam pembahasan pada materi yang masih keliru.";
  } else if (params.score >= Math.max(0, params.kktp - 15)) {
    opening = `${params.studentName} hampir mencapai target Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation = "Rekomendasi: ulangi konsep inti pada topik yang masih lemah dan kerjakan kembali paket latihan serupa bersama pembimbing.";
  } else {
    opening = `${params.studentName} masih memerlukan penguatan konsep dasar pada Pembinaan OSN ${params.branchName} dengan skor ${params.score} (${params.pgCorrect}/${params.pgTotal} Pilihan Ganda benar, target ${params.kktp}).`;
    recommendation = "Rekomendasi: fokuskan pendampingan pada materi fondasi melalui link materi dari pembimbing sebelum lanjut ke soal bertipe olimpiade.";
  }
  const strengthText = masteredTopics.length > 0 ? `Topik yang sudah dikuasai dengan baik: ${masteredTopics.join(", ")}.` : "";
  const weaknessText = weakTopics.length > 0 ? `Topik yang perlu diperdalam kembali: ${weakTopics.join(", ")}.` : "";
  const uraianNote = params.uraianTotal > 0 ? `Terdapat ${params.uraianTotal} soal uraian yang menunggu penilaian manual pembimbing.` : "";
  return {
    masteredTopics,
    weakTopics,
    autoEvaluationText: [opening, strengthText, weaknessText, uraianNote, recommendation].filter(Boolean).join(" ")
  };
}
function detectSafeOsnLinkMeta(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { safeUrl: null, provider: "link", embedUrl: null };
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    return { safeUrl: null, provider: "link", embedUrl: null };
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { safeUrl: null, provider: "link", embedUrl: null };
  }
  const safeUrl = parsed.toString();
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  if (host === "youtu.be" || host.endsWith("youtube.com")) {
    let vid = "";
    if (host === "youtu.be") {
      vid = parsed.pathname.slice(1).split("/")[0];
    } else if (parsed.searchParams.get("v")) {
      vid = parsed.searchParams.get("v") || "";
    } else {
      const m = parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/?#]+)/i);
      if (m?.[1]) vid = m[1];
    }
    if (/^[A-Za-z0-9_-]{6,20}$/.test(vid)) {
      return { safeUrl, provider: "youtube", embedUrl: `https://www.youtube.com/embed/${vid}` };
    }
    return { safeUrl, provider: "youtube", embedUrl: null };
  }
  if (host === "drive.google.com") {
    const m = parsed.pathname.match(/\/file\/d\/([^/?#]+)/i);
    if (m?.[1]) {
      return { safeUrl, provider: "gdrive", embedUrl: `https://drive.google.com/file/d/${m[1]}/preview` };
    }
    return { safeUrl, provider: "gdrive", embedUrl: null };
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = parsed.pathname.match(/\/(?:video\/)?(\d+)/);
    if (m?.[1]) {
      return { safeUrl, provider: "vimeo", embedUrl: `https://player.vimeo.com/video/${m[1]}` };
    }
    return { safeUrl, provider: "vimeo", embedUrl: null };
  }
  if (/\.(mp4|webm|ogg)(\?|$)/i.test(parsed.pathname)) {
    return { safeUrl, provider: "direct-video", embedUrl: safeUrl };
  }
  return { safeUrl, provider: "link", embedUrl: null };
}
function buildOsnLockKeys(params) {
  const keys = [];
  const pkt = params.packetId.trim().toLowerCase();
  const no = params.examNumber.trim().toLowerCase().replace(/\s+/g, "");
  const name = params.studentName.trim().toLowerCase().replace(/\s+/g, " ");
  if (no) keys.push(`osn::${pkt}::no::${no}`);
  if (name) keys.push(`osn::${pkt}::name::${name}`);
  return keys;
}
function signOsnSessionToken(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", EXAM_SEMESTER_SESSION_SECRET).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
function verifyOsnSessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac("sha256", EXAM_SEMESTER_SESSION_SECRET).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (payload.scope !== "osn") return null;
    if (typeof payload.expiresAtMs !== "number" || payload.expiresAtMs < Date.now()) return null;
    if (typeof payload.packetId !== "string" || !payload.packetId) return null;
    return {
      scope: "osn",
      packetId: payload.packetId,
      branchName: String(payload.branchName || ""),
      studentName: String(payload.studentName || ""),
      examNumber: String(payload.examNumber || ""),
      className: payload.className ? String(payload.className) : void 0,
      tokenUsed: String(payload.tokenUsed || ""),
      issuedByEmail: payload.issuedByEmail ? String(payload.issuedByEmail) : void 0,
      issuedByName: payload.issuedByName ? String(payload.issuedByName) : void 0,
      expiresAtMs: payload.expiresAtMs
    };
  } catch {
    return null;
  }
}
async function readOsnPublishedPackets() {
  const cached = getCachedResponse("osn_published_internal");
  if (cached) return cached;
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryOsnFallback.packets;
  const { data, error } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "osn_published_packets").maybeSingle();
  if (error || !data?.state_json || typeof data.state_json !== "object") {
    return memoryOsnFallback.packets;
  }
  const raw = data.state_json.packets;
  const packets = Array.isArray(raw) ? raw : [];
  memoryOsnFallback.packets = packets;
  setCachedResponse("osn_published_internal", packets, 1e4);
  return packets;
}
async function writeOsnPublishedPackets(packets, actor) {
  memoryOsnFallback.packets = packets;
  invalidateCachedResponse("osn_published_internal");
  const admin = createSupabaseAdminClient();
  if (!admin) return { persistedRemote: false, errorMessage: "Supabase belum dikonfigurasi." };
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert(
    {
      workspace_key: "osn_published_packets",
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `OSN-${Date.now()}`,
      state_json: { packets, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso
    },
    { onConflict: "workspace_key" }
  );
  if (error) return { persistedRemote: false, errorMessage: error.message };
  return { persistedRemote: true };
}
async function readOsnActiveTokens() {
  const nowMs = Date.now();
  const admin = createSupabaseAdminClient();
  if (!admin) {
    memoryOsnFallback.tokens = memoryOsnFallback.tokens.filter(
      (t) => new Date(t.expiresAt).getTime() > nowMs
    );
    return memoryOsnFallback.tokens;
  }
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "osn_active_tokens").maybeSingle();
    const raw = data?.state_json?.tokens;
    const list = Array.isArray(raw) ? raw : memoryOsnFallback.tokens;
    const valid = list.filter((t) => t && t.token && new Date(t.expiresAt).getTime() > nowMs);
    memoryOsnFallback.tokens = valid;
    return valid;
  } catch {
    return memoryOsnFallback.tokens.filter((t) => new Date(t.expiresAt).getTime() > nowMs);
  }
}
async function writeOsnActiveTokens(tokens, actorEmail) {
  const nowMs = Date.now();
  const pruned = tokens.filter((t) => new Date(t.expiresAt).getTime() > nowMs).slice(0, 120);
  memoryOsnFallback.tokens = pruned;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert(
    {
      workspace_key: "osn_active_tokens",
      owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `OSNT-${Date.now()}`,
      state_json: { tokens: pruned, updatedAt: nowIso },
      updated_by_email: actorEmail || null,
      updated_at: nowIso
    },
    { onConflict: "workspace_key" }
  );
  return !error;
}
async function readOsnPembinaLinks() {
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryOsnFallback.links;
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "osn_pembina_links").maybeSingle();
    const raw = data?.state_json?.links;
    const list = Array.isArray(raw) ? raw : memoryOsnFallback.links;
    memoryOsnFallback.links = list;
    return list;
  } catch {
    return memoryOsnFallback.links;
  }
}
async function writeOsnPembinaLinks(links, actorEmail) {
  const trimmed = links.slice(0, 200);
  memoryOsnFallback.links = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert(
    {
      workspace_key: "osn_pembina_links",
      owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `OSNL-${Date.now()}`,
      state_json: { links: trimmed, updatedAt: nowIso },
      updated_by_email: actorEmail || null,
      updated_at: nowIso
    },
    { onConflict: "workspace_key" }
  );
  return !error;
}
function stripOsnKeys(packet, options) {
  return {
    id: packet.id,
    title: packet.title,
    branchName: packet.branchName,
    academicYear: packet.academicYear,
    durationMinutes: packet.durationMinutes,
    kktp: packet.kktp,
    instructions: packet.instructions,
    showExplanationAfterSubmit: packet.showExplanationAfterSubmit,
    publishedByName: packet.publishedByName,
    publishedAt: packet.publishedAt,
    questionCount: packet.questions.length,
    pgCount: packet.questions.filter((q) => q.type === "PG").length,
    uraianCount: packet.questions.filter((q) => q.type === "Uraian").length,
    questions: options?.hideQuestions ? [] : packet.questions.map((q) => ({
      id: q.id,
      subjectName: q.subjectName,
      type: q.type,
      difficulty: q.difficulty,
      topic: q.topic,
      tpCode: q.tpCode,
      questionText: q.questionText,
      options: q.options
    }))
  };
}
async function readAllOsnSubmissionsInternal() {
  const admin = createSupabaseAdminClient();
  let rows = [...memoryOsnFallback.submissions];
  if (admin) {
    const { data } = await admin.from("app_user_documents").select("id, content_json, updated_at").eq("doc_type", "osn_submission").order("updated_at", { ascending: false }).limit(500);
    if (Array.isArray(data) && data.length > 0) {
      const remote = data.filter((d) => d.content_json && typeof d.content_json === "object").map((d) => ({
        ...d.content_json,
        id: String(d.id)
      }));
      const seen = new Set(remote.map((r) => String(r.id)));
      rows = [...remote, ...rows.filter((r) => !seen.has(String(r.id)))];
    }
  }
  return rows;
}
function hydrateSubmissionEvaluation(rec) {
  if (typeof rec.autoEvaluationText === "string" && rec.autoEvaluationText.trim()) {
    return rec;
  }
  const topicStats = Array.isArray(rec.topicStats) ? rec.topicStats : [];
  const auto = buildOsnAutoEvaluationServer({
    studentName: String(rec.studentName || "Peserta"),
    branchName: String(rec.branchName || "OSN"),
    score: Number(rec.score || 0),
    kktp: Number(rec.kktp || 75),
    pgCorrect: Number(rec.pgCorrect || 0),
    pgTotal: Number(rec.pgTotal || 0),
    uraianTotal: Number(rec.uraianTotal || 0),
    topicStats,
    durationUsedSeconds: typeof rec.durationUsedSeconds === "number" ? rec.durationUsedSeconds : void 0
  });
  return {
    ...rec,
    topicStats,
    masteredTopics: auto.masteredTopics,
    weakTopics: auto.weakTopics,
    autoEvaluationText: auto.autoEvaluationText,
    evaluationStatus: rec.evaluationStatus || "Evaluasi Otomatis"
  };
}
async function hasCompletedOsnPacket(params) {
  const keys = buildOsnLockKeys(params);
  if (keys.some((k) => memoryCompletedOsnLocks.has(k))) return true;
  const normNo = params.examNumber.trim().toLowerCase().replace(/\s+/g, "");
  const normName = params.studentName.trim().toLowerCase().replace(/\s+/g, " ");
  const matches = (rec) => {
    if (String(rec.packetId || "") !== params.packetId) return false;
    const recNo = String(rec.examNumber || "").trim().toLowerCase().replace(/\s+/g, "");
    const recName = String(rec.studentName || "").trim().toLowerCase().replace(/\s+/g, " ");
    if (normNo && recNo && normNo === recNo) return true;
    if (normName && recName && normName === recName) return true;
    return false;
  };
  if (memoryOsnFallback.submissions.some(matches)) {
    keys.forEach((k) => memoryCompletedOsnLocks.add(k));
    return true;
  }
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  try {
    const { data, error } = await admin.from("app_user_documents").select("content_json").eq("doc_type", "osn_submission").order("updated_at", { ascending: false }).limit(500);
    if (error || !Array.isArray(data)) return false;
    const found = data.some(
      (row) => row.content_json && typeof row.content_json === "object" ? matches(row.content_json) : false
    );
    if (found) keys.forEach((k) => memoryCompletedOsnLocks.add(k));
    return found;
  } catch {
    return false;
  }
}
app.get("/api/osn/packets", async (req, res) => {
  const branchName = String(req.query.branchName || "").trim();
  let list = await readOsnPublishedPackets();
  if (branchName && branchName !== "Semua Cabang") {
    list = list.filter((p) => p.branchName === branchName);
  }
  res.json({ data: list.map((p) => stripOsnKeys(p, { hideQuestions: true })) });
});
app.post("/api/osn/publish", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina OSN, Waka, atau Admin sekolah yang dapat memublikasikan paket OSN."
    });
    return;
  }
  const questionSchema = z.object({
    id: z.string().min(1).max(160),
    subjectName: z.string().min(2).max(120),
    type: z.enum(["PG", "Uraian"]),
    difficulty: z.enum(["Mudah", "Sedang", "Sulit"]),
    topic: z.string().min(1).max(160),
    tpCode: z.string().max(40).optional(),
    semesterTag: z.enum(["Ganjil", "Genap", "Semua"]).optional(),
    questionText: z.string().min(3).max(2500),
    options: z.array(z.object({ key: z.enum(["A", "B", "C", "D", "E"]), text: z.string().min(1).max(600) })).optional(),
    correctAnswer: z.enum(["A", "B", "C", "D", "E"]).optional(),
    explanation: z.string().max(1500).optional(),
    rubric: z.string().max(1500).optional(),
    modelAnswer: z.string().max(2e3).optional(),
    isAiGenerated: z.boolean().optional()
  });
  const schema = z.object({
    packet: z.object({
      id: z.string().min(2).max(180),
      title: z.string().min(2).max(200),
      branchName: z.string().min(2).max(120),
      academicYear: z.string().min(4).max(30),
      durationMinutes: z.number().int().min(5).max(240),
      kktp: z.number().int().min(1).max(100),
      instructions: z.string().min(2).max(1500),
      showExplanationAfterSubmit: z.boolean().default(true),
      publishedByName: z.string().min(1).max(150),
      publishedByEmail: z.string().max(180).optional(),
      publishedAt: z.string().optional(),
      questions: z.array(questionSchema).min(1, "Minimal harus ada 1 butir soal OSN.").max(100)
    })
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format paket OSN tidak valid."
    });
    return;
  }
  const nextPacket = {
    ...parsed.data.packet,
    publishedByName: parsed.data.packet.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readOsnPublishedPackets();
  const updated = [nextPacket, ...current.filter((p) => p.id !== nextPacket.id)].slice(0, 100);
  const saveResult = await writeOsnPublishedPackets(updated, { email: user.email });
  res.status(201).json({
    data: nextPacket,
    persistedRemote: saveResult.persistedRemote,
    message: saveResult.persistedRemote ? `Paket "${nextPacket.title}" berhasil dipublikasikan ke Ruang OSN Murid (terkunci token pembimbing).` : `Paket "${nextPacket.title}" dipublikasikan di server aktif (cadangan lokal sementara: ${saveResult.errorMessage || "OK"}).`
  });
});
app.delete("/api/osn/published/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya pembina/guru yang dapat menarik paket OSN." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readOsnPublishedPackets();
  const existing = current.find((p) => p.id === targetId);
  if (existing && !isOsnAdminUser(user) && existing.publishedByEmail && !sameEmail(existing.publishedByEmail, user.email)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya pembimbing pemilik paket ini yang dapat menarik publikasinya." });
    return;
  }
  const updated = current.filter((p) => p.id !== targetId);
  await writeOsnPublishedPackets(updated, { email: user.email });
  res.json({ message: "Publikasi paket OSN telah ditarik dari Ruang Murid." });
});
app.post("/api/osn/token/rotate", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina OSN, Waka, atau Admin sekolah yang dapat menerbitkan token OSN."
    });
    return;
  }
  const schema = z.object({
    branchName: z.string().trim().min(2, "Pilih cabang mata pelajaran OSN terlebih dahulu.").max(120),
    durationMinutes: z.number().int().min(5).max(240).default(90)
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Input tidak valid." });
    return;
  }
  const existing = await readOsnActiveTokens();
  const existingCodes = new Set(existing.map((t) => normalizeExamToken(t.token)));
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let token = "";
  for (let attempt = 0; attempt < 10; attempt++) {
    const bytes = crypto.randomBytes(6);
    let candidate = "";
    for (let i = 0; i < 6; i++) {
      candidate += chars[bytes[i] % chars.length];
    }
    if (!existingCodes.has(candidate)) {
      token = candidate;
      break;
    }
  }
  if (!token) {
    res.status(500).json({ error: "TOKEN_GEN_FAILED", message: "Gagal menghasilkan token unik. Silakan coba lagi." });
    return;
  }
  const issuedAt = (/* @__PURE__ */ new Date()).toISOString();
  const expiresAt = new Date(Date.now() + parsed.data.durationMinutes * 60 * 1e3).toISOString();
  const record = {
    token,
    branchName: parsed.data.branchName,
    issuedAt,
    expiresAt,
    durationMinutes: parsed.data.durationMinutes,
    issuedByName: user.fullName,
    issuedByEmail: user.email
  };
  const kept = existing.filter(
    (t) => !(sameEmail(t.issuedByEmail, user.email) && t.branchName.trim().toLowerCase() === parsed.data.branchName.trim().toLowerCase())
  );
  const persistedRemote = await writeOsnActiveTokens([record, ...kept], user.email);
  res.json({ ...record, persistedRemote });
});
app.get("/api/osn/tokens/active", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Akses token OSN hanya untuk Guru Pembina atau Admin." });
    return;
  }
  const tokens = await readOsnActiveTokens();
  const includeAll = isOsnAdminUser(user) && String(req.query.scope || "") === "all";
  const filtered = includeAll ? tokens : tokens.filter((t) => sameEmail(t.issuedByEmail, user.email));
  res.json({ data: filtered });
});
app.delete("/api/osn/tokens/:token", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Anda tidak memiliki izin mencabut token OSN." });
    return;
  }
  const target = normalizeExamToken(String(req.params.token || ""));
  if (!target) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Kode token tidak valid." });
    return;
  }
  const existing = await readOsnActiveTokens();
  const found = existing.find((t) => normalizeExamToken(t.token) === target);
  if (found && !isOsnAdminUser(user) && !sameEmail(found.issuedByEmail, user.email)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Token ini diterbitkan oleh pembimbing lain sehingga tidak dapat Anda cabut." });
    return;
  }
  const next = existing.filter((t) => normalizeExamToken(t.token) !== target);
  await writeOsnActiveTokens(next, user.email);
  const mine = isOsnAdminUser(user) && String(req.query.scope || "") === "all" ? next : next.filter((t) => sameEmail(t.issuedByEmail, user.email));
  res.json({ deleted: true, data: mine, message: `Token OSN ${target} berhasil dicabut.` });
});
app.post("/api/osn/verify-entry", async (req, res) => {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
  const nowMs = Date.now();
  const tracker = osnVerifyAttemptTracker.get(ip);
  if (tracker && tracker.resetAt > nowMs && tracker.count >= 20) {
    res.status(429).json({
      error: "TOO_MANY_ATTEMPTS",
      message: "Terlalu banyak percobaan token OSN yang salah. Tunggu beberapa menit lalu minta token terbaru dari Guru Pembina."
    });
    return;
  }
  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2, "Nama lengkap peserta wajib diisi.").max(120),
    examNumber: z.string().trim().min(1, "NISN / Nomor Peserta wajib diisi.").max(50),
    className: z.string().trim().max(40).optional(),
    token: z.string().trim().min(4, "Masukkan token OSN dari Guru Pembina.").max(24),
    signatureDataUrl: z.string().max(8e5).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Lengkapi data peserta dan token OSN terlebih dahulu."
    });
    return;
  }
  const packets = await readOsnPublishedPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet) {
    res.status(404).json({
      error: "PACKET_NOT_FOUND",
      message: "Paket pembinaan OSN tidak ditemukan atau belum dipublikasikan oleh Pembina."
    });
    return;
  }
  const alreadyDone = await hasCompletedOsnPacket({
    packetId: packet.id,
    examNumber: parsed.data.examNumber,
    studentName: parsed.data.studentName
  });
  if (alreadyDone) {
    res.status(409).json({
      error: "ALREADY_COMPLETED",
      message: "Anda sudah menyelesaikan paket pembinaan OSN ini dan tidak dapat masuk kembali."
    });
    return;
  }
  const activeTokens = await readOsnActiveTokens();
  const inputToken = normalizeExamToken(parsed.data.token);
  const rawMatch = activeTokens.find((t) => safeTokenEquals(t.token, inputToken));
  const branchMatch = (t) => t.branchName.trim().toLowerCase() === packet.branchName.trim().toLowerCase();
  const matched = rawMatch && branchMatch(rawMatch) ? rawMatch : activeTokens.find((t) => safeTokenEquals(t.token, inputToken) && branchMatch(t));
  if (!matched) {
    const prev = tracker && tracker.resetAt > nowMs ? tracker : { count: 0, resetAt: nowMs + 5 * 6e4 };
    osnVerifyAttemptTracker.set(ip, { count: prev.count + 1, resetAt: prev.resetAt });
    const errorMessage = rawMatch && !branchMatch(rawMatch) ? `Token ${rawMatch.token} khusus untuk cabang OSN ${rawMatch.branchName}, bukan ${packet.branchName}. Minta token khusus ${packet.branchName} dari Guru Pembina.` : "Token OSN tidak valid atau sudah kedaluwarsa. Minta token aktif dari Guru Pembina OSN.";
    res.status(403).json({ error: "INVALID_TOKEN", message: errorMessage });
    return;
  }
  osnVerifyAttemptTracker.delete(ip);
  const expiresAtMs = Date.now() + (packet.durationMinutes + 15) * 60 * 1e3;
  const sessionToken = signOsnSessionToken({
    scope: "osn",
    packetId: packet.id,
    branchName: packet.branchName,
    studentName: parsed.data.studentName,
    examNumber: parsed.data.examNumber,
    className: parsed.data.className?.trim() || void 0,
    tokenUsed: matched.token,
    issuedByEmail: matched.issuedByEmail || packet.publishedByEmail,
    issuedByName: matched.issuedByName || packet.publishedByName,
    expiresAtMs
  });
  res.json({
    sessionToken,
    expiresAt: new Date(expiresAtMs).toISOString(),
    issuedByName: matched.issuedByName || packet.publishedByName,
    packet: stripOsnKeys(packet, { hideQuestions: false }),
    message: `Token OSN terverifikasi (Pembimbing: ${matched.issuedByName || packet.publishedByName})! Selamat mengerjakan pembinaan ${packet.branchName}.`
  });
});
app.post("/api/osn/submit", async (req, res) => {
  const schema = z.object({
    packetId: z.string().min(1).max(180),
    studentName: z.string().trim().min(2).max(120),
    className: z.string().trim().max(40).optional(),
    examNumber: z.string().trim().min(1).max(50),
    osnSessionToken: z.string().min(10).max(1800),
    pgAnswers: z.record(z.string(), z.string()).default({}),
    uraianAnswers: z.record(z.string(), z.string()).default({}),
    durationUsedSeconds: z.number().int().min(0).max(14400).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data jawaban OSN tidak valid." });
    return;
  }
  const verifiedSession = verifyOsnSessionToken(parsed.data.osnSessionToken);
  if (!verifiedSession || verifiedSession.packetId !== parsed.data.packetId) {
    res.status(403).json({
      error: "SESSION_REQUIRED",
      message: "Sesi OSN tidak valid atau sudah berakhir. Silakan masuk menggunakan token aktif dari Guru Pembina OSN."
    });
    return;
  }
  const packets = await readOsnPublishedPackets();
  const packet = packets.find((p) => p.id === parsed.data.packetId);
  if (!packet) {
    res.status(404).json({ error: "PACKET_NOT_FOUND", message: "Paket OSN tidak ditemukan atau sudah ditarik oleh Pembina." });
    return;
  }
  const alreadyDone = await hasCompletedOsnPacket({
    packetId: packet.id,
    examNumber: parsed.data.examNumber || verifiedSession.examNumber,
    studentName: parsed.data.studentName
  });
  if (alreadyDone) {
    res.status(409).json({
      error: "ALREADY_COMPLETED",
      message: "Jawaban OSN Anda sudah pernah dikirim dan terkunci."
    });
    return;
  }
  const pgItems = packet.questions.filter((q) => q.type === "PG");
  const uraianItems = packet.questions.filter((q) => q.type === "Uraian");
  let pgCorrect = 0;
  const topicBuckets = /* @__PURE__ */ new Map();
  const feedback = packet.questions.map((q) => {
    if (q.type === "PG") {
      const selected = String(parsed.data.pgAnswers[q.id] || "").trim().toUpperCase();
      const isCorrect = Boolean(selected && q.correctAnswer && selected === q.correctAnswer);
      if (isCorrect) pgCorrect += 1;
      const topicKey = (q.topic || "Umum").trim();
      const bucket = topicBuckets.get(topicKey) || { total: 0, correct: 0 };
      bucket.total += 1;
      if (isCorrect) bucket.correct += 1;
      topicBuckets.set(topicKey, bucket);
      return {
        questionId: q.id,
        type: "PG",
        selectedAnswer: selected,
        isCorrect,
        correctAnswer: packet.showExplanationAfterSubmit ? q.correctAnswer : void 0,
        explanation: packet.showExplanationAfterSubmit ? q.explanation : void 0
      };
    }
    return {
      questionId: q.id,
      type: "Uraian",
      selectedAnswer: String(parsed.data.uraianAnswers[q.id] || "").trim(),
      modelAnswer: packet.showExplanationAfterSubmit ? q.modelAnswer : void 0
    };
  });
  const topicStats = Array.from(topicBuckets.entries()).map(([topic, stat]) => ({
    topic,
    total: stat.total,
    correct: stat.correct,
    percentage: stat.total > 0 ? Math.round(stat.correct / stat.total * 100) : 0
  }));
  const score = pgItems.length > 0 ? Math.round(pgCorrect / pgItems.length * 100) : 0;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const status = score >= packet.kktp ? "Tuntas (Target OSN)" : "Perlu Pendalaman";
  const autoEval = buildOsnAutoEvaluationServer({
    studentName: parsed.data.studentName,
    branchName: packet.branchName,
    score,
    kktp: packet.kktp,
    pgCorrect,
    pgTotal: pgItems.length,
    uraianTotal: uraianItems.length,
    topicStats,
    durationUsedSeconds: parsed.data.durationUsedSeconds
  });
  const ownerEmail = verifiedSession.issuedByEmail || packet.publishedByEmail || PRIMARY_OWNER_EMAILS[0];
  const ownerName = verifiedSession.issuedByName || packet.publishedByName;
  const record = {
    id: `osn-sub-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    packetId: packet.id,
    packetTitle: packet.title,
    branchName: packet.branchName,
    publishedByName: packet.publishedByName,
    issuedByEmail: ownerEmail,
    issuedByName: ownerName,
    studentName: parsed.data.studentName,
    className: parsed.data.className?.trim() || verifiedSession.className || "-",
    examNumber: parsed.data.examNumber || verifiedSession.examNumber,
    pgTotal: pgItems.length,
    pgCorrect,
    uraianTotal: uraianItems.length,
    score,
    kktp: packet.kktp,
    status,
    submittedAt: nowIso,
    durationUsedSeconds: parsed.data.durationUsedSeconds,
    feedback,
    topicStats,
    masteredTopics: autoEval.masteredTopics,
    weakTopics: autoEval.weakTopics,
    autoEvaluationText: autoEval.autoEvaluationText,
    pembinaNote: "",
    evaluationStatus: "Evaluasi Otomatis",
    evaluatedAt: nowIso
  };
  memoryOsnFallback.submissions = [record, ...memoryOsnFallback.submissions].slice(0, 500);
  buildOsnLockKeys({
    packetId: packet.id,
    examNumber: String(record.examNumber),
    studentName: String(record.studentName)
  }).forEach((k) => memoryCompletedOsnLocks.add(k));
  const admin = createSupabaseAdminClient();
  if (admin) {
    const { data: saved } = await admin.from("app_user_documents").insert({
      owner_user_id: null,
      owner_email: ownerEmail,
      owner_group: PRIMARY_OWNER_GROUP,
      doc_type: "osn_submission",
      title: `OSN ${packet.branchName} \u2014 ${parsed.data.studentName}`,
      class_name: record.className !== "-" ? String(record.className) : null,
      academic_year: packet.academicYear,
      content_json: {
        ...record,
        pgAnswers: parsed.data.pgAnswers,
        uraianAnswers: parsed.data.uraianAnswers
      },
      updated_at: nowIso
    }).select("id").single();
    if (saved?.id) record.id = String(saved.id);
  }
  res.status(201).json({
    data: record,
    message: pgItems.length > 0 ? `Jawaban OSN berhasil dikirim ke pembimbing (${ownerName})! Skor Pilihan Ganda Anda: ${score} (${pgCorrect}/${pgItems.length} benar).` : `Jawaban uraian OSN berhasil dikirim ke pembimbing (${ownerName}) untuk diperiksa.`
  });
});
app.get("/api/osn/submissions", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Akses hasil peserta OSN hanya untuk Guru Pembina atau Admin." });
    return;
  }
  const branchName = String(req.query.branchName || "").trim();
  const isAdmin = isOsnAdminUser(user);
  const scopeAll = isAdmin && String(req.query.scope || "") === "all";
  let rows = await readAllOsnSubmissionsInternal();
  if (!scopeAll) {
    rows = rows.filter((r) => sameEmail(r.issuedByEmail || r.publishedByEmail, user.email));
  }
  if (branchName && branchName !== "Semua Cabang") {
    rows = rows.filter((r) => String(r.branchName || "") === branchName);
  }
  res.json({
    data: rows.map(hydrateSubmissionEvaluation),
    isAdminView: isAdmin
  });
});
app.put("/api/osn/submissions/:id/evaluation", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya Guru Pembina atau Admin yang dapat menyimpan evaluasi OSN." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const schema = z.object({
    pembinaNote: z.string().max(2500).default(""),
    autoEvaluationText: z.string().max(4e3).optional(),
    evaluationStatus: z.enum(["Evaluasi Otomatis", "Sudah Dievaluasi Pembina"]).optional()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Catatan evaluasi tidak valid." });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const admin = createSupabaseAdminClient();
  let targetRecord = null;
  let remoteDocId = null;
  if (admin) {
    const { data: doc } = await admin.from("app_user_documents").select("id, owner_email, content_json").eq("doc_type", "osn_submission").eq("id", targetId).maybeSingle();
    if (doc && doc.content_json && typeof doc.content_json === "object") {
      targetRecord = { ...doc.content_json, id: String(doc.id) };
      remoteDocId = String(doc.id);
    }
  }
  if (!targetRecord) {
    const localIdx = memoryOsnFallback.submissions.findIndex((r) => String(r.id) === targetId);
    if (localIdx >= 0) {
      targetRecord = { ...memoryOsnFallback.submissions[localIdx] };
    }
  }
  if (!targetRecord) {
    res.status(404).json({ error: "NOT_FOUND", message: "Data hasil peserta OSN tidak ditemukan." });
    return;
  }
  const ownerRef = targetRecord.issuedByEmail || targetRecord.publishedByEmail;
  if (!isOsnAdminUser(user) && !sameEmail(ownerRef, user.email)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Anda hanya dapat mengevaluasi peserta yang menggunakan token bimbingan Anda sendiri."
    });
    return;
  }
  const hydrated = hydrateSubmissionEvaluation(targetRecord);
  const updated = {
    ...hydrated,
    pembinaNote: parsed.data.pembinaNote.trim(),
    autoEvaluationText: parsed.data.autoEvaluationText && parsed.data.autoEvaluationText.trim() ? parsed.data.autoEvaluationText.trim() : hydrated.autoEvaluationText,
    evaluationStatus: parsed.data.evaluationStatus || "Sudah Dievaluasi Pembina",
    evaluatedAt: nowIso
  };
  if (admin && remoteDocId) {
    await admin.from("app_user_documents").update({ content_json: updated, updated_at: nowIso }).eq("id", remoteDocId);
  }
  const memIdx = memoryOsnFallback.submissions.findIndex((r) => String(r.id) === targetId);
  if (memIdx >= 0) {
    memoryOsnFallback.submissions[memIdx] = updated;
  }
  res.json({
    data: updated,
    message: "Evaluasi peserta OSN berhasil disimpan dan otomatis muncul di bagian evaluasi siswa."
  });
});
app.post("/api/osn/my-evaluation", async (req, res) => {
  const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown").split(",")[0].trim();
  const nowMs = Date.now();
  const tracker = osnEvalLookupTracker.get(ip);
  if (tracker && tracker.resetAt > nowMs && tracker.count >= 25) {
    res.status(429).json({
      error: "TOO_MANY_ATTEMPTS",
      message: "Terlalu banyak percobaan pencarian evaluasi. Tunggu beberapa menit lalu coba lagi."
    });
    return;
  }
  const prev = tracker && tracker.resetAt > nowMs ? tracker : { count: 0, resetAt: nowMs + 5 * 6e4 };
  osnEvalLookupTracker.set(ip, { count: prev.count + 1, resetAt: prev.resetAt });
  const schema = z.object({
    studentName: z.string().trim().min(2, "Masukkan nama lengkap peserta.").max(120),
    examNumber: z.string().trim().min(1, "Masukkan NISN / Nomor Peserta OSN.").max(50),
    branchName: z.string().trim().max(120).optional()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Input pencarian tidak valid." });
    return;
  }
  const normName = parsed.data.studentName.trim().toLowerCase().replace(/\s+/g, " ");
  const normNo = parsed.data.examNumber.trim().toLowerCase().replace(/\s+/g, "");
  const branchFilter = parsed.data.branchName && parsed.data.branchName !== "Semua Cabang" ? parsed.data.branchName.trim() : "";
  const all = await readAllOsnSubmissionsInternal();
  const matches = all.filter((r) => {
    const rName = String(r.studentName || "").trim().toLowerCase().replace(/\s+/g, " ");
    const rNo = String(r.examNumber || "").trim().toLowerCase().replace(/\s+/g, "");
    if (rName !== normName || rNo !== normNo) return false;
    if (branchFilter && String(r.branchName || "") !== branchFilter) return false;
    return true;
  }).map((r) => {
    const h = hydrateSubmissionEvaluation(r);
    return {
      id: h.id,
      packetId: h.packetId,
      packetTitle: h.packetTitle,
      branchName: h.branchName,
      issuedByName: h.issuedByName || h.publishedByName,
      studentName: h.studentName,
      className: h.className,
      examNumber: h.examNumber,
      pgTotal: h.pgTotal,
      pgCorrect: h.pgCorrect,
      uraianTotal: h.uraianTotal,
      score: h.score,
      kktp: h.kktp,
      status: h.status,
      submittedAt: h.submittedAt,
      durationUsedSeconds: h.durationUsedSeconds,
      topicStats: h.topicStats,
      masteredTopics: h.masteredTopics,
      weakTopics: h.weakTopics,
      autoEvaluationText: h.autoEvaluationText,
      pembinaNote: h.pembinaNote || "",
      evaluationStatus: h.evaluationStatus || "Evaluasi Otomatis",
      evaluatedAt: h.evaluatedAt
    };
  });
  res.json({ data: matches });
});
app.get("/api/osn/links", async (req, res) => {
  const branchName = String(req.query.branchName || "").trim();
  let links = await readOsnPembinaLinks();
  if (branchName && branchName !== "Semua Cabang") {
    links = links.filter((l) => l.branchName === branchName);
  }
  const viewerEmail = req.authUser?.email;
  res.json({
    data: links.map((l) => ({
      id: l.id,
      branchName: l.branchName,
      title: l.title,
      url: l.url,
      notes: l.notes,
      provider: l.provider,
      embedUrl: l.embedUrl,
      pembimbingName: l.pembimbingName,
      createdAt: l.createdAt,
      isMine: Boolean(viewerEmail && sameEmail(l.pembimbingEmail, viewerEmail))
    }))
  });
});
app.post("/api/osn/links", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya Guru Pembimbing OSN atau Admin yang dapat mengirim link ke Ruang Murid." });
    return;
  }
  const schema = z.object({
    branchName: z.string().trim().min(2).max(120),
    title: z.string().trim().min(2, "Judul link wajib diisi.").max(200),
    url: z.string().trim().min(5, "Tautan URL wajib diisi.").max(1500),
    notes: z.string().trim().max(600).optional()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Data link tidak valid." });
    return;
  }
  const meta = detectSafeOsnLinkMeta(parsed.data.url);
  if (!meta.safeUrl) {
    res.status(400).json({ error: "INVALID_URL", message: "Format URL tidak valid. Gunakan alamat http:// atau https:// yang benar." });
    return;
  }
  const nextLink = {
    id: `osn-lnk-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    branchName: parsed.data.branchName,
    title: parsed.data.title,
    url: meta.safeUrl,
    notes: parsed.data.notes?.trim() || void 0,
    provider: meta.provider,
    embedUrl: meta.embedUrl,
    pembimbingName: user.fullName,
    pembimbingEmail: user.email,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readOsnPembinaLinks();
  await writeOsnPembinaLinks([nextLink, ...current], user.email);
  res.status(201).json({
    data: {
      id: nextLink.id,
      branchName: nextLink.branchName,
      title: nextLink.title,
      url: nextLink.url,
      notes: nextLink.notes,
      provider: nextLink.provider,
      embedUrl: nextLink.embedUrl,
      pembimbingName: nextLink.pembimbingName,
      createdAt: nextLink.createdAt,
      isMine: true
    },
    message: `Link "${nextLink.title}" berhasil dikirim ke Ruang OSN Murid cabang ${nextLink.branchName}.`
  });
});
app.delete("/api/osn/links/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canManageOsn(user)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Anda tidak memiliki izin menghapus link OSN." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readOsnPembinaLinks();
  const found = current.find((l) => l.id === targetId);
  if (!found) {
    res.status(404).json({ error: "NOT_FOUND", message: "Link pembinaan tidak ditemukan." });
    return;
  }
  if (!isOsnAdminUser(user) && !sameEmail(found.pembimbingEmail, user.email)) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya pembimbing yang mengirim link ini yang dapat menghapusnya." });
    return;
  }
  await writeOsnPembinaLinks(current.filter((l) => l.id !== targetId), user.email);
  res.json({ message: "Link pembinaan OSN berhasil dihapus." });
});
var osisReportsMemoryFallback = { items: [] };
var osisReportRateMap = /* @__PURE__ */ new Map();
function checkOsisReportRateLimit(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1e3;
  const maxRequests = 15;
  const arr = (osisReportRateMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (arr.length >= maxRequests) return false;
  arr.push(now);
  osisReportRateMap.set(ip, arr);
  return true;
}
function canReviewOsisReports(user) {
  return isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
}
async function readOsisActivityReports() {
  const admin = createSupabaseAdminClient();
  if (!admin) return osisReportsMemoryFallback.items;
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "osis_activity_reports").maybeSingle();
    const raw = data?.state_json?.items;
    const list = Array.isArray(raw) ? raw : osisReportsMemoryFallback.items;
    osisReportsMemoryFallback.items = list;
    return list;
  } catch {
    return osisReportsMemoryFallback.items;
  }
}
async function writeOsisActivityReports(items, actorEmail) {
  const trimmed = items.slice(0, 500);
  osisReportsMemoryFallback.items = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: "osis_activity_reports",
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `OSISR-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
app.post("/api/osis/reports", async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || "unknown");
  if (!checkOsisReportRateLimit(clientIp)) {
    res.status(429).json({
      error: "RATE_LIMITED",
      message: "Terlalu banyak kiriman laporan dalam waktu singkat. Coba lagi beberapa menit lagi."
    });
    return;
  }
  const schema = z.object({
    unit: z.enum(["OSIS", "UKS", "PMR", "Rohis", "Pramuka"]).default("OSIS"),
    studentName: z.string().trim().min(2, "Nama siswa minimal 2 huruf.").max(140),
    className: z.string().trim().min(1, "Kelas wajib diisi.").max(40),
    roleOrSection: z.string().trim().max(100).optional(),
    activityTitle: z.string().trim().min(3, "Judul kegiatan minimal 3 huruf.").max(200),
    activityDate: z.string().trim().min(4).max(30),
    category: z.enum(["video", "materi", "foto"]).default("video"),
    url: z.string().trim().min(5, "Tautan URL wajib diisi.").max(1500),
    notes: z.string().trim().max(1200).optional()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data laporan kegiatan belum lengkap."
    });
    return;
  }
  const meta = detectSafeOsnLinkMeta(parsed.data.url);
  if (!meta.safeUrl) {
    res.status(400).json({
      error: "INVALID_URL",
      message: "Format link tidak valid. Pastikan diawali dengan https:// atau http://."
    });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const unit = parsed.data.unit;
  const targetLabel = unit === "OSIS" ? "Ruang OSIS" : `Ekstrakurikuler ${unit}`;
  const report = {
    id: `${unit.toLowerCase()}-rep-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    unit,
    studentName: parsed.data.studentName,
    className: parsed.data.className,
    roleOrSection: parsed.data.roleOrSection?.trim() || (unit === "OSIS" ? "Pengurus / Anggota OSIS" : `Anggota ${unit}`),
    activityTitle: parsed.data.activityTitle,
    activityDate: parsed.data.activityDate,
    category: parsed.data.category,
    url: meta.safeUrl,
    provider: meta.provider,
    embedUrl: meta.embedUrl || void 0,
    notes: parsed.data.notes?.trim() || void 0,
    status: "Menunggu Tinjauan",
    submittedAt: nowIso
  };
  const current = await readOsisActivityReports();
  const persisted = await writeOsisActivityReports([report, ...current], PRIMARY_OWNER_EMAILS[0]);
  res.status(201).json({
    data: report,
    persisted,
    message: persisted ? `Laporan kegiatan "${report.activityTitle}" berhasil dikirim ke Ruang Guru (${targetLabel}).` : `Laporan kegiatan "${report.activityTitle}" tersimpan sementara di server. Pastikan Supabase terhubung untuk arsip permanen.`
  });
});
app.get("/api/osis/reports", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina atau Staf Sekolah yang dapat melihat seluruh laporan masuk."
    });
    return;
  }
  const unitParam = typeof req.query.unit === "string" ? req.query.unit.trim() : "";
  let items = await readOsisActivityReports();
  if (unitParam && ["OSIS", "UKS", "PMR", "Rohis", "Pramuka"].includes(unitParam)) {
    items = items.filter((item) => (item.unit || "OSIS") === unitParam);
  }
  res.json({ data: items });
});
app.patch("/api/osis/reports/:id/status", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat meninjau laporan kegiatan."
    });
    return;
  }
  const schema = z.object({
    status: z.enum(["Menunggu Tinjauan", "Diterima", "Perlu Perbaikan"]),
    pembinaNote: z.string().trim().max(1e3).optional()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Status tinjauan laporan tidak valid." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readOsisActivityReports();
  const idx = current.findIndex((item) => item.id === targetId);
  if (idx < 0) {
    res.status(404).json({ error: "NOT_FOUND", message: "Laporan kegiatan OSIS tidak ditemukan." });
    return;
  }
  const updated = {
    ...current[idx],
    status: parsed.data.status,
    pembinaNote: parsed.data.pembinaNote?.trim() || "",
    reviewedByName: user.fullName || "Pembina OSIS",
    reviewedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const next = [...current];
  next[idx] = updated;
  await writeOsisActivityReports(next, user.email);
  res.json({ data: updated, message: "Status dan catatan pembina berhasil disimpan." });
});
app.delete("/api/osis/reports/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat menghapus laporan kegiatan."
    });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readOsisActivityReports();
  if (!current.some((item) => item.id === targetId)) {
    res.status(404).json({ error: "NOT_FOUND", message: "Laporan kegiatan OSIS tidak ditemukan." });
    return;
  }
  await writeOsisActivityReports(current.filter((item) => item.id !== targetId), user.email);
  res.json({ message: "Laporan kegiatan OSIS berhasil dihapus." });
});
var osisInfoMemoryFallback = { items: [] };
async function readOsisInfoDocs() {
  const admin = createSupabaseAdminClient();
  if (!admin) return osisInfoMemoryFallback.items;
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "osis_pembina_info").maybeSingle();
    const raw = data?.state_json?.items;
    const list = Array.isArray(raw) ? raw : osisInfoMemoryFallback.items;
    osisInfoMemoryFallback.items = list;
    return list;
  } catch {
    return osisInfoMemoryFallback.items;
  }
}
async function writeOsisInfoDocs(items, actorEmail) {
  const trimmed = items.slice(0, 60);
  osisInfoMemoryFallback.items = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: "osis_pembina_info",
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `OSISI-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
app.get("/api/osis/info", async (_req, res) => {
  const items = await readOsisInfoDocs();
  res.json({
    data: items.map((item) => ({
      id: item.id,
      docType: item.docType,
      title: item.title,
      academicYear: item.academicYear,
      content: item.content,
      publishedByName: item.publishedByName,
      publishedAt: item.publishedAt
    }))
  });
});
app.post("/api/osis/info", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat mengirim informasi ke Ruang Murid."
    });
    return;
  }
  const schema = z.object({
    docType: z.enum(["panduan_pemilihan", "agenda_tahunan"]),
    title: z.string().trim().min(3, "Judul dokumen minimal 3 huruf.").max(200),
    academicYear: z.string().trim().min(4).max(30),
    content: z.string().trim().min(20, "Isi panduan/agenda minimal 20 karakter.").max(3e4)
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data panduan atau agenda belum lengkap."
    });
    return;
  }
  const doc = {
    id: `osis-info-${parsed.data.docType}-${Date.now()}`,
    docType: parsed.data.docType,
    title: parsed.data.title,
    academicYear: parsed.data.academicYear,
    content: parsed.data.content,
    publishedByName: user.fullName || "Pembina OSIS",
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readOsisInfoDocs();
  const filtered = current.filter(
    (item) => !(item.docType === doc.docType && item.academicYear === doc.academicYear)
  );
  const persisted = await writeOsisInfoDocs([doc, ...filtered], user.email);
  res.status(201).json({
    data: {
      id: doc.id,
      docType: doc.docType,
      title: doc.title,
      academicYear: doc.academicYear,
      content: doc.content,
      publishedByName: doc.publishedByName,
      publishedAt: doc.publishedAt
    },
    persisted,
    message: persisted ? `"${doc.title}" berhasil dikirim ke Ruang Murid (Ruang OSIS).` : `"${doc.title}" tersimpan sementara di server. Pastikan Supabase terhubung untuk penyimpanan permanen.`
  });
});
app.delete("/api/osis/info/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina OSIS atau Staf Sekolah yang dapat menghapus informasi OSIS."
    });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readOsisInfoDocs();
  if (!current.some((item) => item.id === targetId)) {
    res.status(404).json({ error: "NOT_FOUND", message: "Informasi OSIS tidak ditemukan." });
    return;
  }
  await writeOsisInfoDocs(current.filter((item) => item.id !== targetId), user.email);
  res.json({ message: "Informasi OSIS berhasil dihapus dari Ruang Murid." });
});
var VALID_EKSKUL_UNITS = ["UKS", "PMR", "Rohis", "Pramuka"];
var ekskulInfoMemoryFallback = { items: [] };
async function readEkskulInfoDocs() {
  const admin = createSupabaseAdminClient();
  if (!admin) return ekskulInfoMemoryFallback.items;
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "ekskul_pembina_info").maybeSingle();
    const raw = data?.state_json?.items;
    const list = Array.isArray(raw) ? raw : ekskulInfoMemoryFallback.items;
    ekskulInfoMemoryFallback.items = list;
    return list;
  } catch {
    return ekskulInfoMemoryFallback.items;
  }
}
async function writeEkskulInfoDocs(items, actorEmail) {
  const trimmed = items.slice(0, 120);
  ekskulInfoMemoryFallback.items = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: "ekskul_pembina_info",
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `EKSI-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
app.get("/api/ekskul/info", async (req, res) => {
  const unitParam = String(req.query.unit || "").trim();
  const items = await readEkskulInfoDocs();
  const filtered = VALID_EKSKUL_UNITS.includes(unitParam) ? items.filter((item) => item.unit === unitParam) : items;
  res.json({
    data: filtered.map((item) => ({
      id: item.id,
      unit: item.unit,
      docType: item.docType,
      title: item.title,
      academicYear: item.academicYear,
      content: item.content,
      publishedByName: item.publishedByName,
      publishedAt: item.publishedAt
    }))
  });
});
app.post("/api/ekskul/info", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Ekstrakurikuler atau Staf Sekolah yang dapat mengirim informasi ke Ruang Murid."
    });
    return;
  }
  const schema = z.object({
    unit: z.enum(["UKS", "PMR", "Rohis", "Pramuka"]),
    docType: z.enum(["program_kerja", "rab"]),
    title: z.string().trim().min(3, "Judul dokumen minimal 3 huruf.").max(200),
    academicYear: z.string().trim().min(4).max(30),
    content: z.string().trim().min(20, "Isi Program Kerja / RAB minimal 20 karakter.").max(3e4)
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data Program Kerja atau RAB belum lengkap."
    });
    return;
  }
  const doc = {
    id: `ekskul-info-${parsed.data.unit.toLowerCase()}-${parsed.data.docType}-${Date.now()}`,
    unit: parsed.data.unit,
    docType: parsed.data.docType,
    title: parsed.data.title,
    academicYear: parsed.data.academicYear,
    content: parsed.data.content,
    publishedByName: user.fullName || `Pembina ${parsed.data.unit}`,
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readEkskulInfoDocs();
  const filtered = current.filter(
    (item) => !(item.unit === doc.unit && item.docType === doc.docType && item.academicYear === doc.academicYear)
  );
  const persisted = await writeEkskulInfoDocs([doc, ...filtered], user.email);
  res.status(201).json({
    data: {
      id: doc.id,
      unit: doc.unit,
      docType: doc.docType,
      title: doc.title,
      academicYear: doc.academicYear,
      content: doc.content,
      publishedByName: doc.publishedByName,
      publishedAt: doc.publishedAt
    },
    persisted,
    message: persisted ? `"${doc.title}" berhasil dikirim ke Ruang Murid (Ekstrakurikuler ${doc.unit}).` : `"${doc.title}" tersimpan sementara di server. Pastikan Supabase terhubung untuk penyimpanan permanen.`
  });
});
app.delete("/api/ekskul/info/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Ekstrakurikuler atau Staf Sekolah yang dapat menghapus informasi ini."
    });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readEkskulInfoDocs();
  if (!current.some((item) => item.id === targetId)) {
    res.status(404).json({ error: "NOT_FOUND", message: "Informasi ekstrakurikuler tidak ditemukan." });
    return;
  }
  await writeEkskulInfoDocs(current.filter((item) => item.id !== targetId), user.email);
  res.json({ message: "Informasi ekstrakurikuler berhasil dihapus dari Ruang Murid." });
});
var DEFAULT_ROHIS_CONFIG = {
  mainAdvisorName: "Belum dipilih",
  mainAdvisorNip: "",
  mainAdvisorSignatureDataUrl: null,
  updatedAt: (/* @__PURE__ */ new Date(0)).toISOString()
};
var rohisWorkspaceMemory = {
  config: { ...DEFAULT_ROHIS_CONFIG },
  assignments: [],
  reports: [],
  mentorSubmissions: []
};
async function readRohisWorkspace() {
  const admin = createSupabaseAdminClient();
  if (!admin) return rohisWorkspaceMemory;
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "rohis_tadarus_workspace").maybeSingle();
    const raw = data?.state_json || null;
    if (raw) {
      rohisWorkspaceMemory.config = raw.config && typeof raw.config === "object" ? {
        mainAdvisorName: String(raw.config.mainAdvisorName || DEFAULT_ROHIS_CONFIG.mainAdvisorName),
        mainAdvisorNip: String(raw.config.mainAdvisorNip || ""),
        mainAdvisorSignatureDataUrl: typeof raw.config.mainAdvisorSignatureDataUrl === "string" ? raw.config.mainAdvisorSignatureDataUrl : null,
        updatedByEmail: raw.config.updatedByEmail,
        updatedAt: String(raw.config.updatedAt || (/* @__PURE__ */ new Date()).toISOString())
      } : { ...DEFAULT_ROHIS_CONFIG };
      rohisWorkspaceMemory.assignments = Array.isArray(raw.assignments) ? raw.assignments : [];
      rohisWorkspaceMemory.reports = Array.isArray(raw.reports) ? raw.reports : [];
      rohisWorkspaceMemory.mentorSubmissions = Array.isArray(raw.mentorSubmissions) ? raw.mentorSubmissions : [];
    }
    return rohisWorkspaceMemory;
  } catch {
    return rohisWorkspaceMemory;
  }
}
async function writeRohisWorkspace(next, actorEmail) {
  const sanitized = {
    config: next.config,
    assignments: next.assignments.slice(0, 120),
    reports: next.reports.slice(0, 400),
    mentorSubmissions: (next.mentorSubmissions || []).slice(0, 200)
  };
  rohisWorkspaceMemory.config = sanitized.config;
  rohisWorkspaceMemory.assignments = sanitized.assignments;
  rohisWorkspaceMemory.reports = sanitized.reports;
  rohisWorkspaceMemory.mentorSubmissions = sanitized.mentorSubmissions;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: "rohis_tadarus_workspace",
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `ROHIS-${Date.now()}`,
        state_json: { ...sanitized, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
var rohisReportRateBuckets = /* @__PURE__ */ new Map();
function checkRohisReportRateLimit(ip) {
  const now = Date.now();
  const windowMs = 6e4;
  const maxPerWindow = 20;
  const list = (rohisReportRateBuckets.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= maxPerWindow) return false;
  list.push(now);
  rohisReportRateBuckets.set(ip, list);
  return true;
}
app.get("/api/rohis/students-by-class", async (req, res) => {
  const className = String(req.query.className || "").trim();
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.json({ data: [], availableClasses: [], connected: false });
    return;
  }
  try {
    const allRows = [];
    const pageSize = 1e3;
    for (let from = 0; from < 6e3; from += pageSize) {
      const { data, error } = await admin.from("students").select("id, full_name, class_name").is("deleted_at", null).order("class_name").order("full_name").range(from, from + pageSize - 1);
      if (error) {
        res.status(500).json({ error: "DB_ERROR", message: error.message });
        return;
      }
      const batch = data || [];
      allRows.push(...batch);
      if (batch.length < pageSize) break;
    }
    const classSet = /* @__PURE__ */ new Map();
    for (const r of allRows) {
      const key = canonicalClassKey(r.class_name);
      if (key && !classSet.has(key)) classSet.set(key, r.class_name);
    }
    const availableClasses = Array.from(classSet.values()).sort((a, b) => compareClassNames(a, b));
    const filtered = className ? allRows.filter((r) => canonicalClassKey(r.class_name) === canonicalClassKey(className)) : allRows;
    filtered.sort((a, b) => a.full_name.localeCompare(b.full_name, "id"));
    res.json({
      connected: true,
      availableClasses,
      data: filtered.map((r) => ({
        id: r.id,
        full_name: r.full_name,
        class_name: r.class_name
      }))
    });
  } catch (err) {
    res.status(500).json({
      error: "DB_ERROR",
      message: err instanceof Error ? err.message : "Gagal memuat daftar siswa kelas."
    });
  }
});
var quranJuzCache = /* @__PURE__ */ new Map();
app.get("/api/rohis/quran/juz/:juz", async (req, res) => {
  const juz = Number(req.params.juz);
  if (!Number.isInteger(juz) || juz < 1 || juz > 30) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Pilih Juz antara 1 sampai 30." });
    return;
  }
  const cached = quranJuzCache.get(juz);
  if (cached) {
    res.json(cached);
    return;
  }
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15e3);
    const [arabResp, idResp] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/juz/${juz}/quran-uthmani`, { signal: controller.signal }),
      fetch(`https://api.alquran.cloud/v1/juz/${juz}/id.indonesian`, { signal: controller.signal })
    ]);
    clearTimeout(timer);
    if (!arabResp.ok || !idResp.ok) {
      res.status(502).json({
        error: "QURAN_UPSTREAM_ERROR",
        message: "Layanan teks Al-Qur'an sedang tidak dapat dijangkau. Silakan coba beberapa saat lagi."
      });
      return;
    }
    const arabJson = await arabResp.json();
    const idJson = await idResp.json();
    const transMap = /* @__PURE__ */ new Map();
    for (const a of idJson.data?.ayahs || []) {
      transMap.set(a.number, a.text);
    }
    const ayahs = (arabJson.data?.ayahs || []).map((a) => ({
      number: a.number,
      surahNumber: a.surah.number,
      surahName: a.surah.englishName,
      surahArabicName: a.surah.name,
      numberInSurah: a.numberInSurah,
      page: a.page,
      arab: a.text,
      translation: transMap.get(a.number) || ""
    }));
    const payload = {
      juz,
      ayahs,
      source: "Al-Qur'an Cloud (Utsmani & Terjemah Bahasa Indonesia)",
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    quranJuzCache.set(juz, payload);
    res.json(payload);
  } catch {
    res.status(502).json({
      error: "QURAN_FETCH_FAILED",
      message: "Gagal memuat teks Al-Qur'an dari internet. Pastikan koneksi internet aktif lalu coba lagi."
    });
  }
});
app.get("/api/rohis/config", async (_req, res) => {
  const ws = await readRohisWorkspace();
  res.json({ data: ws.config });
});
function formatRohisAnnouncementBody(item) {
  const reading = item.surahName && item.ayatStart && item.ayatEnd ? `Juz ${item.juz} \xB7 QS. ${item.surahName} Ayat ${item.ayatStart}\u2013${item.ayatEnd}` : `Juz ${item.juz}`;
  const lines = [
    `Informasi Tugas Tadarus Al-Qur'an (Ekstrakurikuler Rohis)`,
    `Kelompok: ${item.groupName}`,
    `Kelas Sasaran: ${item.targetClass && item.targetClass !== "Semua Kelas" ? `Kelas ${item.targetClass}` : "Semua Kelas"}`,
    `Bacaan: ${reading}`,
    `Guru Pendamping: ${item.reportToTeacherName}`,
    `Jadwal Kegiatan: ${item.dueDate}`
  ];
  if (item.notes) {
    lines.push(`Arahan: ${item.notes}`);
  }
  lines.push("Silakan buka Ruang Murid \u2192 Ekstrakurikuler \u2192 Rohis untuk membaca Al-Qur'an dan mengirim laporan ke Guru Pendamping.");
  return lines.join("\n");
}
app.post("/api/rohis/config", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menetapkan Pembina Utama Rohis."
    });
    return;
  }
  const schema = z.object({
    mainAdvisorName: z.string().trim().min(2, "Pilih nama Pembina Utama Rohis.").max(140),
    mainAdvisorNip: z.string().trim().max(40).optional().default(""),
    mainAdvisorSignatureDataUrl: z.string().max(3e5).optional().nullable()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const ws = await readRohisWorkspace();
  const hasSigField = Object.prototype.hasOwnProperty.call(req.body || {}, "mainAdvisorSignatureDataUrl");
  const safeSig = hasSigField ? parsed.data.mainAdvisorSignatureDataUrl && /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(parsed.data.mainAdvisorSignatureDataUrl) ? parsed.data.mainAdvisorSignatureDataUrl : null : ws.config.mainAdvisorSignatureDataUrl ?? null;
  const nextConfig = {
    mainAdvisorName: parsed.data.mainAdvisorName,
    mainAdvisorNip: parsed.data.mainAdvisorNip || "",
    mainAdvisorSignatureDataUrl: safeSig,
    updatedByEmail: user.email,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const persisted = await writeRohisWorkspace({ ...ws, config: nextConfig }, user.email);
  res.json({
    data: nextConfig,
    persisted,
    message: `Pembina Utama Rohis disimpan: ${nextConfig.mainAdvisorName}.`
  });
});
app.get("/api/rohis/assignments", async (_req, res) => {
  const ws = await readRohisWorkspace();
  res.json({
    data: ws.assignments,
    config: ws.config
  });
});
app.post("/api/rohis/assignments", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat mengirim tugas tadarus ke Ruang Murid."
    });
    return;
  }
  const schema = z.object({
    title: z.string().trim().min(3, "Judul tugas minimal 3 huruf.").max(180),
    groupName: z.string().trim().min(2, "Nama kelompok wajib diisi (pilih 1\u201330 atau ketik nama bunga).").max(80),
    targetClass: z.string().trim().max(24).optional().default(""),
    juz: z.number().int().min(1).max(30),
    surahNumber: z.number().int().min(1).max(114).optional().nullable(),
    surahName: z.string().trim().max(80).optional().nullable(),
    ayatStart: z.number().int().min(1).max(286).optional().nullable(),
    ayatEnd: z.number().int().min(1).max(286).optional().nullable(),
    dueDate: z.string().trim().min(4).max(20),
    reportToTeacherName: z.string().trim().min(2, "Pilih nama Guru Pendamping.").max(140),
    reportToTeacherNip: z.string().trim().max(40).optional().default(""),
    notes: z.string().trim().max(1500).optional().default("")
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const ws = await readRohisWorkspace();
  const normalizedClass = parsed.data.targetClass && parsed.data.targetClass !== "Semua Kelas" ? parsed.data.targetClass : "";
  const item = {
    id: `rohis-tugas-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: parsed.data.title,
    groupName: parsed.data.groupName,
    targetClass: normalizedClass,
    juz: parsed.data.juz,
    surahNumber: parsed.data.surahNumber ?? null,
    surahName: parsed.data.surahName || null,
    ayatStart: parsed.data.ayatStart ?? null,
    ayatEnd: parsed.data.ayatEnd ?? null,
    dueDate: parsed.data.dueDate,
    reportToTeacherName: parsed.data.reportToTeacherName,
    reportToTeacherNip: parsed.data.reportToTeacherNip || "",
    notes: parsed.data.notes || "",
    announcementId: null,
    publishedByName: user.fullName || parsed.data.reportToTeacherName,
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  let linkedToAnnouncementTable = false;
  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const todayStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      const { data: annData, error: annError } = await admin.from("school_announcements").insert({
        title: `[Rohis] ${item.title} (${item.groupName})`.slice(0, 160),
        body: formatRohisAnnouncementBody(item).slice(0, 2e3),
        category: "Tugas",
        audience: "semua",
        target_class: normalizedClass || null,
        is_pinned: false,
        expires_at: /^\d{4}-\d{2}-\d{2}$/.test(item.dueDate) && item.dueDate >= todayStr ? item.dueDate : null,
        created_by: user.id,
        created_by_name: user.fullName || item.reportToTeacherName
      }).select("id").single();
      if (!annError && annData?.id) {
        item.announcementId = String(annData.id);
        linkedToAnnouncementTable = true;
      }
    } catch {
    }
  }
  const persisted = await writeRohisWorkspace(
    { ...ws, assignments: [item, ...ws.assignments] },
    user.email
  );
  await upsertGuruAnnouncement(
    buildRohisTeacherAnnouncement(item),
    user.email
  );
  res.status(201).json({
    data: item,
    persisted,
    linkedToAnnouncementTable,
    message: `Tugas ${item.groupName} (Juz ${item.juz}) dipublikasikan ke Ruang Murid, Pengumuman Sekolah (${normalizedClass ? `Kelas ${normalizedClass}` : "Semua Kelas"}), dan otomatis dikirim ke Pengumuman Ruang Guru untuk ${item.reportToTeacherName}.`
  });
});
app.delete("/api/rohis/assignments/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menghapus tugas ini."
    });
    return;
  }
  const id = String(req.params.id || "").trim();
  const ws = await readRohisWorkspace();
  const target = ws.assignments.find((a) => a.id === id);
  if (!target) {
    res.status(404).json({ error: "NOT_FOUND", message: "Tugas tadarus tidak ditemukan." });
    return;
  }
  if (target.announcementId) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      try {
        await admin.from("school_announcements").delete().eq("id", target.announcementId);
      } catch {
      }
    }
  }
  await writeRohisWorkspace(
    { ...ws, assignments: ws.assignments.filter((a) => a.id !== id) },
    user.email
  );
  await deleteGuruAnnouncementByRef(`rohis-tugas:${id}`, user.email);
  res.json({ message: "Tugas tadarus dan pengumuman terkait berhasil dihapus." });
});
var GURU_SOURCE_LABELS = {
  waka: "Wakil Kepala Sekolah",
  kepsek_rapat: "Kepala Sekolah & Rapat",
  kepanitiaan_ujian: "Kepanitiaan Ujian",
  osn: "Pembinaan OSN",
  osis: "Ruang OSIS",
  ekskul: "Ekstrakurikuler"
};
var guruAnnouncementsMemory = [];
async function readGuruAnnouncements() {
  const admin = createSupabaseAdminClient();
  if (!admin) return guruAnnouncementsMemory;
  try {
    const { data } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "guru_announcements_workspace").maybeSingle();
    const raw = data?.state_json || null;
    if (raw && Array.isArray(raw.items)) {
      guruAnnouncementsMemory = raw.items;
    }
    return guruAnnouncementsMemory;
  } catch {
    return guruAnnouncementsMemory;
  }
}
async function writeGuruAnnouncements(items, actorEmail) {
  const trimmed = items.slice(0, 200);
  guruAnnouncementsMemory = trimmed;
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  try {
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: "guru_announcements_workspace",
        owner_email: actorEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `GANN-${Date.now()}`,
        state_json: { items: trimmed, updatedAt: nowIso },
        updated_by_email: actorEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
function buildRohisTeacherAnnouncement(item) {
  const targetClassLabel = item.targetClass && item.targetClass !== "Semua Kelas" ? `Kelas ${item.targetClass}` : "Semua Kelas";
  const surahText = item.surahName ? `, QS. ${item.surahName}${item.ayatStart && item.ayatEnd ? ` mulai ayat ${item.ayatStart} sampai ${item.ayatEnd}` : ""}` : "";
  const notesText = item.notes ? `
Arahan: ${item.notes}` : "";
  return {
    id: `gann-rohis-${item.id}`,
    sourceUnit: "ekskul",
    sourceLabel: "Ekstrakurikuler (Rohis)",
    title: `Tugas Membimbing Tadarus \u2014 ${item.reportToTeacherName} (${item.groupName})`,
    body: `Guru atas nama ${item.reportToTeacherName} dimohon untuk membimbing siswa untuk tadarus ${targetClassLabel}, ${item.groupName}, Juz ${item.juz}${surahText} (Jadwal: ${item.dueDate}).${notesText}
Silakan pantau laporan siswa di Ruang Guru \u2192 Ekstrakurikuler \u2192 Rohis \u2192 Laporan Guru Pendamping.`,
    targetTeacherName: item.reportToTeacherName,
    isAuto: true,
    priority: "penting",
    linkedRefId: `rohis-tugas:${item.id}`,
    createdByName: item.publishedByName || "Pembina Utama Rohis",
    createdByEmail: item.publishedByEmail,
    createdAt: item.publishedAt || (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function upsertGuruAnnouncement(entry, actorEmail) {
  const current = await readGuruAnnouncements();
  let next;
  if (entry.linkedRefId) {
    const idx = current.findIndex((i) => i.linkedRefId === entry.linkedRefId);
    if (idx >= 0) {
      const updated = {
        ...entry,
        id: current[idx].id,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      next = [...current];
      next[idx] = updated;
      next.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const persisted2 = await writeGuruAnnouncements(next, actorEmail);
      return { item: updated, persisted: persisted2 };
    }
  }
  next = [entry, ...current].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const persisted = await writeGuruAnnouncements(next, actorEmail);
  return { item: entry, persisted };
}
async function deleteGuruAnnouncementByRef(linkedRefId, actorEmail) {
  const current = await readGuruAnnouncements();
  const filtered = current.filter((i) => i.linkedRefId !== linkedRefId);
  if (filtered.length !== current.length) {
    await writeGuruAnnouncements(filtered, actorEmail);
  }
}
app.get("/api/guru-announcements", async (_req, res) => {
  const [stored, rohisWs] = await Promise.all([
    readGuruAnnouncements(),
    readRohisWorkspace()
  ]);
  const existingRefs = new Set(stored.map((s) => s.linkedRefId).filter(Boolean));
  const missingRohis = rohisWs.assignments.filter((a) => !existingRefs.has(`rohis-tugas:${a.id}`)).map((a) => buildRohisTeacherAnnouncement(a));
  const merged = [...stored, ...missingRohis].sort(
    (a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
  );
  res.json({ data: merged });
});
app.post("/api/guru-announcements", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru, Pembina, Panitia, Waka, atau Kepala Sekolah yang dapat menerbitkan pengumuman Ruang Guru."
    });
    return;
  }
  const schema = z.object({
    sourceUnit: z.enum(["waka", "kepsek_rapat", "kepanitiaan_ujian", "osn", "osis", "ekskul"]),
    sourceLabel: z.string().trim().max(80).optional(),
    title: z.string().trim().min(3, "Judul pengumuman minimal 3 karakter.").max(200),
    body: z.string().trim().min(5, "Isi pengumuman minimal 5 karakter.").max(3e3),
    targetTeacherName: z.string().trim().max(140).optional().nullable(),
    isAuto: z.boolean().optional().default(false),
    priority: z.enum(["normal", "penting"]).optional().default("normal"),
    linkedRefId: z.string().trim().max(160).optional().nullable()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const entry = {
    id: `gann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    sourceUnit: parsed.data.sourceUnit,
    sourceLabel: parsed.data.sourceLabel || GURU_SOURCE_LABELS[parsed.data.sourceUnit],
    title: parsed.data.title,
    body: parsed.data.body,
    targetTeacherName: parsed.data.targetTeacherName || null,
    isAuto: Boolean(parsed.data.isAuto),
    priority: parsed.data.priority,
    linkedRefId: parsed.data.linkedRefId || null,
    createdByName: user.fullName || user.email,
    createdByEmail: user.email,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const { item, persisted } = await upsertGuruAnnouncement(entry, user.email);
  res.status(201).json({
    data: item,
    persisted,
    message: `Pengumuman "${item.title}" berhasil dipublikasikan ke Pengumuman Ruang Guru.`
  });
});
app.delete("/api/guru-announcements/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru atau Staf Sekolah berwenang yang dapat menghapus pengumuman Ruang Guru."
    });
    return;
  }
  const id = String(req.params.id || "").trim();
  const current = await readGuruAnnouncements();
  const target = current.find((i) => i.id === id);
  if (!target) {
    res.status(404).json({ error: "NOT_FOUND", message: "Pengumuman tidak ditemukan." });
    return;
  }
  await writeGuruAnnouncements(
    current.filter((i) => i.id !== id),
    user.email
  );
  res.json({ message: "Pengumuman Ruang Guru berhasil dihapus." });
});
app.get("/api/rohis/reports", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat melihat rekap laporan siswa."
    });
    return;
  }
  const ws = await readRohisWorkspace();
  const dateFilter = String(req.query.date || "").trim();
  const filtered = dateFilter ? ws.reports.filter((r) => r.activityDate === dateFilter) : ws.reports;
  res.json({
    data: filtered,
    config: ws.config
  });
});
app.post("/api/rohis/reports", async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || "unknown");
  if (!checkRohisReportRateLimit(clientIp)) {
    res.status(429).json({
      error: "RATE_LIMITED",
      message: "Terlalu banyak pengiriman laporan dari perangkat ini. Tunggu sebentar lalu coba lagi."
    });
    return;
  }
  const schema = z.object({
    assignmentId: z.string().trim().max(120).optional().nullable(),
    groupName: z.string().trim().min(2, "Kelompok wajib diisi.").max(80),
    className: z.string().trim().min(1, "Kelas wajib dipilih.").max(20),
    studentId: z.string().trim().max(120).optional().nullable(),
    studentName: z.string().trim().min(2, "Nama siswa wajib dipilih atau diisi.").max(140),
    activityDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid."),
    juz: z.number().int().min(1).max(30),
    surahNumber: z.number().int().min(1).max(114),
    surahName: z.string().trim().min(2).max(80),
    ayatStart: z.number().int().min(1).max(286),
    ayatEnd: z.number().int().min(1).max(286),
    reportToTeacherName: z.string().trim().min(2, "Pilih nama guru penerima laporan.").max(140),
    reportToTeacherNip: z.string().trim().max(40).optional().default(""),
    notes: z.string().trim().max(1e3).optional().default(""),
    photoDataUrl: z.string().max(7e5, "Ukuran foto terlalu besar, kompres otomatis lalu ulangi.").optional().nullable(),
    studentSignatureDataUrl: z.string().max(3e5, "Ukuran gambar tanda tangan siswa terlalu besar.").optional().nullable()
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  if (parsed.data.ayatEnd < parsed.data.ayatStart) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: "Ayat selesai harus sama atau lebih besar dari ayat mulai."
    });
    return;
  }
  const safePhoto = parsed.data.photoDataUrl && /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(parsed.data.photoDataUrl) ? parsed.data.photoDataUrl : null;
  const safeStudentSignature = parsed.data.studentSignatureDataUrl && /^data:image\/(jpeg|jpg|png|webp);base64,/i.test(parsed.data.studentSignatureDataUrl) ? parsed.data.studentSignatureDataUrl : null;
  const ws = await readRohisWorkspace();
  const report = {
    id: `rohis-lap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    assignmentId: parsed.data.assignmentId || null,
    groupName: parsed.data.groupName,
    className: parsed.data.className,
    studentId: parsed.data.studentId || null,
    studentName: parsed.data.studentName,
    activityDate: parsed.data.activityDate,
    juz: parsed.data.juz,
    surahNumber: parsed.data.surahNumber,
    surahName: parsed.data.surahName,
    ayatStart: parsed.data.ayatStart,
    ayatEnd: parsed.data.ayatEnd,
    reportToTeacherName: parsed.data.reportToTeacherName,
    reportToTeacherNip: parsed.data.reportToTeacherNip || "",
    mainAdvisorName: ws.config.mainAdvisorName,
    mainAdvisorNip: ws.config.mainAdvisorNip,
    notes: parsed.data.notes || "",
    photoDataUrl: safePhoto,
    studentSignatureDataUrl: safeStudentSignature,
    status: "Menunggu Verifikasi",
    submittedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const persisted = await writeRohisWorkspace(
    { ...ws, reports: [report, ...ws.reports] },
    void 0
  );
  res.status(201).json({
    data: report,
    persisted,
    message: `Laporan tadarus ${report.studentName} (${report.groupName}) berhasil dikirim ke Guru Pendamping ${report.reportToTeacherName}.`
  });
});
app.patch("/api/rohis/reports/:id/status", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat memverifikasi laporan."
    });
    return;
  }
  const schema = z.object({
    status: z.enum(["Menunggu Verifikasi", "Diterima", "Perlu Perbaikan"]),
    reviewerNote: z.string().trim().max(500).optional().default("")
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const id = String(req.params.id || "").trim();
  const ws = await readRohisWorkspace();
  const idx = ws.reports.findIndex((r) => r.id === id);
  if (idx < 0) {
    res.status(404).json({ error: "NOT_FOUND", message: "Laporan tadarus tidak ditemukan." });
    return;
  }
  const updated = {
    ...ws.reports[idx],
    status: parsed.data.status,
    reviewerNote: parsed.data.reviewerNote || "",
    reviewedByName: user.fullName || user.email,
    reviewedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const nextReports = [...ws.reports];
  nextReports[idx] = updated;
  await writeRohisWorkspace({ ...ws, reports: nextReports }, user.email);
  res.json({ data: updated, message: `Status laporan ${updated.studentName} diperbarui menjadi "${updated.status}".` });
});
app.delete("/api/rohis/reports/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menghapus laporan ini."
    });
    return;
  }
  const id = String(req.params.id || "").trim();
  const ws = await readRohisWorkspace();
  if (!ws.reports.some((r) => r.id === id)) {
    res.status(404).json({ error: "NOT_FOUND", message: "Laporan tadarus tidak ditemukan." });
    return;
  }
  await writeRohisWorkspace(
    { ...ws, reports: ws.reports.filter((r) => r.id !== id) },
    user.email
  );
  res.json({ message: "Laporan tadarus berhasil dihapus." });
});
app.get("/api/rohis/mentor-submissions", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat membuka rekap Guru Pendamping."
    });
    return;
  }
  const ws = await readRohisWorkspace();
  const dateFilter = String(req.query.date || "").trim();
  const list = dateFilter ? (ws.mentorSubmissions || []).filter((m) => m.activityDate === dateFilter) : ws.mentorSubmissions || [];
  res.json({
    data: list,
    config: ws.config
  });
});
app.post("/api/rohis/mentor-submissions", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pendamping Rohis atau Staf Sekolah yang dapat mengirim laporan ke Pembina Utama."
    });
    return;
  }
  const schema = z.object({
    activityDate: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid."),
    mentorTeacherName: z.string().trim().min(2, "Pilih nama Guru Pendamping.").max(140),
    mentorTeacherNip: z.string().trim().max(40).optional().default(""),
    mentorSignatureDataUrl: z.string().min(20, "Tanda tangan Guru Pendamping wajib dibubuhkan sebelum mengirim ke Pembina Utama.").max(3e5, "Ukuran gambar tanda tangan terlalu besar."),
    notes: z.string().trim().max(1e3).optional().default(""),
    reportIds: z.array(z.string().trim().min(1)).min(1, "Belum ada laporan siswa untuk dikirim ke Pembina Utama.")
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  if (!/^data:image\/(png|jpeg|jpg|webp);base64,/i.test(parsed.data.mentorSignatureDataUrl)) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Format tanda tangan tidak valid." });
    return;
  }
  const ws = await readRohisWorkspace();
  const idSet = new Set(parsed.data.reportIds);
  const matchedReports = ws.reports.filter(
    (r) => idSet.has(r.id) && r.activityDate === parsed.data.activityDate && r.reportToTeacherName === parsed.data.mentorTeacherName
  );
  if (matchedReports.length === 0) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: "Tidak ditemukan laporan siswa untuk Guru Pendamping dan tanggal yang dipilih."
    });
    return;
  }
  const uniqueGroups = Array.from(new Set(matchedReports.map((r) => r.groupName)));
  const existingIdx = (ws.mentorSubmissions || []).findIndex(
    (m) => m.activityDate === parsed.data.activityDate && m.mentorTeacherName === parsed.data.mentorTeacherName
  );
  const submission = {
    id: existingIdx >= 0 ? ws.mentorSubmissions[existingIdx].id : `rohis-gp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    activityDate: parsed.data.activityDate,
    mentorTeacherName: parsed.data.mentorTeacherName,
    mentorTeacherNip: parsed.data.mentorTeacherNip || "",
    mentorSignatureDataUrl: parsed.data.mentorSignatureDataUrl,
    notes: parsed.data.notes || "",
    reportIds: matchedReports.map((r) => r.id),
    groupNames: uniqueGroups,
    totalStudents: matchedReports.length,
    submittedByEmail: user.email,
    submittedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const nextSubmissions = [...ws.mentorSubmissions || []];
  if (existingIdx >= 0) {
    nextSubmissions[existingIdx] = submission;
  } else {
    nextSubmissions.unshift(submission);
  }
  const persisted = await writeRohisWorkspace(
    { ...ws, mentorSubmissions: nextSubmissions },
    user.email
  );
  res.status(existingIdx >= 0 ? 200 : 201).json({
    data: submission,
    persisted,
    message: `Laporan bertanda tangan Guru Pendamping (${submission.mentorTeacherName}, ${submission.totalStudents} siswa) berhasil dikirim ke Pembina Utama Rohis.`
  });
});
app.delete("/api/rohis/mentor-submissions/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  if (!canReviewOsisReports(user)) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru Pembina Rohis atau Staf Sekolah yang dapat menghapus kiriman ini."
    });
    return;
  }
  const id = String(req.params.id || "").trim();
  const ws = await readRohisWorkspace();
  if (!(ws.mentorSubmissions || []).some((m) => m.id === id)) {
    res.status(404).json({ error: "NOT_FOUND", message: "Kiriman Guru Pendamping tidak ditemukan." });
    return;
  }
  await writeRohisWorkspace(
    { ...ws, mentorSubmissions: (ws.mentorSubmissions || []).filter((m) => m.id !== id) },
    user.email
  );
  res.json({ message: "Kiriman Guru Pendamping berhasil dihapus dari Rekap Pembina Utama." });
});
app.post("/api/bank-soal/extract", async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || "unknown");
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: "RATE_LIMITED",
      message: "Terlalu banyak permintaan ekstraksi soal dari perangkat ini. Tunggu sekitar 1 menit lalu coba lagi."
    });
    return;
  }
  const schema = z.object({
    mode: z.enum(["text", "url", "photo", "docx"]),
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(["X", "XI", "XII"]).default("X"),
    presetId: z.string().trim().min(2).max(40).default("kuis"),
    presetLabel: z.string().trim().min(2).max(80).default("Kuis"),
    semester: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    rawText: z.string().max(4e4).optional(),
    url: z.string().max(1500).optional(),
    docxBase64: z.string().max(65e5).optional(),
    sourceName: z.string().max(200).optional(),
    extraHint: z.string().max(800).optional(),
    maxQuestions: z.number().int().min(1).max(40).default(25),
    images: z.array(
      z.object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        dataBase64: z.string().min(40).max(7e6)
      })
    ).max(5).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format permintaan ekstraksi soal tidak valid."
    });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const payload = parsed.data;
  let sourceDescription = payload.sourceName || payload.mode;
  let extractedSourceText = "";
  try {
    if (payload.mode === "text") {
      extractedSourceText = (payload.rawText || "").trim();
      if (extractedSourceText.length < 10) {
        res.status(400).json({
          error: "VALIDATION_ERROR",
          message: "Teks soal terlalu pendek. Tempelkan daftar soal atau unggah file Excel/CSV/TXT."
        });
        return;
      }
      sourceDescription = payload.sourceName || "Teks / Impor File Soal";
    } else if (payload.mode === "docx") {
      if (!payload.docxBase64) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Data file Word (.docx) belum terlampir." });
        return;
      }
      extractedSourceText = extractDocxTextFromBase64(payload.docxBase64);
      sourceDescription = payload.sourceName || "Dokumen Microsoft Word (.docx)";
    } else if (payload.mode === "url") {
      if (!payload.url || !payload.url.trim()) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Masukkan alamat link soal (URL) terlebih dahulu." });
        return;
      }
      const fetched = await fetchSafeQuestionUrlText(payload.url);
      extractedSourceText = fetched.text;
      sourceDescription = `${fetched.sourceHint}: ${fetched.finalUrl}`;
    } else if (payload.mode === "photo") {
      if (!payload.images || payload.images.length === 0) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Unggah atau ambil minimal 1 foto lembar soal." });
        return;
      }
      sourceDescription = `${payload.images.length} Foto Lembar Soal`;
    }
  } catch (err) {
    res.status(400).json({
      error: "SOURCE_READ_ERROR",
      message: err instanceof Error ? err.message : "Gagal membaca sumber soal yang dikirim."
    });
    return;
  }
  const outputSchema = {
    type: "object",
    properties: {
      sourceSummary: {
        type: "string",
        description: "Ringkasan singkat (1-2 kalimat) tentang jumlah soal yang terbaca dan apakah kunci/pembahasan dilengkapi otomatis."
      },
      questions: {
        type: "array",
        description: "Daftar butir soal terstruktur lengkap dengan kunci jawaban dan pembahasan.",
        items: {
          type: "object",
          properties: {
            type: { type: "string", enum: ["PG", "Uraian"] },
            difficulty: { type: "string", enum: ["Mudah", "Sedang", "Sulit"] },
            topic: { type: "string", description: "Topik atau indikator materi singkat." },
            questionText: { type: "string", description: "Rumusan lengkap pertanyaan tanpa nomor urut di depan." },
            options: {
              type: "array",
              description: "Wajib 5 opsi (A sampai E) bila type = PG. Kosongkan bila type = Uraian.",
              items: {
                type: "object",
                properties: {
                  key: { type: "string", enum: ["A", "B", "C", "D", "E"] },
                  text: { type: "string" }
                },
                required: ["key", "text"]
              }
            },
            correctAnswer: { type: "string", enum: ["A", "B", "C", "D", "E"], description: "Kunci jawaban PG." },
            explanation: { type: "string", description: "Pembahasan jelas dan ringkas mengapa kunci benar." },
            modelAnswer: { type: "string", description: "Contoh jawaban ideal lengkap untuk soal Uraian." },
            rubric: { type: "string", description: "Rubrik penilaian dan bobot skor untuk soal Uraian." }
          },
          required: ["type", "difficulty", "topic", "questionText"]
        }
      }
    },
    required: ["sourceSummary", "questions"]
  };
  const systemInstruction = "Anda adalah pakar evaluasi pendidikan & penyusun Bank Soal SMA Kurikulum Merdeka (SMAN 2 Buay Bahuga, Way Kanan, Lampung). Gunakan Bahasa Indonesia baku dan akurat. Untuk setiap soal yang diekstrak dari teks, dokumen, tautan web, atau foto: (1) pertahankan angka, satuan, rumus, dan pilihan jawaban aslinya secara presisi; (2) jika kunci jawaban/pembahasan sudah ada pada sumber, verifikasi dan gunakan; (3) jika kunci jawaban atau pembahasan belum ada, SELESAIKAN soal tersebut secara otomatis dan buat kunci jawaban, pembahasan, jawaban ideal (Uraian), serta rubrik penilaian yang tepat; (4) untuk soal PG yang hanya memiliki 4 opsi (A-D), tambahkan 1 pengecoh logis sebagai opsi E agar sesuai standar SMA 5 opsi.";
  const commonGuidelines = `
Konteks Paket Bank Soal Tujuan:
- Mata Pelajaran: ${payload.subjectName}
- Jenjang/Kelas: Kelas ${payload.gradeLevel} (Semester ${payload.semester})
- Jenis Paket: ${payload.presetLabel}
- Batas Maksimal Soal: ${payload.maxQuestions} butir
${payload.extraHint ? `- Catatan Guru: ${payload.extraHint}` : ""}

Aturan Wajib:
1. Hapus nomor urut seperti "1.", "2)", "A." dari awal teks questionText dan teks opsi.
2. Untuk soal Pilihan Ganda (PG), WAJIB sertakan 5 opsi berurutan (A, B, C, D, E), correctAnswer (salah satu A\u2013E), dan explanation (pembahasan langkah demi langkah yang mudah dipahami siswa).
3. Untuk soal Uraian/Esai, WAJIB sertakan modelAnswer (contoh jawaban ideal) dan rubric (kriteria & persentase skor).
4. Jika sumber berupa materi/artikel tanpa daftar soal eksplisit, susun hingga maksimal ${Math.min(10, payload.maxQuestions)} soal bermutu (campuran PG dan Uraian) yang relevan dengan isi link/teks tersebut.
5. Jika ada bagian foto yang sedikit buram, tafsirkan secara wajar dan berikan tanda [periksa ulang guru] hanya pada bagian yang tidak terbaca pasti.
6. Kembalikan JSON valid sesuai skema tanpa teks di luar JSON.`;
  try {
    let aiResult;
    if (payload.mode === "photo" && payload.images) {
      aiResult = await generateMultimodalJsonWithGemini({
        images: payload.images,
        prompt: `Baca seluruh butir soal (cetak maupun tulisan tangan) pada ${payload.images.length} foto berikut, lalu ekstrak menjadi format soal digital siap pakai beserta Kunci Jawaban, Pembahasan, Jawaban Ideal, dan Rubrik secara otomatis.
${commonGuidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: "low"
      });
    } else {
      aiResult = await generateJsonWithGemini({
        prompt: `Sumber: ${sourceDescription}

Isi Teks Sumber:
"""
${extractedSourceText.slice(0, 34e3)}
"""

Tugas: Ekstrak seluruh soal dari teks sumber di atas (atau susun soal jika sumber berupa materi) sekaligus buatkan Kunci Jawaban, Pembahasan, Jawaban Ideal, dan Rubrik secara otomatis.
${commonGuidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: "low"
      });
    }
    const normalized = normalizeExtractedQuestions(
      Array.isArray(aiResult.questions) ? aiResult.questions.slice(0, payload.maxQuestions) : [],
      payload.subjectName,
      payload.semester
    );
    if (normalized.length === 0) {
      res.status(422).json({
        error: "NO_QUESTIONS_FOUND",
        message: "Tidak ada butir soal yang berhasil dikenali dari sumber tersebut. Pastikan teks/foto/link berisi soal yang terbaca jelas."
      });
      return;
    }
    res.json({
      questions: normalized,
      sourceSummary: aiResult.sourceSummary || `Berhasil mengekstrak ${normalized.length} butir soal lengkap dengan kunci jawaban dan pembahasan otomatis.`,
      notice: "Soal, kunci jawaban, dan pembahasan dilengkapi otomatis dengan bantuan AI. Mohon periksa singkat sebelum dipublikasikan ke Ruang Murid."
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memproses ekstraksi soal otomatis.";
    res.status(502).json({ error: "AI_EXTRACT_ERROR", message });
  }
});
var memoryBahanAjarFallback = {
  items: [],
  readings: []
};
async function readPublishedBahanAjar() {
  const cached = getCachedResponse("bahan_ajar_published_internal");
  if (cached) return cached;
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryBahanAjarFallback.items;
  const { data, error } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "bahan_ajar_published").maybeSingle();
  if (error || !data?.state_json) {
    return memoryBahanAjarFallback.items;
  }
  const stateJson = data.state_json;
  const items = Array.isArray(stateJson.items) ? stateJson.items : [];
  setCachedResponse("bahan_ajar_published_internal", items, 1e4);
  return items;
}
async function writePublishedBahanAjar(items, actor) {
  memoryBahanAjarFallback.items = items;
  invalidateCachedResponse("bahan_ajar_published_internal");
  const admin = createSupabaseAdminClient();
  if (!admin) return { persistedRemote: false, errorMessage: "Supabase belum dikonfigurasi." };
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert(
    {
      workspace_key: "bahan_ajar_published",
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `BA-${Date.now()}`,
      state_json: { items, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso
    },
    { onConflict: "workspace_key" }
  );
  if (error) return { persistedRemote: false, errorMessage: error.message };
  return { persistedRemote: true };
}
app.get("/api/bahan-ajar/published", async (req, res) => {
  const subject = String(req.query.subject || "").trim();
  const className = String(req.query.className || "").trim();
  const semester = String(req.query.semester || "").trim();
  let list = await readPublishedBahanAjar();
  if (subject) list = list.filter((p) => p.subjectName === subject);
  if (className && className !== "Semua Kelas") {
    list = list.filter((p) => p.targetClass === "Semua Kelas" || p.targetClass === className);
  }
  if (semester) list = list.filter((p) => p.semester === semester);
  res.json({ data: list });
});
app.post("/api/bahan-ajar/publish", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat mempublikasikan bahan ajar ke Ruang Murid."
    });
    return;
  }
  const schema = z.object({
    item: z.object({
      id: z.string().min(2).max(180),
      subjectName: z.string().min(2).max(120),
      chapterNumber: z.number().int().min(1).max(50).default(1),
      chapterLabel: z.string().min(1).max(80),
      title: z.string().min(3).max(200),
      fase: z.string().min(1).max(40).default("Fase E\u2013F"),
      semester: z.enum(["Ganjil", "Genap"]),
      estimatedMinutes: z.number().int().min(5).max(240).default(30),
      learningObjectives: z.array(z.string().min(2).max(500)).min(1).max(10),
      summary: z.string().min(5).max(2500),
      sections: z.array(
        z.object({
          heading: z.string().min(2).max(200),
          body: z.string().min(5).max(8e3),
          visualKey: z.enum(["wirausaha", "6m", "produksi_k3", "hpp", "pemasaran"]).optional(),
          highlights: z.array(z.string().max(200)).max(12).optional(),
          imageCaption: z.string().max(300).optional()
        })
      ).min(1).max(15),
      keyConcepts: z.array(z.object({ term: z.string().min(1).max(120), definition: z.string().min(2).max(600) })).max(20).default([]),
      workedExample: z.string().max(5e3).optional(),
      reflectionQuestions: z.array(z.string().min(3).max(500)).max(10).default([]),
      practiceTask: z.string().min(3).max(2e3),
      sourceLabel: z.string().max(120).optional(),
      isAiGenerated: z.boolean().optional(),
      bookField: z.enum([
        "Kerajinan",
        "Rekayasa",
        "Budidaya",
        "Pengolahan",
        "Seni Rupa",
        "Seni Musik",
        "Seni Tari",
        "Seni Teater",
        "Bab 1",
        "Bab 2",
        "Bab 3",
        "Bab 4",
        "Bab 5",
        "Bab 6",
        "Bab 7",
        "Bab 8",
        "Bab 9",
        "Bab 10",
        "Tema 1",
        "Tema 2",
        "Tema 3",
        "Topik 1",
        "Topik 2",
        "Topik 3",
        "Topik 4",
        "Topik 5"
      ]).optional(),
      bookGrade: z.enum(["X", "XI", "XII"]).optional(),
      bookTheme: z.string().max(200).optional(),
      bookSubtitle: z.string().max(600).optional(),
      coverKey: z.enum([
        "kerajinan",
        "rekayasa",
        "budidaya",
        "pengolahan",
        "kerajinan_genap",
        "rekayasa_genap",
        "budidaya_genap",
        "pengolahan_genap",
        "kerajinan_xi_ganjil",
        "rekayasa_xi_ganjil",
        "budidaya_xi_ganjil",
        "pengolahan_xi_ganjil",
        "kerajinan_xi_genap",
        "rekayasa_xi_genap",
        "budidaya_xi_genap",
        "pengolahan_xi_genap",
        "kerajinan_xii_ganjil",
        "rekayasa_xii_ganjil",
        "budidaya_xii_ganjil",
        "pengolahan_xii_ganjil",
        "kerajinan_xii_genap",
        "rekayasa_xii_genap",
        "budidaya_xii_genap",
        "pengolahan_xii_genap",
        "seni_rupa_x_ganjil",
        "seni_musik_x_ganjil",
        "seni_tari_x_ganjil",
        "seni_teater_x_ganjil",
        "seni_rupa_x_genap",
        "seni_musik_x_genap",
        "seni_tari_x_genap",
        "seni_teater_x_genap",
        "seni_rupa_xi_ganjil",
        "seni_musik_xi_ganjil",
        "seni_tari_xi_ganjil",
        "seni_teater_xi_ganjil",
        "seni_rupa_xi_genap",
        "seni_musik_xi_genap",
        "seni_tari_xi_genap",
        "seni_teater_xi_genap",
        "seni_rupa_xii_ganjil",
        "seni_musik_xii_ganjil",
        "seni_tari_xii_ganjil",
        "seni_teater_xii_ganjil",
        "seni_rupa_xii_genap",
        "seni_musik_xii_genap",
        "seni_tari_xii_genap",
        "seni_teater_xii_genap",
        "ekonomi_x_ganjil_bab1",
        "ekonomi_x_ganjil_bab2",
        "ekonomi_x_ganjil_bab3",
        "ekonomi_x_ganjil_bab4",
        "ekonomi_x_genap_tema1",
        "ekonomi_x_genap_tema2",
        "ekonomi_x_genap_tema3",
        "ekonomi_xi_ganjil_topik1",
        "ekonomi_xi_ganjil_topik2",
        "ekonomi_xi_ganjil_topik3",
        "ekonomi_xi_ganjil_topik4",
        "ekonomi_xi_ganjil_topik5",
        "ekonomi_xi_genap_topik1",
        "ekonomi_xi_genap_topik2",
        "ekonomi_xi_genap_topik3",
        "ekonomi_xii_ganjil_bab1",
        "ekonomi_xii_ganjil_bab2",
        "ekonomi_xii_genap_topik1",
        "ekonomi_xii_genap_topik2",
        "ekonomi_xii_genap_topik3",
        "bindo_x_ganjil_bab1",
        "bindo_x_ganjil_bab2",
        "bindo_x_ganjil_bab3",
        "bindo_x_genap_bab4",
        "bindo_x_genap_bab5",
        "bindo_x_genap_bab6",
        "bindo_x_genap_bab7",
        "bindo_xi_ganjil_bab1",
        "bindo_xi_ganjil_bab2",
        "bindo_xi_ganjil_bab3",
        "bindo_xi_genap_bab4",
        "bindo_xi_genap_bab5",
        "bindo_xi_genap_bab6",
        "bindo_xii_ganjil_bab1",
        "bindo_xii_ganjil_bab2",
        "bindo_xii_ganjil_bab3",
        "bindo_xii_ganjil_rev1",
        "bindo_xii_ganjil_rev2",
        "bindo_xii_genap_bab4",
        "bindo_xii_genap_bab5",
        "bindo_xii_genap_bab6",
        "pai_x_ganjil_bab1",
        "pai_x_ganjil_bab2",
        "pai_x_ganjil_bab3",
        "pai_x_ganjil_bab4",
        "pai_x_ganjil_bab5",
        "pai_x_genap_bab6",
        "pai_x_genap_bab7",
        "pai_x_genap_bab8",
        "pai_x_genap_bab9",
        "pai_x_genap_bab10",
        "pai_xi_ganjil_bab1",
        "pai_xi_ganjil_bab2",
        "pai_xi_ganjil_bab3",
        "pai_xi_ganjil_bab4",
        "pai_xi_ganjil_bab5",
        "pai_xi_genap_bab6",
        "pai_xi_genap_bab7",
        "pai_xi_genap_bab8",
        "pai_xi_genap_bab9",
        "pai_xi_genap_bab10",
        "pai_xii_ganjil_bab1",
        "pai_xii_ganjil_bab2",
        "pai_xii_ganjil_bab3",
        "pai_xii_ganjil_bab4",
        "pai_xii_ganjil_bab5",
        "pai_xii_genap_bab6",
        "pai_xii_genap_bab7",
        "pai_xii_genap_bab8",
        "pai_xii_genap_bab9",
        "pai_xii_genap_bab10",
        "pkn_x_ganjil_bab1",
        "pkn_x_ganjil_bab2",
        "pkn_x_ganjil_bab3",
        "pkn_x_ganjil_bab4",
        "pkn_x_genap_bab1",
        "pkn_x_genap_bab2",
        "pkn_x_genap_bab3",
        "pkn_xi_ganjil_bab1",
        "pkn_xi_ganjil_bab2",
        "pkn_xi_genap_bab1",
        "pkn_xi_genap_bab2",
        "pkn_xi_genap_bab3",
        "pkn_xii_ganjil_bab1",
        "pkn_xii_ganjil_bab2",
        "pkn_xii_ganjil_bab3",
        "pkn_xii_ganjil_bab4",
        "pkn_xii_genap_bab1",
        "pkn_xii_genap_bab2",
        "fisika_x_ganjil_bab1",
        "fisika_x_ganjil_bab2",
        "fisika_x_ganjil_bab3",
        "fisika_x_ganjil_bab4",
        "fisika_x_genap_bab5",
        "fisika_x_genap_bab6",
        "fisika_x_genap_bab7",
        "fisika_x_genap_bab8",
        "fisika_xi_ganjil_bab1",
        "fisika_xi_ganjil_bab2",
        "fisika_xi_ganjil_bab3",
        "fisika_xi_ganjil_bab4",
        "fisika_xi_genap_bab5",
        "fisika_xi_genap_bab6",
        "fisika_xi_genap_bab7",
        "fisika_xii_ganjil_bab1",
        "fisika_xii_ganjil_bab2",
        "fisika_xii_ganjil_bab3",
        "fisika_xii_ganjil_bab4",
        "fisika_xii_ganjil_bab5",
        "fisika_xii_genap_bab6",
        "fisika_xii_genap_bab7",
        "fisika_xii_genap_bab8",
        "fisika_xii_genap_bab9",
        "biologi_x_ganjil_bab1",
        "biologi_x_ganjil_bab2",
        "biologi_x_ganjil_bab3",
        "biologi_x_ganjil_bab4",
        "biologi_x_ganjil_bab5",
        "biologi_x_genap_bab6",
        "biologi_x_genap_bab7",
        "biologi_x_genap_bab8",
        "biologi_x_genap_bab9"
      ]).optional(),
      coverImage: z.string().max(500).optional(),
      sixMData: z.array(
        z.object({
          key: z.enum(["Man", "Money", "Material", "Machine", "Method", "Market"]),
          label: z.string().max(80),
          detail: z.string().max(600)
        })
      ).max(6).optional(),
      productionSteps: z.array(
        z.object({
          step: z.number().int().min(1).max(20),
          title: z.string().max(160),
          detail: z.string().max(600),
          k3Note: z.string().max(400)
        })
      ).max(12).optional(),
      packagingLevels: z.object({
        primer: z.string().max(400),
        sekunder: z.string().max(400),
        tersier: z.string().max(400),
        labelInfo: z.string().max(400)
      }).optional(),
      hppData: z.object({
        unitLabel: z.string().max(80),
        batchSize: z.number().int().min(1).max(1e4),
        fixedCost: z.number().min(0).max(1e9),
        variableCostPerUnit: z.number().min(0).max(1e8),
        marginPerUnit: z.number().min(0).max(1e8),
        breakdown: z.array(
          z.object({
            item: z.string().max(200),
            amount: z.number().min(0).max(1e9),
            category: z.enum(["Tetap", "Variabel"])
          })
        ).max(20)
      }).optional(),
      marketingData: z.object({
        channels: z.array(z.string().max(400)).max(10),
        evaluation: z.array(
          z.object({
            aspect: z.enum(["Pasar", "Teknis", "Keuangan"]),
            indicator: z.string().max(200),
            target: z.string().max(400)
          })
        ).max(6)
      }).optional(),
      swotData: z.object({
        strength: z.array(z.string().max(400)).max(8),
        weakness: z.array(z.string().max(400)).max(8),
        opportunity: z.array(z.string().max(400)).max(8),
        threat: z.array(z.string().max(400)).max(8)
      }).optional(),
      reportChecklist: z.array(z.string().max(400)).max(12).optional(),
      artCards: z.array(
        z.object({
          badge: z.string().max(40),
          title: z.string().max(120),
          detail: z.string().max(400)
        })
      ).max(6).optional(),
      econDiagram: z.enum([
        "circular_flow",
        "equilibrium",
        "payment_flow",
        "financial_pillars",
        "financial_ecosystem",
        "business_entities",
        "lorenz_gini",
        "growth_development",
        "labor_unemployment",
        "inflation_ihk",
        "monetary_fiscal",
        "international_trade",
        "growth_theories_rostow",
        "trade_policy_bop",
        "trading_accounting_cycle",
        "apbn_apbd_fiscal",
        "intl_coop_fx"
      ]).optional(),
      gradeLevel: z.string().min(1).max(20).default("X"),
      targetClass: z.string().min(1).max(40).default("Semua Kelas"),
      academicYear: z.string().min(4).max(30),
      publishedByName: z.string().min(1).max(150),
      publishedByEmail: z.string().max(180).optional(),
      publishedAt: z.string().optional()
    })
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format bahan ajar tidak valid."
    });
    return;
  }
  const nextItem = {
    ...parsed.data.item,
    publishedByName: parsed.data.item.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readPublishedBahanAjar();
  const updated = [nextItem, ...current.filter((p) => p.id !== nextItem.id)].slice(0, 300);
  const saveResult = await writePublishedBahanAjar(updated, { email: user.email });
  res.status(201).json({
    data: nextItem,
    persistedRemote: saveResult.persistedRemote,
    message: saveResult.persistedRemote ? `Bahan ajar "${nextItem.title}" berhasil dipublikasikan ke Ruang Murid (tersinkron ke Supabase).` : `Bahan ajar "${nextItem.title}" dipublikasikan di server aktif (cadangan sementara: ${saveResult.errorMessage || "OK"}).`
  });
});
app.delete("/api/bahan-ajar/published/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/admin yang dapat menarik publikasi bahan ajar." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readPublishedBahanAjar();
  await writePublishedBahanAjar(
    current.filter((p) => p.id !== targetId),
    { email: user.email }
  );
  res.json({ message: "Publikasi bahan ajar telah ditarik dari Ruang Murid." });
});
app.post("/api/bahan-ajar/submit-read", async (req, res) => {
  const schema = z.object({
    moduleId: z.string().min(1).max(180),
    moduleTitle: z.string().min(2).max(200),
    subjectName: z.string().min(2).max(120),
    semester: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    studentName: z.string().trim().min(2, "Nama lengkap siswa wajib diisi.").max(120),
    className: z.string().trim().min(1, "Kelas wajib dipilih.").max(30),
    nisn: z.string().trim().max(30).optional(),
    reflectionAnswers: z.array(z.string().max(1500)).max(10).default([]),
    practiceResponse: z.string().max(3e3).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data refleksi baca siswa tidak valid."
    });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const record = {
    id: `ba-read-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    ...parsed.data,
    nisn: parsed.data.nisn || void 0,
    submittedAt: nowIso
  };
  memoryBahanAjarFallback.readings = [record, ...memoryBahanAjarFallback.readings].slice(0, 500);
  const admin = createSupabaseAdminClient();
  let persistedRemote = false;
  if (admin) {
    const { data: saved, error } = await admin.from("app_user_documents").insert({
      owner_user_id: null,
      owner_email: PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      doc_type: "bahan_ajar_reading",
      title: `Refleksi ${parsed.data.subjectName} \u2014 ${parsed.data.studentName} (${parsed.data.className})`,
      class_name: parsed.data.className,
      academic_year: SCHOOL_INFO.defaultAcademicYear || "2026/2027",
      content_json: record,
      updated_at: nowIso
    }).select("id").single();
    if (!error && saved?.id) {
      record.id = String(saved.id);
      persistedRemote = true;
    }
  }
  res.status(201).json({
    data: record,
    persistedRemote,
    message: `Terima kasih, ${parsed.data.studentName}! Progres membaca dan jawaban refleksi Anda telah tercatat.`
  });
});
app.get("/api/bahan-ajar/readings", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/admin yang dapat melihat progres baca siswa." });
    return;
  }
  const subject = String(req.query.subject || "").trim();
  const moduleId = String(req.query.moduleId || "").trim();
  const admin = createSupabaseAdminClient();
  let rows = [];
  if (admin) {
    const { data, error } = await admin.from("app_user_documents").select("id, content_json, updated_at").eq("doc_type", "bahan_ajar_reading").order("updated_at", { ascending: false }).limit(300);
    if (!error && Array.isArray(data)) {
      rows = data.map((d) => ({ ...d.content_json || {}, id: d.id }));
    } else {
      rows = memoryBahanAjarFallback.readings;
    }
  } else {
    rows = memoryBahanAjarFallback.readings;
  }
  if (subject) rows = rows.filter((r) => String(r.subjectName || "") === subject);
  if (moduleId) rows = rows.filter((r) => String(r.moduleId || "") === moduleId);
  res.json({ data: rows });
});
app.post("/api/bahan-ajar/extract", async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || "unknown");
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: "RATE_LIMITED",
      message: "Terlalu banyak permintaan pembuatan bahan ajar otomatis. Tunggu sekitar 1 menit lalu coba lagi."
    });
    return;
  }
  const schema = z.object({
    mode: z.enum(["text", "url", "photo", "docx"]),
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(["X", "XI", "XII"]).default("X"),
    semester: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    chapterLabel: z.string().trim().max(80).optional(),
    rawText: z.string().max(4e4).optional(),
    url: z.string().max(1500).optional(),
    docxBase64: z.string().max(65e5).optional(),
    sourceName: z.string().max(200).optional(),
    extraHint: z.string().max(800).optional(),
    images: z.array(
      z.object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        dataBase64: z.string().min(40).max(7e6)
      })
    ).max(5).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format permintaan pembuatan bahan ajar tidak valid."
    });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const payload = parsed.data;
  let sourceDescription = payload.sourceName || "Teks Materi / Impor File";
  let extractedSourceText = "";
  try {
    if (payload.mode === "text") {
      extractedSourceText = (payload.rawText || "").trim();
      if (extractedSourceText.length < 15) {
        res.status(400).json({
          error: "VALIDATION_ERROR",
          message: "Teks bahan ajar terlalu pendek. Tempelkan materi, ringkasan, atau daftar soal terlebih dahulu."
        });
        return;
      }
      sourceDescription = payload.sourceName || "Impor Teks / Spreadsheet";
    } else if (payload.mode === "docx") {
      if (!payload.docxBase64) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Data file Word (.docx) belum terlampir." });
        return;
      }
      extractedSourceText = extractDocxTextFromBase64(payload.docxBase64);
      sourceDescription = payload.sourceName || "Dokumen Word (.docx)";
    } else if (payload.mode === "url") {
      if (!payload.url || !payload.url.trim()) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Masukkan alamat link materi/soal (URL) terlebih dahulu." });
        return;
      }
      const fetched = await fetchSafeQuestionUrlText(payload.url);
      extractedSourceText = fetched.text;
      sourceDescription = `${fetched.sourceHint}: ${fetched.finalUrl}`;
    } else if (payload.mode === "photo") {
      if (!payload.images || payload.images.length === 0) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Unggah atau ambil minimal 1 foto halaman buku/catatan/soal." });
        return;
      }
      sourceDescription = `${payload.images.length} Foto Buku/Catatan/Lembar Soal`;
    }
  } catch (err) {
    res.status(400).json({
      error: "SOURCE_READ_ERROR",
      message: err instanceof Error ? err.message : "Gagal membaca sumber bahan ajar."
    });
    return;
  }
  const outputSchema = {
    type: "object",
    properties: {
      title: { type: "string", description: "Judul modul bahan ajar yang jelas dan menarik bagi siswa SMA." },
      estimatedMinutes: { type: "integer", description: "Estimasi waktu baca siswa dalam menit (15-60)." },
      learningObjectives: {
        type: "array",
        description: "2-4 poin tujuan pembelajaran dengan kata kerja operasional.",
        items: { type: "string" }
      },
      summary: { type: "string", description: "Pengantar atau ringkasan materi (2-4 kalimat) yang ramah dibaca siswa." },
      sections: {
        type: "array",
        description: "3-5 sub-bab uraian materi bacaan terstruktur, jelas, dan edukatif.",
        items: {
          type: "object",
          properties: {
            heading: { type: "string" },
            body: { type: "string" }
          },
          required: ["heading", "body"]
        }
      },
      keyConcepts: {
        type: "array",
        description: "3-5 istilah penting (glosarium) beserta definisi singkat.",
        items: {
          type: "object",
          properties: {
            term: { type: "string" },
            definition: { type: "string" }
          },
          required: ["term", "definition"]
        }
      },
      workedExample: {
        type: "string",
        description: "Satu contoh penerapan, studi kasus, atau pembahasan soal langkah demi langkah."
      },
      reflectionQuestions: {
        type: "array",
        description: "2-3 pertanyaan refleksi / cek pemahaman untuk dijawab siswa setelah membaca.",
        items: { type: "string" }
      },
      practiceTask: {
        type: "string",
        description: "1 tugas mandiri / aktivitas belajar konkret dan terukur bagi siswa."
      }
    },
    required: ["title", "learningObjectives", "summary", "sections", "keyConcepts", "workedExample", "reflectionQuestions", "practiceTask"]
  };
  const systemInstruction = "Anda adalah penyusun Bahan Ajar / Modul Bacaan Siswa SMA Kurikulum Merdeka (SMAN 2 Buay Bahuga, Way Kanan, Lampung). Gunakan Bahasa Indonesia baku namun hangat, mudah dipahami pelajar SMA, sistematis, dan bebas dari fakta fiktif. Jika sumber yang diberikan berupa daftar soal atau foto lembar kerja, rangkumkan konsep inti yang diuji menjadi uraian bahan bacaan lengkap, jelaskan cara penyelesaiannya pada bagian workedExample, dan susun pertanyaan refleksi serta latihan mandiri agar siswa siap belajar dan mengerjakan.";
  const guidelines = `
Konteks Bahan Ajar Tujuan:
- Mata Pelajaran: ${payload.subjectName}
- Jenjang: Kelas ${payload.gradeLevel} (Semester ${payload.semester})
- Label Bab: ${payload.chapterLabel || `Bab Tambahan \xB7 Semester ${payload.semester}`}
${payload.extraHint ? `- Catatan Guru: ${payload.extraHint}` : ""}

Aturan Wajib:
1. Susun seluruh materi menjadi bahan bacaan lengkap siap dibaca siswa di Ruang Murid (bukan sekadar poin-poin singkat).
2. Jika sumber berupa soal/LKS/foto catatan ringkas, kembangkan penjelasan konsep dasarnya secara akurat dan sertakan contoh pembahasan langkah demi langkah pada workedExample.
3. Jangan mengarang kutipan regulasi resmi atau fakta palsu. Jika ada tulisan foto yang buram, tandai singkat [periksa guru].
4. Kembalikan JSON valid sesuai skema.`;
  try {
    let aiResult;
    if (payload.mode === "photo" && payload.images) {
      aiResult = await generateMultimodalJsonWithGemini({
        images: payload.images,
        prompt: `Baca seluruh isi materi, catatan, tabel, atau soal pada ${payload.images.length} foto berikut, lalu olah otomatis menjadi satu modul Bahan Ajar lengkap siap baca bagi siswa.
${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: "low"
      });
    } else {
      aiResult = await generateJsonWithGemini({
        prompt: `Sumber: ${sourceDescription}

Isi Teks Sumber:
"""
${extractedSourceText.slice(0, 34e3)}
"""

Tugas: Olah teks sumber di atas menjadi satu modul Bahan Ajar / Bahan Bacaan Siswa lengkap dan terstruktur.
${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: "low"
      });
    }
    const sections = Array.isArray(aiResult.sections) ? aiResult.sections.filter((s) => s?.heading?.trim() && s?.body?.trim()).slice(0, 10) : [];
    if (!aiResult.title?.trim() || sections.length === 0) {
      res.status(422).json({
        error: "EXTRACT_EMPTY",
        message: "Isi bahan ajar belum berhasil disusun dari sumber tersebut. Pastikan foto/teks/link cukup jelas dan terbaca."
      });
      return;
    }
    const builtModule = {
      id: `ba-imp-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
      subjectName: payload.subjectName,
      chapterNumber: 3,
      chapterLabel: payload.chapterLabel?.trim() || `Materi Tambahan \xB7 Semester ${payload.semester}`,
      title: aiResult.title.trim().slice(0, 180),
      fase: payload.gradeLevel === "X" ? "Fase E" : "Fase F",
      semester: payload.semester,
      estimatedMinutes: Math.max(10, Math.min(120, Number(aiResult.estimatedMinutes) || 30)),
      learningObjectives: (aiResult.learningObjectives || []).map((o) => o.trim()).filter(Boolean).slice(0, 8),
      summary: (aiResult.summary || "").trim(),
      sections: sections.map((s) => ({ heading: s.heading.trim(), body: s.body.trim() })),
      keyConcepts: (aiResult.keyConcepts || []).filter((k) => k?.term?.trim() && k?.definition?.trim()).slice(0, 12),
      workedExample: (aiResult.workedExample || "").trim() || void 0,
      reflectionQuestions: (aiResult.reflectionQuestions || []).map((q) => q.trim()).filter(Boolean).slice(0, 8),
      practiceTask: (aiResult.practiceTask || "Buat ringkasan singkat 1 paragraf mengenai poin utama materi ini di buku catatan Anda.").trim(),
      sourceLabel: payload.mode === "photo" ? "Ekstraksi Foto Otomatis" : payload.mode === "url" ? "Ekstraksi Link Otomatis" : payload.mode === "docx" ? "Impor Word Otomatis" : "Impor File / Teks Otomatis",
      isAiGenerated: true
    };
    res.json({
      module: builtModule,
      notice: "Bahan ajar disusun otomatis dengan bantuan AI. Mohon periksa singkat sebelum dipublikasikan ke Ruang Murid."
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menyusun bahan ajar otomatis.";
    res.status(502).json({ error: "AI_EXTRACT_ERROR", message });
  }
});
var memoryTugasKelompokFallback = {
  items: [],
  submissions: []
};
async function readPublishedTugasKelompok() {
  const cached = getCachedResponse("tugas_kelompok_published_internal");
  if (cached) return cached;
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryTugasKelompokFallback.items;
  const { data, error } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", "tugas_kelompok_published").maybeSingle();
  if (error || !data?.state_json) {
    return memoryTugasKelompokFallback.items;
  }
  const stateJson = data.state_json;
  const items = Array.isArray(stateJson.items) ? stateJson.items : [];
  setCachedResponse("tugas_kelompok_published_internal", items, 1e4);
  return items;
}
async function writePublishedTugasKelompok(items, actor) {
  memoryTugasKelompokFallback.items = items;
  invalidateCachedResponse("tugas_kelompok_published_internal");
  const admin = createSupabaseAdminClient();
  if (!admin) return { persistedRemote: false, errorMessage: "Supabase belum dikonfigurasi." };
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const { error } = await admin.from("curriculum_workspace_state").upsert(
    {
      workspace_key: "tugas_kelompok_published",
      owner_email: actor.email || PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      revision_code: `TK-${Date.now()}`,
      state_json: { items, updatedAt: nowIso },
      updated_by_email: actor.email || null,
      updated_at: nowIso
    },
    { onConflict: "workspace_key" }
  );
  if (error) return { persistedRemote: false, errorMessage: error.message };
  return { persistedRemote: true };
}
function safeOptionalHttpUrl(raw) {
  if (!raw || !raw.trim()) return void 0;
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") return parsed.toString();
    return void 0;
  } catch {
    return void 0;
  }
}
app.get("/api/tugas-kelompok/published", async (req, res) => {
  const subject = String(req.query.subject || "").trim();
  const category = String(req.query.category || "").trim();
  let list = await readPublishedTugasKelompok();
  if (subject) list = list.filter((t) => t.subjectName === subject);
  if (category === "proyek_praktik" || category === "presentasi") {
    list = list.filter((t) => t.category === category);
  }
  res.json({ data: list });
});
app.post("/api/tugas-kelompok/publish", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya Guru, Wali Kelas, Waka, atau Admin sekolah yang dapat mempublikasikan tugas kelompok ke Ruang Murid."
    });
    return;
  }
  const schema = z.object({
    item: z.object({
      id: z.string().min(2).max(180),
      subjectName: z.string().min(2).max(120),
      category: z.enum(["proyek_praktik", "presentasi"]),
      categoryLabel: z.enum(["Tugas Proyek / Praktik", "Tugas Presentasi"]),
      title: z.string().min(3).max(200),
      semester: z.enum(["Ganjil", "Genap"]),
      fase: z.string().min(1).max(40).default("Fase E\u2013F"),
      durationLabel: z.string().min(1).max(80).default("2 Minggu"),
      groupSizeLabel: z.string().min(1).max(50).default("5\u20137 siswa"),
      objective: z.string().min(5).max(1500),
      toolsAndMaterials: z.array(z.string().min(1).max(300)).max(20).default([]),
      steps: z.array(z.string().min(2).max(600)).min(1).max(15),
      roles: z.array(z.object({ role: z.string().min(1).max(100), responsibility: z.string().min(2).max(400) })).max(12).default([]),
      deliverable: z.string().min(3).max(1e3),
      rubric: z.array(z.object({ criterion: z.string().min(1).max(180), weight: z.number().min(1).max(100), indicator: z.string().min(2).max(400) })).max(10).default([]),
      sourceLabel: z.string().max(120).optional(),
      isAiGenerated: z.boolean().optional(),
      gradeLevel: z.string().min(1).max(20).default("X"),
      targetClass: z.string().min(1).max(40).default("Semua Kelas"),
      dueDate: z.string().max(40).optional(),
      academicYear: z.string().min(4).max(30),
      publishedByName: z.string().min(1).max(150),
      publishedByEmail: z.string().max(180).optional(),
      publishedAt: z.string().optional()
    })
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format panduan tugas kelompok tidak valid."
    });
    return;
  }
  const nextItem = {
    ...parsed.data.item,
    publishedByName: parsed.data.item.publishedByName || user.fullName,
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readPublishedTugasKelompok();
  const updated = [nextItem, ...current.filter((p) => p.id !== nextItem.id)].slice(0, 300);
  const saveResult = await writePublishedTugasKelompok(updated, { email: user.email });
  res.status(201).json({
    data: nextItem,
    persistedRemote: saveResult.persistedRemote,
    message: saveResult.persistedRemote ? `${nextItem.categoryLabel} "${nextItem.title}" berhasil dipublikasikan ke Ruang Murid (tersinkron ke Supabase).` : `${nextItem.categoryLabel} "${nextItem.title}" dipublikasikan di server aktif (cadangan sementara: ${saveResult.errorMessage || "OK"}).`
  });
});
app.delete("/api/tugas-kelompok/published/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/admin yang dapat menarik publikasi tugas kelompok." });
    return;
  }
  const targetId = String(req.params.id || "").trim();
  const current = await readPublishedTugasKelompok();
  await writePublishedTugasKelompok(
    current.filter((p) => p.id !== targetId),
    { email: user.email }
  );
  res.json({ message: "Publikasi tugas kelompok telah ditarik dari Ruang Murid." });
});
app.post("/api/tugas-kelompok/submit", async (req, res) => {
  const schema = z.object({
    taskId: z.string().min(1).max(180),
    taskTitle: z.string().min(2).max(200),
    category: z.enum(["proyek_praktik", "presentasi"]),
    categoryLabel: z.string().min(2).max(60),
    subjectName: z.string().min(2).max(120),
    groupName: z.string().trim().min(2, "Nama kelompok wajib diisi.").max(100),
    leaderName: z.string().trim().min(2, "Nama ketua kelompok wajib diisi.").max(120),
    className: z.string().trim().min(1, "Kelas wajib dipilih.").max(30),
    membersText: z.string().trim().min(3, "Daftar anggota kelompok wajib diisi.").max(1200),
    summaryText: z.string().trim().min(5, "Ringkasan hasil kerja kelompok wajib diisi.").max(4e3),
    artifactUrl: z.string().max(1e3).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Data pengumpulan tugas kelompok tidak valid."
    });
    return;
  }
  const cleanUrl = safeOptionalHttpUrl(parsed.data.artifactUrl);
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const record = {
    id: `tk-sub-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    ...parsed.data,
    artifactUrl: cleanUrl,
    submittedAt: nowIso
  };
  memoryTugasKelompokFallback.submissions = [record, ...memoryTugasKelompokFallback.submissions].slice(0, 500);
  const admin = createSupabaseAdminClient();
  let persistedRemote = false;
  if (admin) {
    const { data: saved, error } = await admin.from("app_user_documents").insert({
      owner_user_id: null,
      owner_email: PRIMARY_OWNER_EMAILS[0],
      owner_group: PRIMARY_OWNER_GROUP,
      doc_type: "tugas_kelompok_submission",
      title: `${parsed.data.categoryLabel} ${parsed.data.subjectName} \u2014 ${parsed.data.groupName} (${parsed.data.className})`,
      class_name: parsed.data.className,
      academic_year: SCHOOL_INFO.defaultAcademicYear || "2026/2027",
      content_json: record,
      updated_at: nowIso
    }).select("id").single();
    if (!error && saved?.id) {
      record.id = String(saved.id);
      persistedRemote = true;
    }
  }
  res.status(201).json({
    data: record,
    persistedRemote,
    message: `Laporan ${parsed.data.groupName} (${parsed.data.className}) berhasil dikirim kepada guru mata pelajaran.`
  });
});
app.get("/api/tugas-kelompok/submissions", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru/admin yang dapat melihat hasil pengumpulan tugas kelompok." });
    return;
  }
  const subject = String(req.query.subject || "").trim();
  const category = String(req.query.category || "").trim();
  const admin = createSupabaseAdminClient();
  let rows = [];
  if (admin) {
    const { data, error } = await admin.from("app_user_documents").select("id, content_json, updated_at").eq("doc_type", "tugas_kelompok_submission").order("updated_at", { ascending: false }).limit(300);
    if (!error && Array.isArray(data)) {
      rows = data.map((d) => ({ ...d.content_json || {}, id: d.id }));
    } else {
      rows = memoryTugasKelompokFallback.submissions;
    }
  } else {
    rows = memoryTugasKelompokFallback.submissions;
  }
  if (subject) rows = rows.filter((r) => String(r.subjectName || "") === subject);
  if (category) rows = rows.filter((r) => String(r.category || "") === category);
  res.json({ data: rows });
});
app.post("/api/tugas-kelompok/extract", async (req, res) => {
  const clientIp = String(req.ip || req.socket.remoteAddress || "unknown");
  if (!checkExtractRateLimit(clientIp)) {
    res.status(429).json({
      error: "RATE_LIMITED",
      message: "Terlalu banyak permintaan pembuatan tugas otomatis. Tunggu sekitar 1 menit lalu coba lagi."
    });
    return;
  }
  const schema = z.object({
    mode: z.enum(["text", "url", "photo", "docx"]),
    category: z.enum(["proyek_praktik", "presentasi"]).default("proyek_praktik"),
    subjectName: z.string().trim().min(2).max(120),
    gradeLevel: z.enum(["X", "XI", "XII"]).default("X"),
    semester: z.enum(["Ganjil", "Genap"]).default("Ganjil"),
    rawText: z.string().max(4e4).optional(),
    url: z.string().max(1500).optional(),
    docxBase64: z.string().max(65e5).optional(),
    sourceName: z.string().max(200).optional(),
    extraHint: z.string().max(800).optional(),
    images: z.array(
      z.object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        dataBase64: z.string().min(40).max(7e6)
      })
    ).max(5).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format permintaan tugas kelompok tidak valid."
    });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const payload = parsed.data;
  const targetLabel = payload.category === "proyek_praktik" ? "Tugas Proyek / Praktik" : "Tugas Presentasi";
  let sourceDescription = payload.sourceName || "Teks / Impor File";
  let extractedSourceText = "";
  try {
    if (payload.mode === "text") {
      extractedSourceText = (payload.rawText || "").trim();
      if (extractedSourceText.length < 15) {
        res.status(400).json({
          error: "VALIDATION_ERROR",
          message: "Teks terlalu pendek. Tempelkan panduan, topik, atau materi tugas terlebih dahulu."
        });
        return;
      }
      sourceDescription = payload.sourceName || "Impor Teks / Spreadsheet";
    } else if (payload.mode === "docx") {
      if (!payload.docxBase64) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Data file Word (.docx) belum terlampir." });
        return;
      }
      extractedSourceText = extractDocxTextFromBase64(payload.docxBase64);
      sourceDescription = payload.sourceName || "Dokumen Word (.docx)";
    } else if (payload.mode === "url") {
      if (!payload.url || !payload.url.trim()) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Masukkan alamat link (URL) terlebih dahulu." });
        return;
      }
      const fetched = await fetchSafeQuestionUrlText(payload.url);
      extractedSourceText = fetched.text;
      sourceDescription = `${fetched.sourceHint}: ${fetched.finalUrl}`;
    } else if (payload.mode === "photo") {
      if (!payload.images || payload.images.length === 0) {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Unggah atau ambil minimal 1 foto lembar tugas/buku." });
        return;
      }
      sourceDescription = `${payload.images.length} Foto Lembar Tugas / Catatan`;
    }
  } catch (err) {
    res.status(400).json({
      error: "SOURCE_READ_ERROR",
      message: err instanceof Error ? err.message : "Gagal membaca sumber tugas kelompok."
    });
    return;
  }
  const outputSchema = {
    type: "object",
    properties: {
      title: { type: "string", description: "Judul tugas kelompok yang jelas dan memotivasi siswa SMA." },
      durationLabel: { type: "string", description: "Contoh: 2 Minggu atau 1\u20132 Pertemuan." },
      groupSizeLabel: { type: "string", description: "Contoh: 5\u20137 siswa." },
      objective: { type: "string", description: "Tujuan utama tugas kelompok (1-2 kalimat)." },
      toolsAndMaterials: { type: "array", items: { type: "string" }, description: "Daftar 3-5 alat, bahan, atau media." },
      steps: { type: "array", items: { type: "string" }, description: "4-6 langkah kerja kelompok berurutan." },
      roles: {
        type: "array",
        description: "4-6 pembagian peran anggota kelompok.",
        items: {
          type: "object",
          properties: {
            role: { type: "string" },
            responsibility: { type: "string" }
          },
          required: ["role", "responsibility"]
        }
      },
      deliverable: { type: "string", description: "Produk akhir / format pengumpulan tugas." },
      rubric: {
        type: "array",
        description: "4 kriteria penilaian dengan total bobot 100.",
        items: {
          type: "object",
          properties: {
            criterion: { type: "string" },
            weight: { type: "integer" },
            indicator: { type: "string" }
          },
          required: ["criterion", "weight", "indicator"]
        }
      }
    },
    required: ["title", "objective", "toolsAndMaterials", "steps", "roles", "deliverable", "rubric"]
  };
  const systemInstruction = "Anda adalah perancang pembelajaran berbasis proyek & kolaborasi SMA Kurikulum Merdeka (SMAN 2 Buay Bahuga, Way Kanan, Lampung). Ubah sumber apa pun (file teks/Word/Excel, link materi/soal, atau foto buku/LKS/papan tulis) menjadi satu panduan Tugas Kelompok siap pakai dalam Bahasa Indonesia baku dan praktis, sesuai kategori yang dipilih guru (Tugas Proyek / Praktik atau Tugas Presentasi). Total bobot rubrik wajib 100.";
  const guidelines = `
Target Panduan Tugas Kelompok:
- Jenis Tugas: ${targetLabel}
- Mata Pelajaran: ${payload.subjectName}
- Jenjang: Kelas ${payload.gradeLevel} (Semester ${payload.semester})
${payload.extraHint ? `- Catatan Guru: ${payload.extraHint}` : ""}

Aturan Wajib:
1. Bila jenis = "Tugas Proyek / Praktik", fokuskan pada aktivitas membuat karya/produk/eksperimen/laporan observasi nyata.
2. Bila jenis = "Tugas Presentasi", fokuskan pada riset singkat, pembuatan slide/poster, penyampaian lisan, dan sesi tanya jawab.
3. Susun pembagian peran realistis untuk 5\u20137 siswa dan rubrik 4 kriteria dengan total bobot tepat 100.
4. Kembalikan JSON valid sesuai skema tanpa teks tambahan di luar JSON.`;
  try {
    let aiResult;
    if (payload.mode === "photo" && payload.images) {
      aiResult = await generateMultimodalJsonWithGemini({
        images: payload.images,
        prompt: `Baca isi lembar tugas/materi/soal pada ${payload.images.length} foto berikut, lalu susun otomatis menjadi panduan ${targetLabel} yang siap dibagikan ke siswa.
${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: "low"
      });
    } else {
      aiResult = await generateJsonWithGemini({
        prompt: `Sumber: ${sourceDescription}

Isi Teks Sumber:
"""
${extractedSourceText.slice(0, 34e3)}
"""

Tugas: Susun otomatis menjadi satu panduan ${targetLabel} yang siap dikerjakan kelompok siswa.
${guidelines}`,
        systemInstruction,
        schema: outputSchema,
        thinkingLevel: "low"
      });
    }
    const steps = (aiResult.steps || []).map((s) => s.trim()).filter(Boolean).slice(0, 10);
    if (!aiResult.title?.trim() || steps.length === 0) {
      res.status(422).json({
        error: "EXTRACT_EMPTY",
        message: "Panduan tugas kelompok belum berhasil disusun dari sumber tersebut. Pastikan isi/foto terbaca jelas."
      });
      return;
    }
    const builtTask = {
      id: `tk-imp-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
      subjectName: payload.subjectName,
      category: payload.category,
      categoryLabel: targetLabel,
      title: aiResult.title.trim().slice(0, 180),
      semester: payload.semester,
      fase: payload.gradeLevel === "X" ? "Fase E" : "Fase F",
      durationLabel: (aiResult.durationLabel || (payload.category === "proyek_praktik" ? "2 Minggu" : "1\u20132 Pertemuan")).trim(),
      groupSizeLabel: (aiResult.groupSizeLabel || "5\u20137 siswa").trim(),
      objective: (aiResult.objective || `Melaksanakan ${targetLabel} mata pelajaran ${payload.subjectName}.`).trim(),
      toolsAndMaterials: (aiResult.toolsAndMaterials || []).map((x) => x.trim()).filter(Boolean).slice(0, 10),
      steps,
      roles: (aiResult.roles || []).filter((r) => r?.role?.trim() && r?.responsibility?.trim()).slice(0, 10),
      deliverable: (aiResult.deliverable || "Laporan/produk kelompok dan presentasi singkat di depan kelas.").trim(),
      rubric: (aiResult.rubric || []).filter((rb) => rb?.criterion?.trim() && rb?.indicator?.trim()).slice(0, 8),
      sourceLabel: payload.mode === "photo" ? "Ekstraksi Foto Otomatis" : payload.mode === "url" ? "Ekstraksi Link Otomatis" : payload.mode === "docx" ? "Impor Word Otomatis" : "Impor File / Teks Otomatis",
      isAiGenerated: true
    };
    res.json({
      task: builtTask,
      notice: `${targetLabel} disusun otomatis dengan bantuan AI. Mohon periksa singkat sebelum dipublikasikan ke Ruang Murid.`
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menyusun tugas kelompok otomatis.";
    res.status(502).json({ error: "AI_EXTRACT_ERROR", message });
  }
});
var VIDEO_PUBLISHED_KEY = "video_pembelajaran_published";
var memoryVideoFallback = {
  items: [],
  watches: []
};
async function readPublishedVideos() {
  const admin = createSupabaseAdminClient();
  if (!admin) return memoryVideoFallback.items;
  try {
    const { data, error } = await admin.from("curriculum_workspace_state").select("state_json").eq("workspace_key", VIDEO_PUBLISHED_KEY).maybeSingle();
    if (error || !data?.state_json || !Array.isArray(data.state_json.items)) {
      return memoryVideoFallback.items;
    }
    return data.state_json.items;
  } catch {
    return memoryVideoFallback.items;
  }
}
async function writePublishedVideos(items, updatedByEmail) {
  memoryVideoFallback.items = items;
  invalidateCachedResponse("video-pembelajaran");
  const admin = createSupabaseAdminClient();
  if (!admin) return false;
  try {
    const nowIso = (/* @__PURE__ */ new Date()).toISOString();
    const { error } = await admin.from("curriculum_workspace_state").upsert(
      {
        workspace_key: VIDEO_PUBLISHED_KEY,
        owner_email: updatedByEmail || PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        revision_code: `VID-${Date.now()}`,
        state_json: { items, updatedAt: nowIso },
        updated_by_email: updatedByEmail || null,
        updated_at: nowIso
      },
      { onConflict: "workspace_key" }
    );
    return !error;
  } catch {
    return false;
  }
}
var videoSceneSchema = z.object({
  heading: z.string().min(1).max(240),
  keyPoints: z.array(z.string().max(400)).min(1).max(10),
  narration: z.string().min(1).max(2500),
  durationSeconds: z.number().int().min(5).max(300).optional()
});
var publishedVideoItemSchema = z.object({
  id: z.string().min(2).max(160),
  subjectName: z.string().min(1).max(160),
  episodeNumber: z.number().int().min(1).max(200),
  title: z.string().min(2).max(240),
  semester: z.enum(["Ganjil", "Genap"]),
  fase: z.string().max(60).optional(),
  durationMinutes: z.number().int().min(1).max(240),
  summary: z.string().min(1).max(1500),
  learningObjectives: z.array(z.string().max(500)).max(15),
  scenes: z.array(videoSceneSchema).min(1).max(15),
  keyTakeaways: z.array(z.string().max(500)).max(15),
  reflectionQuestion: z.string().max(1e3).optional(),
  externalVideoUrl: z.string().max(1500).optional(),
  externalVideoTitle: z.string().max(240).optional(),
  sourceLabel: z.string().max(200).optional(),
  isAiGenerated: z.boolean().optional(),
  gradeLevel: z.enum(["X", "XI", "XII", "Semua"]).default("Semua"),
  targetClass: z.string().max(80).default("Semua Kelas"),
  academicYear: z.string().max(40).default("2025/2026"),
  publishedByName: z.string().max(160).optional(),
  publishedByEmail: z.string().max(200).optional(),
  publishedAt: z.string().max(80).optional()
});
app.get("/api/video-pembelajaran/published", async (req, res) => {
  const subject = typeof req.query.subject === "string" ? req.query.subject.trim() : "";
  const semester = typeof req.query.semester === "string" ? req.query.semester.trim() : "";
  const cacheKey = `video-pembelajaran:published:${subject}:${semester}`;
  const cached = getCachedResponse(cacheKey);
  if (cached) {
    res.json(cached);
    return;
  }
  let items = await readPublishedVideos();
  if (subject) items = items.filter((v) => v.subjectName === subject);
  if (semester === "Ganjil" || semester === "Genap") {
    items = items.filter((v) => v.semester === semester);
  }
  const payload = { data: items };
  setCachedResponse(cacheKey, payload, 15e3);
  res.json(payload);
});
app.post("/api/video-pembelajaran/publish", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya akun guru atau staf sekolah yang dapat memublikasikan video pembelajaran."
    });
    return;
  }
  const parsed = z.object({ item: publishedVideoItemSchema }).safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: "Data video pembelajaran belum lengkap atau format tautan tidak valid."
    });
    return;
  }
  let safeExternalUrl;
  if (parsed.data.item.externalVideoUrl && parsed.data.item.externalVideoUrl.trim()) {
    const candidate = /^https?:\/\//i.test(parsed.data.item.externalVideoUrl.trim()) ? parsed.data.item.externalVideoUrl.trim() : `https://${parsed.data.item.externalVideoUrl.trim()}`;
    try {
      const u = new URL(candidate);
      if (u.protocol === "http:" || u.protocol === "https:") {
        safeExternalUrl = u.toString();
      } else {
        res.status(400).json({ error: "VALIDATION_ERROR", message: "Link video harus menggunakan protokol http:// atau https://." });
        return;
      }
    } catch {
      res.status(400).json({ error: "VALIDATION_ERROR", message: "Format link video tidak valid." });
      return;
    }
  }
  const record = {
    ...parsed.data.item,
    externalVideoUrl: safeExternalUrl,
    publishedByName: user.fullName || parsed.data.item.publishedByName || "Guru Mata Pelajaran",
    publishedByEmail: user.email,
    publishedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const current = await readPublishedVideos();
  const next = [record, ...current.filter((v) => v.id !== record.id)];
  const persisted = await writePublishedVideos(next, user.email);
  res.json({
    data: record,
    persisted,
    message: persisted ? `Video "${parsed.data.item.title}" berhasil dipublikasikan ke Ruang Murid.` : `Video "${parsed.data.item.title}" aktif sementara di server. Pastikan Supabase terhubung untuk penyimpanan permanen.`
  });
});
app.delete("/api/video-pembelajaran/published/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Hanya akun guru atau staf sekolah yang dapat menarik publikasi video."
    });
    return;
  }
  const id = String(req.params.id || "").trim();
  const current = await readPublishedVideos();
  const next = current.filter((v) => v.id !== id);
  await writePublishedVideos(next, user.email);
  res.json({ ok: true, message: "Publikasi video pembelajaran berhasil ditarik dari Ruang Murid." });
});
app.post("/api/video-pembelajaran/submit-watch", async (req, res) => {
  const schema = z.object({
    videoId: z.string().min(1).max(160),
    videoTitle: z.string().min(1).max(240),
    subjectName: z.string().min(1).max(160),
    semester: z.enum(["Ganjil", "Genap"]),
    studentName: z.string().trim().min(2, "Nama siswa minimal 2 huruf").max(160),
    className: z.string().trim().min(1, "Kelas wajib diisi").max(40),
    nisn: z.string().max(40).optional(),
    summaryText: z.string().max(2e3).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Lengkapi nama dan kelas siswa terlebih dahulu."
    });
    return;
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const record = {
    id: `vid-watch-${Date.now()}-${Math.floor(Math.random() * 1e3)}`,
    videoId: parsed.data.videoId,
    videoTitle: parsed.data.videoTitle,
    subjectName: parsed.data.subjectName,
    semester: parsed.data.semester,
    studentName: parsed.data.studentName,
    className: parsed.data.className,
    nisn: parsed.data.nisn?.trim() || void 0,
    summaryText: parsed.data.summaryText?.trim() || "Selesai menonton video pembelajaran.",
    watchedAt: nowIso
  };
  memoryVideoFallback.watches = [record, ...memoryVideoFallback.watches].slice(0, 500);
  const admin = createSupabaseAdminClient();
  if (admin) {
    try {
      const { data: saved } = await admin.from("app_user_documents").insert({
        owner_user_id: null,
        owner_email: PRIMARY_OWNER_EMAILS[0],
        owner_group: PRIMARY_OWNER_GROUP,
        doc_type: "video_pembelajaran_watch",
        title: `${record.studentName} (${record.className}) \u2014 ${record.videoTitle}`.slice(0, 200),
        class_name: parsed.data.className,
        academic_year: SCHOOL_INFO.defaultAcademicYear || "2026/2027",
        content_json: record,
        updated_at: nowIso
      }).select("id").single();
      if (saved?.id) {
        record.id = String(saved.id);
      }
    } catch {
    }
  }
  res.json({
    data: record,
    message: "Catatan selesai menonton video berhasil dikirim ke guru mata pelajaran."
  });
});
app.get("/api/video-pembelajaran/watches", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => r !== "murid");
  if (!allowed) {
    res.status(403).json({
      error: "FORBIDDEN",
      message: "Rekap menonton siswa hanya dapat dilihat oleh guru atau staf sekolah."
    });
    return;
  }
  const subject = typeof req.query.subject === "string" ? req.query.subject.trim() : "";
  const admin = createSupabaseAdminClient();
  let rows = [];
  if (admin) {
    try {
      const { data, error } = await admin.from("app_user_documents").select("content_json").eq("doc_type", "video_pembelajaran_watch").order("created_at", { ascending: false }).limit(300);
      if (!error && Array.isArray(data)) {
        rows = data.map((d) => d.content_json).filter(Boolean);
      }
    } catch {
      rows = memoryVideoFallback.watches;
    }
  } else {
    rows = memoryVideoFallback.watches;
  }
  if (subject) rows = rows.filter((r) => r.subjectName === subject);
  res.json({ data: rows });
});
var EXAM_ARCHIVE_DOC_TYPES = ["exam_berita_acara", "exam_student_checkin", "exam_result_record"];
app.delete("/api/exam-committee/submission/:id", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => ["admin_sekolah", "waka_kurikulum", "kepala_sekolah", "tata_usaha"].includes(r));
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Anda tidak memiliki izin menghapus arsip ujian ini." });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const docId = String(req.params.id || "").trim();
  if (!docId) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID arsip ujian tidak valid." });
    return;
  }
  const { error } = await admin.from("app_user_documents").delete().eq("id", docId).in("doc_type", EXAM_ARCHIVE_DOC_TYPES);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ deleted: true, message: "Arsip ujian berhasil dihapus." });
});
app.post("/api/exam-committee/submissions/clear", requireAuth, async (req, res) => {
  const user = req.authUser;
  const allowed = isPrimaryOwnerEmail(user.email) || user.roles.some((r) => ["admin_sekolah", "waka_kurikulum", "kepala_sekolah", "tata_usaha"].includes(r));
  if (!allowed) {
    res.status(403).json({ error: "FORBIDDEN", message: "Anda tidak memiliki izin mengosongkan arsip ujian ini." });
    return;
  }
  const schema = z.object({
    docType: z.enum(["exam_berita_acara", "exam_result_record", "exam_student_checkin"])
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "Jenis arsip tidak valid." });
    return;
  }
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { error } = await admin.from("app_user_documents").delete().eq("doc_type", parsed.data.docType);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ cleared: true, docType: parsed.data.docType, message: "Seluruh arsip terpilih berhasil dihapus." });
});
app.post(
  "/api/curriculum/notify-teachers",
  requireAuth,
  requireRoles(["waka_kurikulum", "tata_usaha", "admin_sekolah", "kepala_sekolah"]),
  async (req, res) => {
    const admin = requireSupabaseAdmin(res);
    if (!admin) return;
    const schema = z.object({
      title: z.string().trim().min(3).max(160),
      body: z.string().trim().min(5).max(2e3)
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
      return;
    }
    const { data, error } = await admin.from("school_announcements").insert({
      title: parsed.data.title,
      body: parsed.data.body,
      category: "Umum",
      audience: "guru",
      target_class: null,
      is_pinned: true,
      created_by: req.authUser.id,
      created_by_name: req.authUser.fullName
    }).select().single();
    if (error) {
      if (isMissingTableError(error, "school_announcements")) {
        res.status(503).json({
          error: "MIGRATION_REQUIRED",
          message: "Tabel pengumuman belum tersedia. Jalankan Migrasi 005 di menu Database."
        });
        return;
      }
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
    res.status(201).json({
      data,
      message: "Pemberitahuan pembaruan jadwal berhasil dikirim ke seluruh guru."
    });
  }
);
app.get("/api/calendar", async (_req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({ error: "SUPABASE_NOT_CONFIGURED", message: "Database Supabase belum dikonfigurasi." });
    return;
  }
  const { data, error } = await admin.from("academic_calendars").select("*").order("event_date", { ascending: true }).limit(200);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/calendar", requireAuth, requireRoles(CALENDAR_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    event_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD."),
    title: z.string().trim().min(2, "Judul agenda minimal 2 karakter.").max(180),
    category: z.enum(["Hari Sekolah", "Libur Resmi", "Ujian", "Kegiatan Sekolah", "Rapor"]).default("Kegiatan Sekolah"),
    source_document: z.string().trim().max(160).optional().nullable(),
    notes: z.string().trim().max(400).optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const academicYearId = await resolveActiveAcademicYearId(admin);
  if (!academicYearId) {
    res.status(500).json({ error: "ACADEMIC_YEAR_MISSING", message: "Tahun ajaran aktif belum tersedia. Pastikan Migrasi 003 sudah dijalankan." });
    return;
  }
  const insertPayload = {
    academic_year_id: academicYearId,
    event_date: parsed.data.event_date,
    title: parsed.data.title,
    category: parsed.data.category,
    source_document: emptyToNull(parsed.data.source_document),
    is_verified: true
  };
  if (parsed.data.notes) insertPayload.notes = parsed.data.notes;
  const { data, error } = await admin.from("academic_calendars").insert(insertPayload).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Agenda kalender akademik berhasil disimpan." });
});
app.delete("/api/calendar/:id", requireAuth, requireRoles(CALENDAR_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID agenda tidak valid." });
    return;
  }
  const { error } = await admin.from("academic_calendars").delete().eq("id", idParsed.data);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Agenda kalender berhasil dihapus." });
});
app.get("/api/announcements", async (req, res) => {
  const admin = createSupabaseAdminClient();
  const authUser = await resolveAuthUser(req);
  const isStaff = Boolean(authUser && authUser.roles.some((r) => r !== "murid"));
  const isStudent = Boolean(authUser && !isStaff);
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  let dbRows = [];
  if (admin) {
    let query = admin.from("school_announcements").select("*").order("is_pinned", { ascending: false }).order("created_at", { ascending: false }).limit(50);
    if (isStudent) {
      query = query.in("audience", ["semua", "murid"]);
    } else if (!isStaff) {
      query = query.eq("audience", "semua");
    }
    const { data, error } = await query;
    if (!error && Array.isArray(data)) {
      dbRows = data.filter((a) => !a.expires_at || a.expires_at >= today || isStaff);
    } else if (error && !isMissingTableError(error, "school_announcements")) {
      res.status(500).json({ error: "DB_ERROR", message: error.message });
      return;
    }
  }
  const existingIds = new Set(dbRows.map((d) => String(d.id)));
  const ws = await readRohisWorkspace();
  const virtualRohis = ws.assignments.filter((a) => !a.announcementId || !existingIds.has(a.announcementId)).filter((a) => !a.dueDate || a.dueDate >= today || isStaff).map((a) => ({
    id: `rohis-ann-${a.id}`,
    title: `[Rohis] ${a.title} (${a.groupName})`,
    body: formatRohisAnnouncementBody(a),
    category: "Tugas",
    audience: "semua",
    target_class: a.targetClass && a.targetClass !== "Semua Kelas" ? a.targetClass : null,
    is_pinned: false,
    expires_at: a.dueDate || null,
    created_by: null,
    created_by_name: a.publishedByName || a.reportToTeacherName,
    created_at: a.publishedAt
  }));
  const merged = [...dbRows, ...virtualRohis].sort((a, b) => {
    if (Boolean(b.is_pinned) !== Boolean(a.is_pinned)) return b.is_pinned ? 1 : -1;
    return String(b.created_at || "").localeCompare(String(a.created_at || ""));
  });
  res.json({ data: merged });
});
app.post("/api/announcements", requireAuth, requireRoles(ANNOUNCEMENT_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    title: z.string().trim().min(3, "Judul pengumuman minimal 3 karakter.").max(160),
    body: z.string().trim().min(5, "Isi pengumuman minimal 5 karakter.").max(2e3),
    category: z.enum(["Umum", "Akademik", "Tugas", "Ujian", "Kegiatan"]).default("Umum"),
    audience: z.enum(["semua", "guru", "murid"]).default("semua"),
    target_class: z.string().trim().max(20).optional().nullable(),
    is_pinned: z.boolean().default(false),
    expires_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().nullable().or(z.literal(""))
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("school_announcements").insert({
    title: parsed.data.title,
    body: parsed.data.body,
    category: parsed.data.category,
    audience: parsed.data.audience,
    target_class: emptyToNull(parsed.data.target_class),
    is_pinned: parsed.data.is_pinned,
    expires_at: parsed.data.expires_at ? parsed.data.expires_at : null,
    created_by: req.authUser.id,
    created_by_name: req.authUser.fullName
  }).select().single();
  if (error) {
    if (isMissingTableError(error, "school_announcements")) {
      res.status(503).json({
        error: "MIGRATION_REQUIRED",
        message: "Jalankan Migrasi 005 (005_operasional_harian.sql) di menu Database terlebih dahulu."
      });
      return;
    }
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  await writeAuditLog({
    user: req.authUser,
    action: "CREATE_ANNOUNCEMENT",
    entityName: "school_announcements",
    entityId: data.id,
    detail: { title: data.title, audience: data.audience }
  });
  res.status(201).json({ data, message: "Pengumuman berhasil diterbitkan." });
});
app.delete("/api/announcements/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID pengumuman tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("school_announcements").select("id, created_by").eq("id", idParsed.data).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Pengumuman tidak ditemukan." });
    return;
  }
  const user = req.authUser;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some(
    (r) => ["admin_sekolah", "tata_usaha", "waka_kurikulum", "waka_kesiswaan"].includes(r)
  );
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya pembuat pengumuman atau Admin/TU/Waka yang dapat menghapus." });
    return;
  }
  const { error } = await admin.from("school_announcements").delete().eq("id", idParsed.data);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Pengumuman berhasil dihapus." });
});
app.get("/api/assignments", async (req, res) => {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    res.status(503).json({ error: "SUPABASE_NOT_CONFIGURED", message: "Database Supabase belum dikonfigurasi." });
    return;
  }
  const authUser = await resolveAuthUser(req);
  const isStaff = Boolean(authUser && authUser.roles.some((r) => r !== "murid"));
  const className = String(req.query.className || "").trim();
  const subjectName = String(req.query.subject || "").trim();
  let query = admin.from("assignments").select("*").order("created_at", { ascending: false }).limit(150);
  if (!isStaff) query = query.eq("is_published", true);
  if (className) query = query.eq("class_name", className);
  if (subjectName) query = query.eq("subject_name", subjectName);
  const { data, error } = await query;
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  if (authUser && !isStaff && data && data.length > 0) {
    const { data: student } = await admin.from("students").select("id").eq("user_id", authUser.id).maybeSingle();
    if (student) {
      const ids = data.map((a) => a.id);
      const { data: mySubs } = await admin.from("assignment_submissions").select("id, assignment_id, file_url, submission_text, score, feedback, submitted_at").eq("student_id", student.id).in("assignment_id", ids);
      const subMap = /* @__PURE__ */ new Map();
      for (const s of mySubs || []) {
        subMap.set(s.assignment_id, s);
      }
      res.json({
        data: data.map((a) => ({ ...a, my_submission: subMap.get(a.id) || null }))
      });
      return;
    }
  }
  res.json({ data: data || [] });
});
app.post("/api/assignments", requireAuth, requireRoles(ASSIGNMENT_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const schema = z.object({
    subject_name: z.string().trim().min(2).max(120),
    class_name: z.string().trim().min(1).max(20),
    category: z.enum(["Proyek/Praktik", "Presentasi", "Individu", "Remedial", "Pengayaan"]).default("Individu"),
    title: z.string().trim().min(3, "Judul tugas minimal 3 karakter.").max(180),
    instructions: z.string().trim().max(2e3).optional().nullable(),
    due_date: z.string().optional().nullable(),
    is_published: z.boolean().default(true)
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  let dueIso = null;
  if (parsed.data.due_date) {
    const parsedDate = new Date(parsed.data.due_date);
    if (!Number.isNaN(parsedDate.getTime())) {
      dueIso = parsedDate.toISOString();
    }
  }
  const { data, error } = await admin.from("assignments").insert({
    subject_name: parsed.data.subject_name,
    class_name: parsed.data.class_name,
    category: parsed.data.category,
    title: parsed.data.title,
    instructions: emptyToNull(parsed.data.instructions),
    due_date: dueIso,
    is_published: parsed.data.is_published,
    created_by: req.authUser.id,
    created_by_name: req.authUser.fullName
  }).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Tugas berhasil dibuat dan dibagikan ke kelas." });
});
app.delete("/api/assignments/:id", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID tugas tidak valid." });
    return;
  }
  const { data: existing } = await admin.from("assignments").select("id, created_by").eq("id", idParsed.data).maybeSingle();
  if (!existing) {
    res.status(404).json({ error: "NOT_FOUND", message: "Tugas tidak ditemukan." });
    return;
  }
  const user = req.authUser;
  const isOwner = existing.created_by === user.id;
  const isPrivileged = user.roles.some((r) => r === "admin_sekolah" || r === "waka_kurikulum");
  if (!isOwner && !isPrivileged) {
    res.status(403).json({ error: "FORBIDDEN", message: "Hanya guru pembuat tugas (atau Admin/Waka Kurikulum) yang dapat menghapus." });
    return;
  }
  const { error } = await admin.from("assignments").delete().eq("id", idParsed.data);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ message: "Tugas berhasil dihapus." });
});
app.get("/api/assignments/:id/submissions", requireAuth, requireRoles(ASSIGNMENT_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID tugas tidak valid." });
    return;
  }
  const { data, error } = await admin.from("assignment_submissions").select("*, students(full_name, nisn, class_name)").eq("assignment_id", idParsed.data).order("submitted_at", { ascending: false });
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/assignments/:id/submissions", requireAuth, async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID tugas tidak valid." });
    return;
  }
  const schema = z.object({
    file_url: z.string().trim().min(5, "Link tugas (Google Drive/PDF/dokumen) wajib diisi.").max(1e3),
    submission_text: z.string().trim().max(1e3).optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const safeUrl = parseSafeHttpUrl(parsed.data.file_url);
  if (!safeUrl) {
    res.status(400).json({
      error: "INVALID_URL",
      message: "Format link tugas tidak valid. Gunakan alamat web yang diawali https:// atau http://."
    });
    return;
  }
  const { data: student } = await admin.from("students").select("id, full_name, class_name").eq("user_id", req.authUser.id).maybeSingle();
  if (!student) {
    res.status(403).json({
      error: "STUDENT_ACCOUNT_REQUIRED",
      message: "Pengumpulan tugas hanya dapat dilakukan dengan akun murid aktif yang terhubung ke data siswa."
    });
    return;
  }
  const { data: existing } = await admin.from("assignment_submissions").select("id").eq("assignment_id", idParsed.data).eq("student_id", student.id).maybeSingle();
  if (existing) {
    const { data: data2, error: error2 } = await admin.from("assignment_submissions").update({
      file_url: safeUrl,
      submission_text: emptyToNull(parsed.data.submission_text),
      submitted_at: (/* @__PURE__ */ new Date()).toISOString()
    }).eq("id", existing.id).select().single();
    if (error2) {
      res.status(500).json({ error: "DB_ERROR", message: error2.message });
      return;
    }
    res.json({ data: data2, message: "Tugas berhasil diperbarui." });
    return;
  }
  const { data, error } = await admin.from("assignment_submissions").insert({
    assignment_id: idParsed.data,
    student_id: student.id,
    file_url: safeUrl,
    submission_text: emptyToNull(parsed.data.submission_text)
  }).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.status(201).json({ data, message: "Tugas berhasil dikumpulkan ke guru mata pelajaran." });
});
app.patch("/api/submissions/:id/grade", requireAuth, requireRoles(GRADE_WRITE_ROLES), async (req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const idParsed = z.string().uuid().safeParse(req.params.id);
  if (!idParsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: "ID pengumpulan tidak valid." });
    return;
  }
  const schema = z.object({
    score: z.coerce.number().min(0).max(100),
    feedback: z.string().trim().max(800).optional().nullable()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  const { data, error } = await admin.from("assignment_submissions").update({
    score: parsed.data.score,
    feedback: emptyToNull(parsed.data.feedback)
  }).eq("id", idParsed.data).select().single();
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data, message: "Nilai dan catatan guru berhasil disimpan." });
});
app.get("/api/audit-logs", requireAuth, requireRoles(["tata_usaha", "waka_kurikulum", "waka_kesiswaan"]), async (_req, res) => {
  const admin = requireSupabaseAdmin(res);
  if (!admin) return;
  const { data, error } = await admin.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(100);
  if (error) {
    res.status(500).json({ error: "DB_ERROR", message: error.message });
    return;
  }
  res.json({ data: data || [] });
});
app.post("/api/ai/generate", async (req, res) => {
  const schema = z.object({
    taskType: z.enum([
      "perangkat_ajar",
      "bank_soal",
      "pembinaan_siswa",
      "dokumen_waka",
      "video_storyboard",
      "banner_osis",
      "wirausaha",
      "penulisan_riset",
      "ruang_gtk",
      "tutor_umum",
      "laporan_wali_kelas",
      "laporan_guru_piket"
    ]),
    prompt: z.string().min(5, "Instruksi terlalu pendek. Jelaskan kebutuhan Anda lebih rinci."),
    context: z.record(z.string(), z.string()).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const instructionsMap = {
    perangkat_ajar: "Susun perangkat ajar Kurikulum Merdeka jenjang SMA (SMAN 2 Buay Bahuga, Way Kanan, Lampung) yang terstruktur: Tujuan Pembelajaran, Uraian Materi, Langkah Pembelajaran, Model & Media, LKPD ringkas, Asesmen Diagnostik/Formatif/Sumatif, Rubrik, Remedial, Pengayaan, dan Refleksi Guru. Jangan mengarang kutipan dokumen CP resmi kementerian.",
    bank_soal: "Susun butir soal latihan berkualitas (sertakan opsi A-E untuk PG, Kunci Jawaban, Pembahasan, Tingkat Kesulitan, dan TP terkait). Tandai dengan jelas bahwa soal dibuat dengan bantuan AI dan memerlukan verifikasi guru sebelum digunakan dalam ujian aktif.",
    pembinaan_siswa: "Berikan rekomendasi pendekatan pembinaan siswa yang mendidik, humanis, proporsional, dan tidak merendahkan martabat siswa. JANGAN membuat diagnosis psikologis otomatis; tegaskan keputusan tetap berada pada Guru BK / Wali Kelas.",
    dokumen_waka: "Susun draf dokumen manajerial/program kerja sekolah yang rapi dan siap diperiksa pejabat sekolah. Gunakan placeholder [NOMOR SURAT] untuk nomor resmi.",
    video_storyboard: "Susun Skenario Video Pembelajaran, Storyboard per adegan, Narasi Voice-Over, dan Teks Subtitle (format waktu ringkas). Target kanal edukasi: https://www.youtube.com/@masdedisutanto.",
    banner_osis: "Susun konsep desain spanduk fisik ukuran 12 meter \xD7 3 meter (rasio 4:1), meliputi hirarki teks, palet warna resmi (biru tua, biru muda, putih, emas), tata letak visual, dan panduan resolusi cetak (minimal 72-100 DPI pada skala 1:1 atau vektor).",
    wirausaha: "Susun rencana usaha siswa SMA yang realistis (ide produk, analisis kebutuhan pasar, estimasi modal, biaya produksi, harga jual, perhitungan laba rugi sederhana, strategi pemasaran, dan risiko).",
    penulisan_riset: "Bantu penyusunan kerangka/draf penulisan ilmiah dengan menjunjung integritas akademik. Beri penanda konten bantuan AI dan jangan mengarang sitasi/referensi fiktif.",
    ruang_gtk: "Bantu guru memahami konsep pembelajaran dan menyusun kerangka jawaban refleksi berdasarkan pengalaman nyata guru (jangan mengarang pengalaman pribadi fiktif).",
    tutor_umum: "Bertindaklah sebagai Asisten AI SMAN 2 Buay Bahuga yang ramah, jelas, akurat, dan berbahasa Indonesia baku.",
    laporan_wali_kelas: "Susun isi Laporan Program Kerja Wali Kelas SMAN 2 Buay Bahuga yang formal dan sistematis mengikuti struktur resmi: KATA PENGANTAR, BAB I PENDAHULUAN (Latar Belakang, Dasar Hukum, Maksud/Tujuan, Strategi Pencapaian, Target Pencapaian), BAB III PROGRAM KERJA (Kegiatan Awal, Harian, Mingguan, Bulanan, Semester/Tahunan), dan BAB IV PENUTUP. Gunakan bahasa Indonesia baku pemerintahan/pendidikan yang rapi.",
    laporan_guru_piket: "Susun narasi resmi Laporan Guru Piket SMAN 2 Buay Bahuga yang formal, jelas, dan realistis mencakup: PENDAHULUAN, TANTANGAN DALAM PELAKSANAAN TUGAS GURU PIKET (kehadiran guru, siswa terlambat, kondusifitas kelas, kasus khusus), dan RENCANA TINDAK LANJUT YANG EDUKATIF DAN TERUKUR."
  };
  const OFFICIAL_LINK_POLICY = [
    "",
    "ATURAN KETAT PEMBERIAN TAUTAN / LINK:",
    "1. Jika pengguna meminta link, tautan, situs, website, portal resmi, pendaftaran, referensi, sumber belajar, atau unduhan, HANYA berikan URL resmi yang aktif dan terverifikasi (utamakan domain resmi pemerintah/lembaga seperti .go.id, .ac.id, .sch.id, .edu, atau hasil verifikasi Google Search).",
    "2. DILARANG KERAS mengarang, menebak, memodifikasi, atau membuat link fiktif. Jika Anda tidak yakin suatu tautan resmi masih aktif, sampaikan dengan jujur dan arahkan ke portal resminya.",
    "3. Tulis setiap URL secara lengkap diawali https:// agar otomatis dapat diklik langsung oleh pengguna di antarmuka Penjawab AI (misalnya: https://rumah.pendidikan.go.id/ruang/gtk).",
    "4. Daftar tautan resmi terkurasi sekolah yang dapat langsung Anda gunakan bila relevan:",
    "   - Portal Ruang GTK / Rumah Pendidikan Kemendikdasmen: https://rumah.pendidikan.go.id/ruang/gtk",
    "   - Portal Kurikulum Merdeka: https://kurikulum.kemdikbud.go.id",
    "   - Folder Perangkat Pembelajaran Kelas X (Fase E): https://drive.google.com/drive/folders/1XqL6vmJhqKrM-H7L3HfleoSx_IuN4fcx?usp=drive_link",
    "   - Folder Perangkat Pembelajaran Kelas XI (Fase F): https://drive.google.com/drive/folders/1QteyS4eFrpOcG_j5cU8Z_K91bGvA2tAp?usp=drive_link",
    "   - Folder Perangkat Pembelajaran Kelas XII (Fase F): https://drive.google.com/drive/folders/1CYRGeB9O13zNjqy-MFGwcdxp23u6cnHh",
    "   - Kursus Bahasa Inggris & Tes TOEFL Online Resmi (Kampung Inggris Pare \u2014 Brighten English): https://brightenenglish.com/",
    "   - Kanal YouTube Edukasi Sekolah (@masdedisutanto): https://www.youtube.com/@masdedisutanto",
    "   - CPNS & PPPK (SSCASN BKN): https://sscasn.bkn.go.id/",
    "   - Rekrutmen TNI AD: https://ad.rekrutmen-tni.mil.id/",
    "   - Penerimaan Polri: https://penerimaan.polri.go.id/",
    "   - Rekrutmen Bersama BUMN (FHCI): https://fhcibumn.com/",
    "   - Karir BUMN (Kementerian BUMN): http://bumn.go.id/peluang/karir/karir-bumn",
    "   - Rekrutmen KAI Group: https://www.kai.id/publikasi/artikel-berita/saatnya-bangun-karier-kai-group-buka-rekrutmen-untuk-talenta-indonesia",
    "   - Rekrutmen KAI Wisata: https://recruitment.kaiwisata.id/",
    "   - InJourney Airports: https://injourneyairports.id/career/job-opportunities",
    "   - IAS Support: https://career-iassupport.id/",
    "   - Karir AirNav Indonesia: https://karir.airnavindonesia.co.id/",
    "   - Career InJourney: https://career.injourney.id/",
    "   - Career Garuda Indonesia: https://career.garuda-indonesia.com/register",
    "   - Bank Indonesia Karier: https://www.bi.go.id/id/karier",
    "   - E-Recruitment BRI: https://e-recruitment.bri.co.id/",
    "   - Mandiri Career: https://www.bankmandiri.co.id/mandiri-career",
    "   - BTN Karir: https://www.btn.co.id/id/karir",
    "   - Portal Lamaran BTN (Oracle HCM): https://bankbtn-hcis-iaadnf.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_5001/",
    "   - Karir BCA: https://karir.bca.co.id/karir",
    "   - PELNI Crewing: https://pelnicrewing.com/karir",
    "   - Pelindo Magentaku: https://pelindo.magentaku.id/",
    "   - PT Pelindo Daya Sejahtera: https://ptpds.co.id/rekrutmen",
    "   - PT Rukindo Kru Kapal: https://rukindo.co.id/kru-kapal/",
    "   - Dokumen Pelaut Kemenhub: https://dokumenpelaut.dephub.go.id/",
    "   - Sekolah Kedinasan (DIKDIN BKN): https://dikdin.bkn.go.id",
    "   - Portal SNPMB (SNBP & SNBT PTN): https://portal.snpmb.id/",
    "   - SPMB PKN STAN: https://spmb.pknstan.ac.id",
    "   - IPDN: https://ipdn.ac.id",
    "   - SPMB Polstat STIS: https://spmb.stis.ac.id",
    "   - PTB STMKG: https://ptb.stmkg.ac.id",
    "   - SIPENCATAR Kemenhub: https://sipencatar.kemenhub.go.id",
    "   - Poltek SSN (BSSN): https://pendaftaran.poltekssn.ac.id",
    "   - Sekdin Kemenkum (POLTEKPIN/Poltekip/Poltekim): https://sekdin.kemenkum.go.id",
    "   - STIKes Pertamedika: https://stikes-pertamedika.ac.id/",
    "   - Poltekkes Kemenkes Tanjungkarang: https://www.poltekkes-tjk.ac.id",
    "   - PMB Universitas Pertamina: https://pmb.universitaspertamina.ac.id",
    "   - UNILA: https://admisi.unila.ac.id | ITERA: https://pmb.itera.ac.id | POLINELA: https://pmb.polinela.ac.id",
    "   - UNSRI: https://pmb.unsri.ac.id | UNAND: https://pmb.unand.ac.id | USU: https://www.usu.ac.id",
    "   - UI: https://penerimaan.ui.ac.id | ITB: https://admission.itb.ac.id | UGM: https://admissions.ugm.ac.id",
    "   - IPB: https://admisi.ipb.ac.id | ITS: https://www.its.ac.id/admission | UNAIR: https://ppmb.unair.ac.id",
    "   - UNDIP: https://pmb.undip.ac.id | UNPAD: https://smup.unpad.ac.id | UB: https://selma.ub.ac.id",
    "   - UNY: https://pmb.uny.ac.id | UPI: https://pmb.upi.edu | UNNES: https://unnes.ac.id/admission | UNHAS: https://regpmb.unhas.ac.id",
    "   - Karirhub Kemnaker: https://karirhub.kemnaker.go.id/ | Job Fair Kemnaker: https://jobfair.kemnaker.go.id/",
    "   - SIAPkerja Kemnaker: https://siapkerja.kemnaker.go.id | Skillhub Kemnaker: https://skillhub.kemnaker.go.id",
    "   - Karir KBUMN: http://bumn.go.id/peluang/karir/karir-kbumn | ASN Karier BKN: https://asnkarier.bkn.go.id/",
    "   - SISKOP2MI Publik: https://siskop2mi.bp2mi.go.id/publik | Lowongan Luar Negeri: https://siskop2mi.bp2mi.go.id/lowongan/list",
    "   - BP2MI/KP2MI: https://www.bp2mi.go.id | Peduli WNI Kemlu: https://peduliwni.kemlu.go.id",
    "   - Kartu Prakerja: https://www.prakerja.go.id | Disnakertrans Way Kanan: https://disnaker.waykanankab.go.id"
  ].join("\n");
  const promptLower = parsed.data.prompt.toLowerCase();
  const requestsLinks = /\b(link|tautan|url|situs|website|web|portal|resmi|daftar|pendaftaran|akses|buka|download|unduh|alamat|referensi|sumber|kursus|toefl|beasiswa|cpns|pppk|tni|polri|kai|airnav|injourney|garuda|bri|mandiri|btn|bca|pelni|pelindo|rukindo|pelaut|snbt|snbp|snpmb|utbk|ptn|kedinasan|dikdin|stan|ipdn|stis|stmkg|sipencatar|poltekip|poltekim|poltekpin|pssn|stikes|pertamedika|poltekkes|pertamina|unila|itera|polinela|unsri|unand|usu|ui|itb|ugm|ipb|its|unair|undip|unpad|ub|uny|upi|unnes|unhas|bumn|kbumn|bp2mi|kp2mi|siskop2mi|pmi|tki|kemnaker|karirhub|jobfair|siapkerja|skillhub|prakerja|asnkarier|peduliwni|disnaker|loker|lowongan|kerja|kemendikdasmen|kemdikbud|gtk|rumah pendidikan|youtube|drive|pare|kampung inggris)\b/i.test(
    promptLower
  ) || /https?:\/\//i.test(promptLower);
  const shouldGroundWithSearch = requestsLinks || parsed.data.taskType === "ruang_gtk" || parsed.data.taskType === "penulisan_riset";
  try {
    const contextText = parsed.data.context ? `

Konteks tambahan:
${Object.entries(parsed.data.context).map(([k, v]) => `- ${k}: ${v}`).join("\n")}` : "";
    const aiResult = await generateWithGeminiGrounded({
      prompt: `${parsed.data.prompt}${contextText}`,
      systemInstruction: `${instructionsMap[parsed.data.taskType]}${OFFICIAL_LINK_POLICY}`,
      thinkingLevel: "low",
      enableSearchGrounding: shouldGroundWithSearch
    });
    res.json({
      content: aiResult.text,
      sources: aiResult.sources,
      grounded: aiResult.grounded,
      notice: "Dibuat dengan bantuan AI, memerlukan verifikasi pengguna yang berwenang.",
      model: "gemini-helium"
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menghubungi layanan AI.";
    res.status(502).json({ error: "AI_ERROR", message });
  }
});
app.post("/api/ai/video-project", async (req, res) => {
  const schema = z.object({
    prompt: z.string().trim().min(5, "Tuliskan deskripsi atau topik video terlebih dahulu.").max(2e3),
    aspectRatio: z.enum(["16:9", "9:16"]).default("16:9"),
    sceneCount: z.number().int().min(3).max(6).default(4),
    durationPerScene: z.number().int().min(4).max(10).default(5),
    theme: z.enum(["edukasi", "sinematik", "promosi", "ceria"]).default("edukasi"),
    contextTitle: z.string().optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "VALIDATION_ERROR", message: parsed.error.issues[0]?.message || "Input video tidak valid." });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const themePalettes = {
    edukasi: [
      { bgStart: "#0B1F3A", bgEnd: "#1E3A5F", accent: "#F59E0B", text: "#FFFFFF" },
      { bgStart: "#0F2942", bgEnd: "#0369A1", accent: "#38BDF8", text: "#FFFFFF" },
      { bgStart: "#064E3B", bgEnd: "#0F766E", accent: "#FCD34D", text: "#FFFFFF" },
      { bgStart: "#172554", bgEnd: "#1E40AF", accent: "#FBBF24", text: "#FFFFFF" },
      { bgStart: "#0F172A", bgEnd: "#1E293B", accent: "#34D399", text: "#FFFFFF" },
      { bgStart: "#1E1B4B", bgEnd: "#312E81", accent: "#F59E0B", text: "#FFFFFF" }
    ],
    sinematik: [
      { bgStart: "#09090B", bgEnd: "#1E293B", accent: "#F59E0B", text: "#FFFFFF" },
      { bgStart: "#18181B", bgEnd: "#0F172A", accent: "#38BDF8", text: "#FFFFFF" },
      { bgStart: "#1C1917", bgEnd: "#44403C", accent: "#FBBF24", text: "#FFFFFF" },
      { bgStart: "#020617", bgEnd: "#1E3A8A", accent: "#E2E8F0", text: "#FFFFFF" },
      { bgStart: "#111827", bgEnd: "#374151", accent: "#F97316", text: "#FFFFFF" },
      { bgStart: "#0A0F1F", bgEnd: "#1D4ED8", accent: "#FDE047", text: "#FFFFFF" }
    ],
    promosi: [
      { bgStart: "#0C4A6E", bgEnd: "#0284C7", accent: "#FDE047", text: "#FFFFFF" },
      { bgStart: "#1E3A8A", bgEnd: "#2563EB", accent: "#FBBF24", text: "#FFFFFF" },
      { bgStart: "#065F46", bgEnd: "#059669", accent: "#FEF08A", text: "#FFFFFF" },
      { bgStart: "#312E81", bgEnd: "#4F46E5", accent: "#FCD34D", text: "#FFFFFF" },
      { bgStart: "#134E4A", bgEnd: "#0D9488", accent: "#F59E0B", text: "#FFFFFF" },
      { bgStart: "#0F172A", bgEnd: "#0369A1", accent: "#FBBF24", text: "#FFFFFF" }
    ],
    ceria: [
      { bgStart: "#1D4ED8", bgEnd: "#0EA5E9", accent: "#FDE047", text: "#FFFFFF" },
      { bgStart: "#047857", bgEnd: "#10B981", accent: "#FEF08A", text: "#FFFFFF" },
      { bgStart: "#B45309", bgEnd: "#F59E0B", accent: "#FFFFFF", text: "#FFFFFF" },
      { bgStart: "#4338CA", bgEnd: "#6366F1", accent: "#FDE047", text: "#FFFFFF" },
      { bgStart: "#0E7490", bgEnd: "#06B6D4", accent: "#FDE047", text: "#FFFFFF" },
      { bgStart: "#0F766E", bgEnd: "#14B8A6", accent: "#FEF08A", text: "#FFFFFF" }
    ]
  };
  const visualStyles = [
    "rings",
    "waves",
    "particles",
    "grid",
    "rays",
    "horizon"
  ];
  const motions = [
    "zoom-in",
    "pan-right",
    "float",
    "pan-left"
  ];
  const jsonSchema = {
    type: "object",
    properties: {
      title: { type: "string", description: "Judul utama video maksimal 65 karakter." },
      subtitle: { type: "string", description: "Subjudul singkat maksimal 95 karakter." },
      scenes: {
        type: "array",
        description: `Tepat ${parsed.data.sceneCount} adegan video berurutan dari pembuka sampai penutup.`,
        items: {
          type: "object",
          properties: {
            badge: { type: "string", description: "Label singkat adegan, contoh: PEMBUKA, POIN 1, CONTOH, PENUTUP." },
            heading: { type: "string", description: "Judul visual adegan yang singkat dan kuat (maks 50 karakter)." },
            caption: { type: "string", description: "Subtitle/narasi ringkas di bagian bawah layar (maks 130 karakter)." },
            keyPoints: {
              type: "array",
              description: "2 sampai 3 poin kunci singkat untuk ditampilkan sebagai kartu visual di adegan.",
              items: { type: "string" }
            },
            narrationScript: { type: "string", description: "Narasi lengkap Bahasa Indonesia untuk voice-over adegan." }
          },
          required: ["badge", "heading", "caption", "keyPoints", "narrationScript"]
        }
      }
    },
    required: ["title", "subtitle", "scenes"]
  };
  try {
    const rawProject = await generateJsonWithGemini({
      prompt: `Rancang proyek video motion graphics edukasi dalam Bahasa Indonesia berdasarkan prompt berikut:
"${parsed.data.prompt}"
${parsed.data.contextTitle ? `Konteks: ${parsed.data.contextTitle}` : ""}
Ketentuan:
- Buat tepat ${parsed.data.sceneCount} adegan (adegan 1 = pembuka/hook, tengah = inti materi/contoh, terakhir = kesimpulan/ajakan).
- Gaya visual: ${parsed.data.theme}.
- Rasio layar: ${parsed.data.aspectRatio}.
- Semua teks harus singkat, padat, rapi saat ditampilkan di layar video, dan akurat secara edukatif.`,
      systemInstruction: "Anda adalah produser & sutradara video motion graphics pendidikan SMAN 2 Buay Bahuga, Way Kanan, Lampung. Kembalikan JSON terstruktur sesuai skema dalam Bahasa Indonesia baku, ringkas, menarik, dan bebas informasi fiktif.",
      schema: jsonSchema,
      thinkingLevel: "low"
    });
    const palettes = themePalettes[parsed.data.theme] || themePalettes.edukasi;
    const rawScenes = Array.isArray(rawProject.scenes) ? rawProject.scenes.slice(0, parsed.data.sceneCount) : [];
    if (rawScenes.length === 0) {
      throw new Error("AI tidak mengembalikan adegan video yang dapat dirender.");
    }
    const scenes = rawScenes.map((s, idx) => ({
      sceneNumber: idx + 1,
      durationSec: parsed.data.durationPerScene,
      badge: String(s.badge || `ADEGAN ${idx + 1}`).slice(0, 28),
      heading: String(s.heading || `Bagian ${idx + 1}`).slice(0, 72),
      caption: String(s.caption || s.narrationScript || "").slice(0, 180),
      keyPoints: Array.isArray(s.keyPoints) ? s.keyPoints.map((p) => String(p).trim()).filter(Boolean).slice(0, 3) : [],
      narrationScript: String(s.narrationScript || s.caption || "").trim(),
      palette: palettes[idx % palettes.length],
      visualStyle: visualStyles[idx % visualStyles.length],
      cameraMotion: motions[idx % motions.length]
    }));
    res.json({
      project: {
        title: String(rawProject.title || "Video Pembelajaran AI").slice(0, 80),
        subtitle: String(rawProject.subtitle || "SMAN 2 Buay Bahuga").slice(0, 120),
        aspectRatio: parsed.data.aspectRatio,
        theme: parsed.data.theme,
        scenes
      },
      model: "gemini-helium"
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal membuat rancangan adegan video.";
    res.status(502).json({ error: "AI_VIDEO_ERROR", message });
  }
});
app.post("/api/ai/transcribe-notulen", async (req, res) => {
  const schema = z.object({
    images: z.array(
      z.object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        dataBase64: z.string().min(40, "Data gambar tidak valid.")
      })
    ).min(1, "Unggah minimal 1 foto buku rapat.").max(5, "Maksimal 5 foto halaman buku rapat sekaligus."),
    meetingTitle: z.string().max(200).optional(),
    meetingType: z.string().max(120).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format foto notulen tidak valid."
    });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const jsonSchema = {
    type: "object",
    properties: {
      suggestedTitle: {
        type: "string",
        description: "Judul/agenda rapat yang terbaca dari buku rapat (kosongkan jika tidak tertulis)."
      },
      suggestedDate: {
        type: "string",
        description: "Tanggal rapat yang terbaca dalam format YYYY-MM-DD jika ada, atau string kosong."
      },
      suggestedTime: {
        type: "string",
        description: "Waktu/jam rapat yang terbaca jika ada, atau string kosong."
      },
      suggestedLocation: {
        type: "string",
        description: "Tempat/ruang rapat yang terbaca jika ada, atau string kosong."
      },
      participants: {
        type: "string",
        description: "Daftar peserta/hadir rapat yang terbaca, pisahkan dengan koma atau baris baru."
      },
      pembahasan: {
        type: "string",
        description: "Poin-poin pembahasan rapat dalam Bahasa Indonesia baku dan rapi (gunakan penomoran)."
      },
      keputusan: {
        type: "string",
        description: "Keputusan atau kesimpulan rapat yang disepakati (gunakan penomoran)."
      },
      tindakLanjut: {
        type: "string",
        description: "Rencana tindak lanjut, penanggung jawab, atau batas waktu jika tertulis."
      },
      rawTranscript: {
        type: "string",
        description: "Transkrip lengkap asli yang terbaca dari seluruh foto berurutan."
      }
    },
    required: ["pembahasan", "keputusan", "tindakLanjut", "rawTranscript"]
  };
  try {
    const result = await generateMultimodalJsonWithGemini({
      images: parsed.data.images,
      prompt: `Baca dan transkripsikan seluruh isi catatan rapat (tulisan tangan maupun cetak) pada ${parsed.data.images.length} foto halaman buku rapat berikut secara teliti.
Konteks tambahan dari pengguna (jika ada):
- Judul rapat: ${parsed.data.meetingTitle || "(belum diisi)"}
- Jenis rapat: ${parsed.data.meetingType || "(umum)"}

Ketentuan wajib:
1. Transkripsikan apa adanya tanpa mengarang nama, angka, tanggal, atau keputusan yang tidak terlihat di foto.
2. Jika ada kata yang sulit dibaca/buram, tandai dengan [kurang jelas] agar notulis dapat memeriksa kembali.
3. Rapikan menjadi notulen resmi Bahasa Indonesia baku yang terstruktur ke dalam bagian pembahasan, keputusan, dan tindakLanjut.
4. Kembalikan seluruh teks mentah berurutan di rawTranscript.`,
      systemInstruction: "Anda adalah notulis resmi SMA Negeri 2 Buay Bahuga, Way Kanan, Lampung. Tugas Anda membaca foto catatan buku rapat (tulisan tangan Bahasa Indonesia) dan menyusunnya menjadi notulen resmi yang akurat, rapi, dan siap diekspor ke Word/PDF. Dilarang menambahkan fakta fiktif.",
      schema: jsonSchema,
      thinkingLevel: "low"
    });
    res.json({
      data: result,
      notice: "Transkrip foto disusun dengan bantuan AI. Mohon periksa kembali ejaan, nama, dan angka sebelum disahkan."
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal membaca teks dari foto buku rapat.";
    res.status(502).json({ error: "AI_OCR_ERROR", message });
  }
});
app.post("/api/ai/transcribe-perjanjian", async (req, res) => {
  const schema = z.object({
    images: z.array(
      z.object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        dataBase64: z.string().min(40, "Data gambar tidak valid.")
      })
    ).min(1, "Unggah minimal 1 foto surat perjanjian bermaterai.").max(5, "Maksimal 5 foto halaman surat perjanjian sekaligus."),
    studentName: z.string().max(150).optional(),
    className: z.string().max(40).optional()
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "VALIDATION_ERROR",
      message: parsed.error.issues[0]?.message || "Format foto surat perjanjian tidak valid."
    });
    return;
  }
  if (!isGeminiConfigured()) {
    res.status(503).json({
      error: "GEMINI_NOT_CONFIGURED",
      message: "GEMINI_API_KEY belum tersedia pada server. Periksa panel Settings > Secrets."
    });
    return;
  }
  const jsonSchema = {
    type: "object",
    properties: {
      studentName: { type: "string", description: "Nama siswa yang tertera di surat (kosong jika tidak terbaca)." },
      className: { type: "string", description: "Kelas siswa yang tertera (contoh: X1, XI2, XII3)." },
      nisn: { type: "string", description: "NISN jika tertulis pada surat." },
      parentName: { type: "string", description: "Nama orang tua/wali yang menandatangani." },
      agreementDate: { type: "string", description: "Tanggal surat format YYYY-MM-DD jika terbaca, atau string kosong." },
      materaiInfo: { type: "string", description: "Keterangan materai yang terlihat pada foto (misal: Materai Rp 10.000 tertempel & tertandatangani)." },
      pointsAtAgreement: { type: "string", description: "Jumlah poin pelanggaran jika tercantum di surat." },
      violationSummary: { type: "string", description: "Ringkasan pelanggaran atau latar belakang dibuatnya surat perjanjian." },
      statementPoints: { type: "string", description: "Isi poin-poin janji / pernyataan tertulis siswa dan orang tua dalam Bahasa Indonesia baku." },
      sanctionClause: { type: "string", description: "Sanksi atau konsekuensi yang tertulis apabila siswa melanggar perjanjian kembali." },
      witnesses: { type: "string", description: "Nama saksi atau pembina (Wali Kelas, BK, Kesiswaan) yang tertulis pada surat." },
      rawTranscript: { type: "string", description: "Transkrip lengkap asli dari seluruh halaman foto surat perjanjian." }
    },
    required: ["statementPoints", "rawTranscript"]
  };
  try {
    const result = await generateMultimodalJsonWithGemini({
      images: parsed.data.images,
      prompt: `Baca dan transkripsikan seluruh isi surat perjanjian tertulis bermaterai pada ${parsed.data.images.length} foto berikut secara akurat.
Konteks tambahan (jika ada):
- Nama siswa: ${parsed.data.studentName || "(belum diisi)"}
- Kelas: ${parsed.data.className || "(belum diisi)"}

Ketentuan wajib:
1. Transkripsikan apa adanya tanpa mengarang nama, nomor surat, NISN, poin, atau kalimat perjanjian yang tidak terlihat.
2. Tandai kata yang sulit dibaca dengan [kurang jelas] agar Waka Kesiswaan/pembina dapat memeriksa ulang.
3. Deteksi apakah terdapat materai fisik (misal Rp 10.000) dan jelaskan statusnya secara singkat di materaiInfo.
4. Rapikan isi janji/pernyataan ke statementPoints dan konsekuensi ke sanctionClause dalam Bahasa Indonesia baku.`,
      systemInstruction: "Anda adalah petugas administrasi kesiswaan resmi SMA Negeri 2 Buay Bahuga, Way Kanan, Lampung. Baca foto surat perjanjian tertulis bermaterai dengan teliti dan hasilkan data terstruktur Bahasa Indonesia baku tanpa menambahkan fakta fiktif.",
      schema: jsonSchema,
      thinkingLevel: "low"
    });
    res.json({
      data: result,
      notice: "Transkrip foto surat perjanjian disusun dengan bantuan AI. Mohon periksa kembali identitas, poin, dan isi kesepakatan sebelum disimpan atau dicetak."
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal membaca teks dari foto surat perjanjian.";
    res.status(502).json({ error: "AI_OCR_ERROR", message });
  }
});
app.all("/api/*", (_req, res) => {
  res.status(404).json({ error: "API_NOT_FOUND", message: "Endpoint API tidak ditemukan." });
});
app.use((err, _req, res, _next) => {
  console.error("Server error:", err);
  if (res.headersSent) return;
  res.status(500).json({
    error: "INTERNAL_SERVER_ERROR",
    message: "Terjadi kendala sementara di server. Silakan ulangi beberapa saat lagi."
  });
});
async function start() {
  const httpServer = http.createServer(app);
  httpServer.keepAliveTimeout = 65e3;
  httpServer.headersTimeout = 66e3;
  if (process.env.NODE_ENV !== "production") {
    const { createServer } = await import("vite");
    const hmrEnabled = process.env.DISABLE_HMR !== "true";
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: hmrEnabled,
        ws: { server: httpServer }
      },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(
      express.static(distDir, {
        maxAge: "30d",
        etag: true,
        setHeaders: (res, filePath) => {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (filePath.endsWith("index.html") || filePath.endsWith("sw.js")) {
            res.setHeader("Cache-Control", "no-cache");
          }
        }
      })
    );
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.resolve(distDir, "index.html"));
    });
  }
  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Administrasi Guru SMAN 2 Buay Bahuga berjalan di http://0.0.0.0:${PORT}`);
  });
}
start().catch((err) => {
  console.error("Gagal memulai server:", err);
  process.exit(1);
});
