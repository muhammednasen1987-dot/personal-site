import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const root = process.cwd();
const rootRequire = createRequire(path.join(root, "package.json"));
const ts = rootRequire("typescript");

const moduleCache = new Map();

function resolveTsFile(basePath) {
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    `${basePath}.js`,
    path.join(basePath, "index.ts"),
    path.join(basePath, "index.tsx"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  throw new Error(`Unable to resolve module: ${basePath}`);
}

function loadTsModule(filePath) {
  const resolved = resolveTsFile(filePath);
  if (moduleCache.has(resolved)) {
    return moduleCache.get(resolved).exports;
  }

  const source = fs.readFileSync(resolved, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    fileName: resolved,
  });

  const mod = { exports: {} };
  moduleCache.set(resolved, mod);

  const localNativeRequire = createRequire(resolved);
  const localRequire = (specifier) => {
    if (specifier.startsWith("@/")) {
      return loadTsModule(path.join(root, "src", specifier.slice(2)));
    }
    if (specifier.startsWith(".")) {
      return loadTsModule(path.resolve(path.dirname(resolved), specifier));
    }
    return localNativeRequire(specifier);
  };

  const evaluator = new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    outputText
  );
  evaluator(mod.exports, localRequire, mod, resolved, path.dirname(resolved));
  return mod.exports;
}

const knowledgeMod = loadTsModule(path.join(root, "src/lib/assistant/knowledge.ts"));
const promptMod = loadTsModule(path.join(root, "src/lib/assistant/prompt.ts"));
const groqMod = loadTsModule(path.join(root, "src/lib/assistant/groq.ts"));

function makeJsonResponse(status, body, headers = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
  });
}

function makeGroqOk(content, finishReason = "stop") {
  return makeJsonResponse(200, {
    choices: [
      {
        index: 0,
        message: { role: "assistant", content },
        finish_reason: finishReason,
      },
    ],
  });
}

function estimateTokens(text, locale) {
  return Math.ceil(text.length / (locale === "ar" ? 3 : 4));
}

const tests = [];
function test(name, fn) {
  tests.push({ name, fn });
}

// 1. Token diet & prompt quality rules
test("knowledge block meets token budget (<= 1000 est. tokens) and keeps essential facts per locale", () => {
  const expectedTitles = {
    ar: ["طبيب", "فيترين", "wa-platform", "دروس خالد"],
    en: ["Tabib", "Vitrin", "wa-platform", "Khaled's Lessons"],
    tr: ["Tabib", "Vitrin", "wa-platform", "Halid'in Dersleri"],
  };

  for (const locale of ["ar", "en", "tr"]) {
    const kb = knowledgeMod.getKnowledgeBlock(locale);
    const est = estimateTokens(kb, locale);
    assert.ok(
      est <= 1000,
      `[${locale}] knowledge block estimated ${est} tokens (chars=${kb.length}), expected <= 1000`
    );

    for (const slug of ["tabib", "vitrin", "wa-platform", "khaled-lessons"]) {
      assert.ok(kb.includes(`slug:${slug}`), `[${locale}] missing slug:${slug}`);
    }
    for (const title of expectedTitles[locale]) {
      assert.ok(kb.includes(title), `[${locale}] missing localized title "${title}"`);
    }
    assert.ok(kb.includes("https://tabib.muhammednasen.com/"), `[${locale}] missing tabib liveUrl`);
    assert.ok(kb.includes("https://store.muhammednasen.com/shop"), `[${locale}] missing vitrin liveUrl`);
    assert.ok(kb.includes("syria4future@gmail.com"), `[${locale}] missing email`);

    const prompt = promptMod.buildSystemPrompt(locale);
    assert.ok(prompt.includes("never repeat or quote"), `[${locale}] missing no-echo rule`);
    assert.ok(prompt.includes("localized titles"), `[${locale}] missing localized title rule`);
    assert.ok(prompt.includes("•"), `[${locale}] missing bullet formatting rule`);
    assert.ok(prompt.includes("Plain text only"), `[${locale}] missing plain-text no-Markdown rule`);
    assert.ok(prompt.includes("automated"), `[${locale}] missing automated disclosure rule`);
    assert.ok(prompt.includes("[[contact]]"), `[${locale}] missing contact marker guidance`);
    for (const title of expectedTitles[locale]) {
      assert.ok(
        prompt.includes(title),
        `[${locale}] prompt should list localized title "${title}"`
      );
    }
  }
});

// 2. Marker parsing
test("parseAssistantOutput extracts valid projects, contact flag, and strips markers/dangling brackets", () => {
  const parsed = promptMod.parseAssistantOutput(
    "يمكنني بناء متجر إلكتروني متعدد اللغات مثل فيترين، ونظام عيادة مثل طبيب.\n[[projects: vitrin, unknown-slug, tabib, vitrin, wa-platform, khaled-lessons]]\n[[contact]]",
    "ar"
  );
  assert.ok(parsed);
  assert.deepEqual(parsed.projects, ["vitrin", "tabib", "wa-platform"]);
  assert.equal(parsed.suggestContact, true);
  assert.ok(!parsed.reply.includes("[["));
  assert.ok(parsed.reply.includes("فيترين"));
  assert.ok(parsed.reply.includes("طبيب"));

  const noContact = promptMod.parseAssistantOutput(
    "Here is an overview.\n[[projects: khaled-lessons]]\n[[contact: false]]",
    "en"
  );
  assert.ok(noContact);
  assert.deepEqual(noContact.projects, ["khaled-lessons"]);
  assert.equal(noContact.suggestContact, false);

  const dangling = promptMod.parseAssistantOutput(
    "Tabib is a clinic management platform.\n[[projects: tab",
    "en"
  );
  assert.ok(dangling);
  assert.deepEqual(dangling.projects, []);
  assert.equal(dangling.reply, "Tabib is a clinic management platform.");
  assert.ok(!dangling.reply.includes("[["));

  const headingAndFence = promptMod.parseAssistantOutput(
    "### Services\n```txt\nWeb systems\n```\n[[projects: tabib]]",
    "en"
  );
  assert.ok(headingAndFence);
  assert.equal(headingAndFence.reply, "Services\n\nWeb systems");
  assert.ok(!headingAndFence.reply.includes("###"));
  assert.ok(!headingAndFence.reply.includes("```"));

  assert.equal(
    promptMod.parseAssistantOutput("[[projects: tabib]] [[contact]]", "en"),
    null
  );
});

// 2a. Tolerant, bounded marker parsing (malformed, unclosed, single-bracket, debris)
test("parseAssistantOutput recovers malformed, unclosed, and single-bracket markers without swallowing prose", () => {
  // Exact live Turkish repro: unclosed [[projects: wa-platform mid-sentence followed by prose and [[contact]]
  const reproRaw =
    "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi ve proje kapsamı için [[projects: wa-platform lütfen iletişime geçin.\n[[contact]]";
  const repro = promptMod.parseAssistantOutput(reproRaw, "tr");
  assert.ok(repro);
  assert.equal(
    repro.reply,
    "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi ve proje kapsamı için lütfen iletişime geçin."
  );
  assert.deepEqual(repro.projects, ["wa-platform"]);
  assert.equal(repro.suggestContact, true);

  // Unclosed [[projects: mid-sentence with no subsequent ]] marker at all
  const unclosedMidOnly = promptMod.parseAssistantOutput(
    "Detaylı bilgi için [[projects: wa-platform lütfen iletişime geçin.",
    "tr"
  );
  assert.ok(unclosedMidOnly);
  assert.equal(
    unclosedMidOnly.reply,
    "Detaylı bilgi için lütfen iletişime geçin."
  );
  assert.deepEqual(unclosedMidOnly.projects, ["wa-platform"]);
  assert.equal(unclosedMidOnly.suggestContact, false);

  // Single closing bracket "]" and ")]" variants (case-insensitive slugs)
  const singleClose = promptMod.parseAssistantOutput(
    "Tabib ve Vitrin örneklerini inceleyebilirsiniz.\n[[projects: tabib, vitrin]",
    "tr"
  );
  assert.ok(singleClose);
  assert.equal(
    singleClose.reply,
    "Tabib ve Vitrin örneklerini inceleyebilirsiniz."
  );
  assert.deepEqual(singleClose.projects, ["tabib", "vitrin"]);
  assert.equal(singleClose.suggestContact, false);

  const parenBracketClose = promptMod.parseAssistantOutput(
    "Explore both demos.\n[[PROJECTS: WA-PLATFORM, Tabib)]",
    "en"
  );
  assert.ok(parenBracketClose);
  assert.equal(parenBracketClose.reply, "Explore both demos.");
  assert.deepEqual(parenBracketClose.projects, ["wa-platform", "tabib"]);
  assert.equal(parenBracketClose.suggestContact, false);

  // Unclosed [[projects: tabib at end of text extracts the valid slug cleanly
  const unclosedAtEnd = promptMod.parseAssistantOutput(
    "Tabib is a clinic management platform.\n[[projects: tabib",
    "en"
  );
  assert.ok(unclosedAtEnd);
  assert.equal(unclosedAtEnd.reply, "Tabib is a clinic management platform.");
  assert.deepEqual(unclosedAtEnd.projects, ["tabib"]);
  assert.equal(unclosedAtEnd.suggestContact, false);

  // Mid-sentence [[contact]] and unclosed [[contact join surrounding prose with a single space
  const midSentenceContact = promptMod.parseAssistantOutput(
    "Detaylı bilgi için [[contact]] iletişime geçin.",
    "tr"
  );
  assert.ok(midSentenceContact);
  assert.equal(
    midSentenceContact.reply,
    "Detaylı bilgi için iletişime geçin."
  );
  assert.deepEqual(midSentenceContact.projects, []);
  assert.equal(midSentenceContact.suggestContact, true);

  const unclosedContactMid = promptMod.parseAssistantOutput(
    "Detaylı bilgi için [[contact iletişime geçin.\n[[projects: tabib]]",
    "tr"
  );
  assert.ok(unclosedContactMid);
  assert.equal(
    unclosedContactMid.reply,
    "Detaylı bilgi için iletişime geçin."
  );
  assert.deepEqual(unclosedContactMid.projects, ["tabib"]);
  assert.equal(unclosedContactMid.suggestContact, true);

  // Single-bracket marker variants: [projects: tabib] and [contact]
  const singleBracket = promptMod.parseAssistantOutput(
    "Tabib klinik yönetimi için hazırlanmıştır.\n[projects: tabib]\n[contact]",
    "tr"
  );
  assert.ok(singleBracket);
  assert.equal(
    singleBracket.reply,
    "Tabib klinik yönetimi için hazırlanmıştır."
  );
  assert.deepEqual(singleBracket.projects, ["tabib"]);
  assert.equal(singleBracket.suggestContact, true);

  const singleBracketFalse = promptMod.parseAssistantOutput(
    "Check wa-platform.\n[project: wa-platform]\n[contact: false]",
    "en"
  );
  assert.ok(singleBracketFalse);
  assert.equal(singleBracketFalse.reply, "Check wa-platform.");
  assert.deepEqual(singleBracketFalse.projects, ["wa-platform"]);
  assert.equal(singleBracketFalse.suggestContact, false);

  // Two complete markers on separate lines (existing behaviour)
  const twoComplete = promptMod.parseAssistantOutput(
    "Tabib is a clinic demo.\n[[projects: tabib, vitrin]]\n[[contact]]",
    "en"
  );
  assert.ok(twoComplete);
  assert.equal(twoComplete.reply, "Tabib is a clinic demo.");
  assert.deepEqual(twoComplete.projects, ["tabib", "vitrin"]);
  assert.equal(twoComplete.suggestContact, true);

  // Normal prose with single brackets stays untouched; Markdown [Contact](/contact) still works
  const proseBrackets = promptMod.parseAssistantOutput(
    "Detaylı bilgi için [iletişim sayfası] üzerinden ulaşabilir veya [contact sayfası] ile [projects listesi] bölümlerini inceleyebilirsiniz.\n[[contact]]",
    "tr"
  );
  assert.ok(proseBrackets);
  assert.equal(
    proseBrackets.reply,
    "Detaylı bilgi için [iletişim sayfası] üzerinden ulaşabilir veya [contact sayfası] ile [projects listesi] bölümlerini inceleyebilirsiniz."
  );
  assert.deepEqual(proseBrackets.projects, []);
  assert.equal(proseBrackets.suggestContact, true);

  const markdownContactLink = promptMod.parseAssistantOutput(
    "Use [Contact](/contact) to send your project scope.\n[[contact]]",
    "en"
  );
  assert.ok(markdownContactLink);
  assert.equal(
    markdownContactLink.reply,
    "Use Contact: /contact to send your project scope."
  );
  assert.equal(markdownContactLink.suggestContact, true);

  // Leftover [[ / ]] debris removed while keeping prose, and maxProjects cap drops extra slugs without leaking them
  const debrisAndCap = promptMod.parseAssistantOutput(
    "Detaylı bilgi için [[lütfen iletişime geçin.]] [[projects: tabib, vitrin]] [[projects: wa-platform, khaled-lessons teşekkürler.",
    "tr"
  );
  assert.ok(debrisAndCap);
  assert.equal(
    debrisAndCap.reply,
    "Detaylı bilgi için lütfen iletişime geçin. teşekkürler."
  );
  assert.deepEqual(debrisAndCap.projects, ["tabib", "vitrin", "wa-platform"]);
  assert.ok(!debrisAndCap.reply.includes("[["));
  assert.ok(!debrisAndCap.reply.includes("]]"));
});

// 2b. Reply cleanup: live defects, slugs in prose, URLs, wa-platform, empty bullets
test("parseAssistantOutput cleans the exact two live reply defects while preserving markers and URLs", () => {
  // Live example 1: Arabic clinic answer with parenthesised raw slug + subdomain URL
  const liveArabicRaw =
    "• نظام إدارة عيادات (tabib) متاح للتجربة على https://tabib.muhammednasen.com/\n[[projects: tabib]]";
  const liveArabic = promptMod.parseAssistantOutput(liveArabicRaw, "ar");
  assert.ok(liveArabic);
  assert.equal(
    liveArabic.reply,
    "• نظام إدارة عيادات متاح للتجربة على https://tabib.muhammednasen.com/"
  );
  assert.deepEqual(liveArabic.projects, ["tabib"]);
  assert.equal(liveArabic.suggestContact, false);

  // Live example 2: Turkish answer ending with trailing empty bullets
  const liveTurkishRaw =
    "... lütfen iletişim sayfasından bilgi alın. •  •";
  const liveTurkish = promptMod.parseAssistantOutput(liveTurkishRaw, "tr");
  assert.ok(liveTurkish);
  assert.equal(liveTurkish.reply, "... lütfen iletişim sayfasından bilgi alın.");
  assert.deepEqual(liveTurkish.projects, []);
  assert.equal(liveTurkish.suggestContact, false);

  // Live example 2 variant where stripped markers left trailing empty bullets
  const liveTurkishWithMarkers = promptMod.parseAssistantOutput(
    "... lütfen iletişim sayfasından bilgi alın. • [[projects: tabib]] • [[contact]]",
    "tr"
  );
  assert.ok(liveTurkishWithMarkers);
  assert.equal(
    liveTurkishWithMarkers.reply,
    "... lütfen iletişim sayfasından bilgi alın."
  );
  assert.deepEqual(liveTurkishWithMarkers.projects, ["tabib"]);
  assert.equal(liveTurkishWithMarkers.suggestContact, true);
});

test("parseAssistantOutput localizes project slugs per locale, keeps wa-platform verbatim, and protects URLs/domains/markers", () => {
  // Parenthesised slugs removed cleanly next to other text (ASCII, fullwidth, punctuation, slug: prefix)
  const arParens = promptMod.parseAssistantOutput(
    "طبيب (tabib)، وفيترين（vitrin）ودروس خالد (slug: khaled-lessons).",
    "ar"
  );
  assert.ok(arParens);
  assert.equal(arParens.reply, "طبيب، وفيترين ودروس خالد.");

  // Simple parenthesised example
  assert.equal(
    promptMod.parseAssistantOutput("طبيب (tabib)", "ar")?.reply,
    "طبيب"
  );

  // Standalone parenthesised slug with no surrounding text stays non-empty and localizes
  assert.equal(
    promptMod.parseAssistantOutput("(tabib)", "ar")?.reply,
    "(طبيب)"
  );

  // Bare standalone slugs replaced with localized titles per locale (case-insensitive)
  assert.equal(
    promptMod.parseAssistantOutput(
      "جرّب tabib أو VITRIN أو khaled-lessons مباشرة.",
      "ar"
    )?.reply,
    "جرّب طبيب أو فيترين أو دروس خالد مباشرة."
  );

  assert.equal(
    promptMod.parseAssistantOutput(
      "Explore tabib, VITRIN, and khaled-lessons today.\n[[projects: tabib, vitrin, khaled-lessons]]",
      "en"
    )?.reply,
    "Explore Tabib, Vitrin, and Khaled's Lessons today."
  );

  const trLocalized = promptMod.parseAssistantOutput(
    "tabib, vitrin ve khaled-lessons projelerini inceleyebilirsiniz. Ayrıca vitrinde yeni ürünler var.\n[[projects: khaled-lessons]]",
    "tr"
  );
  assert.ok(trLocalized);
  assert.equal(
    trLocalized.reply,
    "Tabib, Vitrin ve Halid'in Dersleri projelerini inceleyebilirsiniz. Ayrıca vitrinde yeni ürünler var."
  );
  assert.deepEqual(trLocalized.projects, ["khaled-lessons"]);

  // English/Turkish parenthesised raw slug removed, while valid localized title in parens is kept
  assert.equal(
    promptMod.parseAssistantOutput(
      "Khaled's Lessons (khaled-lessons) and a clinic system (Tabib) plus Tabib (tabib).",
      "en"
    )?.reply,
    "Khaled's Lessons and a clinic system (Tabib) plus Tabib."
  );
  assert.equal(
    promptMod.parseAssistantOutput(
      "Halid'in Dersleri (khaled-lessons) ve Tabib (tabib).",
      "tr"
    )?.reply,
    "Halid'in Dersleri ve Tabib."
  );

  // wa-platform stays verbatim across all locales
  for (const locale of ["ar", "en", "tr"]) {
    const wa = promptMod.parseAssistantOutput(
      "wa-platform (wa-platform)\n[[projects: wa-platform]]",
      locale
    );
    assert.ok(wa);
    assert.equal(wa.reply, "wa-platform (wa-platform)");
    assert.deepEqual(wa.projects, ["wa-platform"]);
  }

  // URLs, bare domains, and site paths containing slugs stay untouched
  const urlCheck = promptMod.parseAssistantOutput(
    "جرّب tabib على https://tabib.muhammednasen.com/ أو tabib.muhammednasen.com أو /work/tabib.",
    "ar"
  );
  assert.ok(urlCheck);
  assert.equal(
    urlCheck.reply,
    "جرّب طبيب على https://tabib.muhammednasen.com/ أو tabib.muhammednasen.com أو /work/tabib."
  );

  // Direct cleanAssistantReply call must not alter slugs inside [[...]] markers
  assert.equal(
    promptMod.cleanAssistantReply("جرّب tabib [[projects: tabib]]", "ar"),
    "جرّب طبيب [[projects: tabib]]"
  );

  // Hyphenated non-slug identifiers are not broken by word boundaries
  assert.equal(
    promptMod.parseAssistantOutput("Custom tabib-demo setup.", "ar")?.reply,
    "Custom tabib-demo setup."
  );
});

test("parseAssistantOutput removes empty bullets while normalizing ASCII bullets and keeping hyphens intact", () => {
  // Empty-bullet-only lines of all bullet types removed; "-" and "*" bullets normalize to "•"
  const mixedBullets = promptMod.parseAssistantOutput(
    [
      "الخدمات:",
      "• أنظمة ويب مخصصة   ",
      "•",
      "·  ·",
      "- ",
      "*",
      "–",
      "• أتمتة واتساب عبر wa-platform •  •",
      "- خطة عمل end-to-end لعام 2025-2026 -",
      "* متابعة لـ 10-20 مستخدماً *",
      "· واجهة سريعة ·",
      "– عرض تجريبي –",
      "",
      "",
      "",
      "تواصل معنا للمزيد. •  ",
    ].join("\n"),
    "ar"
  );
  assert.ok(mixedBullets);
  assert.equal(
    mixedBullets.reply,
    [
      "الخدمات:",
      "• أنظمة ويب مخصصة",
      "• أتمتة واتساب عبر wa-platform",
      "• خطة عمل end-to-end لعام 2025-2026",
      "• متابعة لـ 10-20 مستخدماً",
      "· واجهة سريعة",
      "– عرض تجريبي",
      "",
      "تواصل معنا للمزيد.",
    ].join("\n")
  );

  // Inline normal bullets kept; trailing empty bullets dropped
  assert.equal(
    promptMod.parseAssistantOutput("• Item 1 • Item 2 •", "en")?.reply,
    "• Item 1 • Item 2"
  );

  // Duplicate empty symbol bullets collapsed cleanly
  assert.equal(
    promptMod.parseAssistantOutput("•  • Item 1\nItem A •  • Item B", "en")?.reply,
    "• Item 1\nItem A • Item B"
  );

  // Bullet-only remainder after stripping markers returns null
  assert.equal(
    promptMod.parseAssistantOutput("• [[projects: tabib]]\n• [[contact]]", "en"),
    null
  );
});

test("cleanAssistantReply strips Markdown emphasis, backticks, and links while protecting bullets, snake_case, URLs, and math", () => {
  // Live Turkish defect: **wa-platform** must become plain wa-platform with no asterisks
  const liveTurkishBold = promptMod.parseAssistantOutput(
    "WhatsApp otomasyonu için **wa-platform** çözümümüzü sunuyoruz.\n[[projects: wa-platform]]",
    "tr"
  );
  assert.ok(liveTurkishBold);
  assert.equal(
    liveTurkishBold.reply,
    "WhatsApp otomasyonu için wa-platform çözümümüzü sunuyoruz."
  );
  assert.ok(!liveTurkishBold.reply.includes("*"));
  assert.ok(liveTurkishBold.reply.includes("wa-platform"));
  assert.deepEqual(liveTurkishBold.projects, ["wa-platform"]);

  // Emphasis forms: **text**, __x__, ***text***, ___text___, *x*, _x_, nested, and Turkish/Arabic affixes
  assert.equal(
    promptMod.cleanAssistantReply(
      "__x__ and *x* and _x_ and **bold** and ***triple*** and ___under___.",
      "en"
    ),
    "x and x and x and bold and triple and under."
  );
  assert.equal(
    promptMod.cleanAssistantReply(
      "**wa-platform**'u ve **bold with *italic* inside** ile **_mixed_** kullanın.",
      "tr"
    ),
    "wa-platform'u ve bold with italic inside ile mixed kullanın."
  );
  assert.equal(
    promptMod.cleanAssistantReply(
      "لـ**wa-platform** وتجربة **tabib** مع طبيب (**tabib**).",
      "ar"
    ),
    "لـwa-platform وتجربة طبيب مع طبيب."
  );

  // Inline code backticks
  assert.equal(
    promptMod.cleanAssistantReply(
      "Use `wa-platform`, ``Tabib``, and `npm run build` or `/work/tabib`.",
      "en"
    ),
    "Use wa-platform, Tabib, and npm run build or /work/tabib."
  );

  // Markdown links keep URLs intact (including underscores) and strip emphasis in/around labels
  assert.equal(
    promptMod.cleanAssistantReply(
      "Try [Tabib demo](https://tabib.muhammednasen.com/) or [Docs](https://example.com/api_v2/my_guide).",
      "en"
    ),
    "Try Tabib demo: https://tabib.muhammednasen.com/ or Docs: https://example.com/api_v2/my_guide."
  );
  assert.equal(
    promptMod.cleanAssistantReply(
      "See [**wa-platform**](https://muhammednasen.com/work/wa-platform), **[Tabib](https://tabib.muhammednasen.com/)**, and [Contact](/contact).",
      "en"
    ),
    "See wa-platform: https://muhammednasen.com/work/wa-platform, Tabib: https://tabib.muhammednasen.com/, and Contact: /contact."
  );
  assert.equal(
    promptMod.cleanAssistantReply(
      "جرّب [tabib](https://tabib.muhammednasen.com/) مباشرة.",
      "ar"
    ),
    "جرّب طبيب: https://tabib.muhammednasen.com/ مباشرة."
  );
  assert.equal(
    promptMod.cleanAssistantReply(
      "Direct [https://tabib.muhammednasen.com/](https://tabib.muhammednasen.com/) link.",
      "en"
    ),
    "Direct https://tabib.muhammednasen.com/ link."
  );

  // Line-leading "- item" and "* item" bullets normalize to "• item" and never break as emphasis
  assert.equal(
    promptMod.cleanAssistantReply(
      [
        "- item one",
        "* item two",
        "• item three",
        "* **wa-platform** with *italic* text",
        "* *emphasized* start",
      ].join("\n"),
      "en"
    ),
    [
      "• item one",
      "• item two",
      "• item three",
      "• wa-platform with italic text",
      "• emphasized start",
    ].join("\n")
  );

  // snake_case, URLs/emails with underscores, and markers remain unchanged
  assert.equal(
    promptMod.cleanAssistantReply(
      "Keep snake_case, my_var_name, foo_bar + baz_qux, foo__bar__baz, https://example.com/my_path/foo_bar?a_b=1, first_last@example.com, and [[projects: wa-platform]].",
      "en"
    ),
    "Keep snake_case, my_var_name, foo_bar + baz_qux, foo__bar__baz, https://example.com/my_path/foo_bar?a_b=1, first_last@example.com, and [[projects: wa-platform]]."
  );

  // Emphasis wrapping URLs/emails strips outer delimiters while keeping URL/email intact
  assert.equal(
    promptMod.cleanAssistantReply(
      "Visit **https://tabib.muhammednasen.com/**, _https://example.com/a_b_, `https://example.com/c_d`, or **syria4future@gmail.com**. Check **https://tabib.muhammednasen.com/**.",
      "en"
    ),
    "Visit https://tabib.muhammednasen.com/, https://example.com/a_b, https://example.com/c_d, or syria4future@gmail.com. Check https://tabib.muhammednasen.com/."
  );

  // Stray and arithmetic asterisks remain unchanged
  assert.equal(
    promptMod.cleanAssistantReply(
      "Result: 5 * 3 = 15, 2 * 4 * 6, 5*3 + 2*4, a*b*c, and 2 ** 3 ** 4.",
      "en"
    ),
    "Result: 5 * 3 = 15, 2 * 4 * 6, 5*3 + 2*4, a*b*c, and 2 ** 3 ** 4."
  );
});

// 3. History budget
test("prepareMessagesForGroq keeps at most 6 messages and truncates older assistant replies to <= 300 chars", () => {
  const longOlder1 = `Older reply one ${"word ".repeat(90)}end1`;
  const longOlder2 = `Older reply two ${"item ".repeat(90)}end2`;
  const longRecent = `Latest assistant reply ${"detail ".repeat(65)}tail`;

  const tenMessages = [
    { role: "user", content: "u1" },
    { role: "assistant", content: "a1" },
    { role: "user", content: "u2" },
    { role: "assistant", content: "a2" },
    { role: "assistant", content: longOlder1 },
    { role: "user", content: "u3" },
    { role: "assistant", content: longOlder2 },
    { role: "user", content: "u4" },
    { role: "assistant", content: longRecent },
    { role: "user", content: "u5" },
  ];

  const prepared = groqMod.prepareMessagesForGroq(tenMessages);
  assert.equal(prepared.length, 6);
  assert.equal(prepared[0].content, longOlder1.slice(0, prepared[0].content.length - 1).trimEnd() + "…" || prepared[0].content);
  assert.ok(prepared[0].content.length <= 300, `older assistant #1 length=${prepared[0].content.length}`);
  assert.ok(prepared[0].content.endsWith("…"));
  assert.equal(prepared[1].content, "u3");
  assert.ok(prepared[2].content.length <= 300, `older assistant #2 length=${prepared[2].content.length}`);
  assert.ok(prepared[2].content.endsWith("…"));
  assert.equal(prepared[3].content, "u4");
  assert.equal(prepared[4].content, longRecent, "most recent assistant reply should remain untruncated");
  assert.equal(prepared[5].content, "u5");
});

// 4. trimToLastFullSentence unit checks
test("trimToLastFullSentence trims truncated prose cleanly across EN/AR/URLs/markers/bullets", () => {
  assert.equal(
    groqMod.trimToLastFullSentence(
      "I build custom web systems for clinics. You can also explore Vitrin for"
    ),
    "I build custom web systems for clinics."
  );

  assert.equal(
    groqMod.trimToLastFullSentence(
      "هل تبحث عن نظام عيادة؟ يمكنني بناء نظام مخصّص مثل طبيب. للتفاصيل تواصل عبر"
    ),
    "هل تبحث عن نظام عيادة؟ يمكنني بناء نظام مخصّص مثل طبيب."
  );

  assert.equal(
    groqMod.trimToLastFullSentence(
      "هل تحتاج متجراً إلكترونياً؟ يمكنني بناء متجر"
    ),
    "هل تحتاج متجراً إلكترونياً؟"
  );

  // Must not treat domain dots in URL as sentence endings
  assert.equal(
    groqMod.trimToLastFullSentence(
      "Try Tabib at https://tabib.muhammednasen.com/ today. More details about"
    ),
    "Try Tabib at https://tabib.muhammednasen.com/ today."
  );

  // Preserves complete markers and drops dangling markers
  assert.equal(
    groqMod.trimToLastFullSentence(
      "Tabib is a clinic demo. You can also\n[[projects: tabib]]\n[[con"
    ),
    "Tabib is a clinic demo.\n[[projects: tabib]]"
  );

  // Bullet list without periods drops cut-off last bullet
  assert.equal(
    groqMod.trimToLastFullSentence(
      "Services:\n• Custom web systems\n• Websites and landing pages\n• WhatsApp auto"
    ),
    "Services:\n• Custom web systems\n• Websites and landing pages"
  );

  // Dangling-only content returns null (treated as retryable length_empty)
  assert.equal(groqMod.trimToLastFullSentence("[[projects: tab"), null);

  // Unclosed marker in the middle of prose must not swallow following sentences
  const midUnclosedRepro =
    "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi ve proje kapsamı için [[projects: wa-platform lütfen iletişime geçin.\n[[contact]]";
  const trimmedRepro = groqMod.trimToLastFullSentence(midUnclosedRepro);
  assert.equal(
    trimmedRepro,
    "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi ve proje kapsamı için lütfen iletişime geçin.\n[[projects: wa-platform]]\n[[contact]]"
  );
  const parsedAfterTrim = promptMod.parseAssistantOutput(trimmedRepro, "tr");
  assert.ok(parsedAfterTrim);
  assert.equal(
    parsedAfterTrim.reply,
    "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi ve proje kapsamı için lütfen iletişime geçin."
  );
  assert.deepEqual(parsedAfterTrim.projects, ["wa-platform"]);
  assert.equal(parsedAfterTrim.suggestContact, true);

  // Unclosed marker in the middle followed by a truncated trailing fragment
  assert.equal(
    groqMod.trimToLastFullSentence(
      "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi için [[projects: wa-platform lütfen iletişime geçin. Ayrıca ekstra"
    ),
    "WhatsApp otomasyonu için wa-platform çözümümüz mevcut. Detaylı bilgi için lütfen iletişime geçin.\n[[projects: wa-platform]]"
  );
});

// 5. Duration & 429 wait parsing
test("parseDurationToMs and parseRateLimitWaitMs distinguish short waits vs long/daily limits", () => {
  assert.equal(groqMod.parseDurationToMs("3"), 3000);
  assert.equal(groqMod.parseDurationToMs("3.5"), 3500);
  assert.equal(groqMod.parseDurationToMs("450ms"), 450);
  assert.equal(groqMod.parseDurationToMs("4.2s"), 4200);
  assert.equal(groqMod.parseDurationToMs("4 seconds"), 4000);
  assert.equal(groqMod.parseDurationToMs("3min"), 180_000);
  assert.equal(groqMod.parseDurationToMs("1m30s"), 90_000);
  assert.equal(groqMod.parseDurationToMs("2m3.5s"), 123_500);
  assert.equal(groqMod.parseDurationToMs("1h5m"), 3_900_000);
  assert.equal(groqMod.parseDurationToMs("1d2h"), 93_600_000);
  assert.equal(groqMod.parseDurationToMs("not-a-duration"), null);

  assert.equal(
    groqMod.parseRateLimitWaitMs(new Headers({ "retry-after": "3" }), ""),
    3000
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(new Headers({ "retry-after": "6" }), ""),
    6000
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(new Headers({ "retry-after": "7" }), ""),
    null
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(
      new Headers({ "retry-after": "60", "x-ratelimit-reset-tokens": "2s" }),
      ""
    ),
    null
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(
      new Headers(),
      JSON.stringify({
        error: { message: "Rate limit reached on TPM. Please try again in 4.2s." },
      })
    ),
    4200
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(
      new Headers(),
      JSON.stringify({
        error: { message: "Rate limit reached. Please try again in 2m3s." },
      })
    ),
    null
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(
      new Headers({ "retry-after": "2" }),
      JSON.stringify({
        error: {
          message:
            "Rate limit reached on tokens per day (TPD). Please try again in 2s.",
        },
      })
    ),
    null
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(
      new Headers({ "x-ratelimit-reset-tokens": "2.5s" }),
      "{}"
    ),
    2500
  );
  assert.equal(
    groqMod.parseRateLimitWaitMs(
      new Headers({ "x-ratelimit-reset-tokens": "15s" }),
      "{}"
    ),
    null
  );
  assert.equal(groqMod.parseRateLimitWaitMs(new Headers(), ""), null);
});

async function withMockGroqKey(fn) {
  const prevKey = process.env.GROQ_API_KEY;
  const prevModel = process.env.ASSISTANT_MODEL;
  const origError = console.error;
  const logged = [];
  process.env.GROQ_API_KEY = "gsk_test_offline_mock_key";
  delete process.env.ASSISTANT_MODEL;
  console.error = (...args) => {
    logged.push(args.map((a) => String(a)).join(" "));
  };
  try {
    await fn(logged);
    for (const line of logged) {
      assert.ok(
        !line.includes("gsk_test_offline_mock_key"),
        `API key leaked in logs: ${line}`
      );
      assert.ok(
        !line.includes("Rate limit reached"),
        `Raw upstream error body leaked in logs: ${line}`
      );
      assert.ok(
        line.length < 120,
        `Log line too verbose (expected short code only): ${line}`
      );
    }
  } finally {
    console.error = origError;
    if (prevKey === undefined) delete process.env.GROQ_API_KEY;
    else process.env.GROQ_API_KEY = prevKey;
    if (prevModel === undefined) delete process.env.ASSISTANT_MODEL;
    else process.env.ASSISTANT_MODEL = prevModel;
  }
}

// 6. finish_reason === "length" end-to-end with mock fetch
test("callGroqChat retries once when finish_reason=length and reply is empty", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const sleeps = [];
    let sentPayload = null;

    const result = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "What do you build?" }],
      },
      {
        fetchImpl: async (_url, init) => {
          calls++;
          sentPayload = JSON.parse(String(init?.body ?? "{}"));
          if (calls === 1) {
            return makeGroqOk("", "length");
          }
          return makeGroqOk("I build custom web systems and automation.", "stop");
        },
        sleepImpl: async (ms) => {
          sleeps.push(ms);
        },
      }
    );

    assert.equal(calls, 2);
    assert.equal(sleeps.length, 1);
    assert.deepEqual(result, {
      ok: true,
      content: "I build custom web systems and automation.",
    });
    assert.equal(sentPayload.max_tokens, 350);
    assert.equal(sentPayload.reasoning_effort, "low");
  });
});

test("callGroqChat trims to last full sentence without retrying when finish_reason=length and non-empty", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const result = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Tell me about Tabib" }],
      },
      {
        fetchImpl: async () => {
          calls++;
          return makeGroqOk(
            "Tabib is a clinic platform with multi-role workflows. It also includes",
            "length"
          );
        },
        sleepImpl: async () => {
          throw new Error("Should not sleep when non-empty length reply is trimmed");
        },
      }
    );

    assert.equal(calls, 1);
    assert.deepEqual(result, {
      ok: true,
      content: "Tabib is a clinic platform with multi-role workflows.",
    });
  });
});

test("callGroqChat treats dangling-marker-only length reply as retryable and fails cleanly after 2 empty length replies", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const recovered = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Show projects" }],
      },
      {
        fetchImpl: async () => {
          calls++;
          if (calls === 1) {
            return makeGroqOk("[[projects: tab", "length");
          }
          return makeGroqOk("Tabib is a clinic platform.\n[[projects: tabib]]", "stop");
        },
        sleepImpl: async () => {},
      }
    );
    assert.equal(calls, 2);
    assert.deepEqual(recovered, {
      ok: true,
      content: "Tabib is a clinic platform.\n[[projects: tabib]]",
    });

    let failCalls = 0;
    const failed = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Show projects" }],
      },
      {
        fetchImpl: async () => {
          failCalls++;
          return makeGroqOk("", "length");
        },
        sleepImpl: async () => {},
      }
    );
    assert.equal(failCalls, 2);
    assert.deepEqual(failed, {
      ok: false,
      status: "unavailable",
      code: "length_empty",
    });
  });
});

// 7. 429 short-wait retry ONCE vs long-wait / daily-limit / over-budget no-retry
test("callGroqChat waits and retries ONCE on 429 with short retry-after", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const sleeps = [];
    let now = 100_000;

    const result = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Hi" }],
      },
      {
        fetchImpl: async () => {
          calls++;
          now += 200;
          if (calls === 1) {
            return makeJsonResponse(
              429,
              { error: { message: "Rate limit reached on TPM." } },
              { "retry-after": "3" }
            );
          }
          return makeGroqOk("Hello! How can I help?", "stop");
        },
        sleepImpl: async (ms) => {
          sleeps.push(ms);
          now += ms;
        },
        nowImpl: () => now,
      }
    );

    assert.equal(calls, 2);
    assert.deepEqual(sleeps, [3000]);
    assert.deepEqual(result, { ok: true, content: "Hello! How can I help?" });
  });
});

test("callGroqChat retries once on 429 with body 'try again in Xs' and stops if retry also 429s", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const sleeps = [];
    let now = 200_000;

    const result = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Hi" }],
      },
      {
        fetchImpl: async () => {
          calls++;
          now += 150;
          return makeJsonResponse(429, {
            error: {
              message:
                "Rate limit reached on tokens per minute (TPM). Please try again in 2.5s.",
            },
          });
        },
        sleepImpl: async (ms) => {
          sleeps.push(ms);
          now += ms;
        },
        nowImpl: () => now,
      }
    );

    assert.equal(calls, 2);
    assert.deepEqual(sleeps, [2500]);
    assert.equal(result.ok, false);
    assert.equal(result.status, "rate_limited");
  });
});

test("callGroqChat retries once on 429 with short x-ratelimit-reset-tokens", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const sleeps = [];

    const result = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Hi" }],
      },
      {
        fetchImpl: async () => {
          calls++;
          if (calls === 1) {
            return makeJsonResponse(
              429,
              { error: { message: "Too many requests" } },
              { "x-ratelimit-reset-tokens": "4.5s" }
            );
          }
          return makeGroqOk("Recovered after token reset.", "stop");
        },
        sleepImpl: async (ms) => {
          sleeps.push(ms);
        },
      }
    );

    assert.equal(calls, 2);
    assert.deepEqual(sleeps, [4500]);
    assert.deepEqual(result, { ok: true, content: "Recovered after token reset." });
  });
});

test("callGroqChat does NOT wait or retry on long-wait or daily-limit 429", async () => {
  await withMockGroqKey(async () => {
    const scenarios = [
      {
        label: "long retry-after",
        response: () =>
          makeJsonResponse(429, {}, { "retry-after": "45" }),
      },
      {
        label: "daily limit TPD",
        response: () =>
          makeJsonResponse(
            429,
            {
              error: {
                message:
                  "Rate limit reached on tokens per day (TPD): Limit 200000. Please try again in 14m20s.",
              },
            },
            { "x-ratelimit-reset-tokens": "2s" }
          ),
      },
      {
        label: "compound 2m3s body",
        response: () =>
          makeJsonResponse(429, {
            error: { message: "Please try again in 2m3s." },
          }),
      },
      {
        label: "no wait headers or body",
        response: () => makeJsonResponse(429, {}),
      },
    ];

    for (const scenario of scenarios) {
      let calls = 0;
      const sleeps = [];

      const result = await groqMod.callGroqChat(
        {
          systemPrompt: "sys",
          messages: [{ role: "user", content: "Hi" }],
        },
        {
          fetchImpl: async () => {
            calls++;
            return scenario.response();
          },
          sleepImpl: async (ms) => {
            sleeps.push(ms);
          },
        }
      );

      assert.equal(calls, 1, `${scenario.label}: should not retry`);
      assert.deepEqual(sleeps, [], `${scenario.label}: should not sleep`);
      assert.equal(result.ok, false, `${scenario.label}: should fail`);
      assert.equal(result.status, "rate_limited", `${scenario.label}: status must be rate_limited`);
    }
  });
});

test("callGroqChat skips 429 wait when remaining 15s total budget is insufficient", async () => {
  await withMockGroqKey(async () => {
    let calls = 0;
    const sleeps = [];
    let now = 500_000;

    const result = await groqMod.callGroqChat(
      {
        systemPrompt: "sys",
        messages: [{ role: "user", content: "Hi" }],
      },
      {
        fetchImpl: async () => {
          calls++;
          now += 11_500; // leaves 3.5s; 4s wait exceeds 15s total budget
          return makeJsonResponse(429, {}, { "retry-after": "4" });
        },
        sleepImpl: async (ms) => {
          sleeps.push(ms);
          now += ms;
        },
        nowImpl: () => now,
      }
    );

    assert.equal(calls, 1);
    assert.deepEqual(sleeps, []);
    assert.deepEqual(result, {
      ok: false,
      status: "rate_limited",
      code: "http_429_budget",
    });
  });
});

test("callGroqChat works with globalThis.fetch mock and caps history to 6 messages in wire payload", async () => {
  await withMockGroqKey(async () => {
    const originalFetch = globalThis.fetch;
    let calls = 0;
    let wirePayload = null;

    globalThis.fetch = async (_url, init) => {
      calls++;
      wirePayload = JSON.parse(String(init?.body ?? "{}"));
      if (calls === 1) {
        return makeJsonResponse(429, {
          error: { message: "Rate limit reached. Please try again in 20ms." },
        });
      }
      return makeGroqOk("Wire mock ok.", "stop");
    };

    try {
      const roles = [
        "user",
        "user",
        "assistant",
        "user",
        "assistant",
        "user",
        "assistant",
        "user",
        "assistant",
        "user",
      ];
      const messages = roles.map((role, idx) => ({
        role,
        content:
          role === "assistant"
            ? `Assistant turn ${idx}: ${"content ".repeat(65).trim()}`
            : `User turn ${idx}`,
      }));

      const result = await groqMod.callGroqChat({
        systemPrompt: "system",
        messages,
      });

      assert.equal(calls, 2);
      assert.deepEqual(result, { ok: true, content: "Wire mock ok." });
      // 1 system + 6 history messages = 7
      assert.equal(wirePayload.messages.length, 7);
      assert.equal(wirePayload.messages[0].role, "system");
      // Older assistant messages (indices 1 and 3 in wirePayload) must be truncated <= 300
      assert.ok(wirePayload.messages[1].content.length <= 300);
      assert.ok(wirePayload.messages[3].content.length <= 300);
      // Latest assistant message (index 5 in wirePayload) kept untruncated
      assert.ok(wirePayload.messages[5].content.length > 300);
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});

async function main() {
  let passed = 0;
  for (const { name, fn } of tests) {
    await fn();
    passed++;
    console.log(`  PASS  ${name}`);
  }
  console.log(`\n[assistant-unit] ${passed}/${tests.length} tests passed`);
}

main().catch((err) => {
  console.error("[assistant-unit] FAILED:", err);
  process.exitCode = 1;
});
