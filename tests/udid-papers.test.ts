import { describe, expect, it } from "vitest";
import { udidPapers } from "../lib/core/udid-papers";
import { DOC_VISUALS } from "../lib/ui/doc-visuals";

describe("UDID papers come from the rule, not from the AI", () => {
  it.each([
    ["UDID कार्ड के लिए कौन से कागज़ चाहिए?", "hi"],
    ["यूडीआईडी के लिए क्या-क्या चाहिए", "hi"],
    ["दिव्यांग प्रमाण पत्र के लिए कौन से कागज़ लगेंगे?", "hi"],
    ["UDID card ke liye kaun se kagaz chahiye", "hi"],
    ["disability certificate ke liye kya documents chahiye", "hi"],
    ["What documents are needed for a UDID card?", "en"],
    ["UDID କାର୍ଡ ପାଇଁ କେଉଁ କାଗଜ ଦରକାର?", "or"],
  ] as const)("%s", (q, lang) => {
    const a = udidPapers(q, lang)!;
    expect(a.papers.map((p) => p.ids[0])).toEqual(["aadhaar", "photo", "address"]);
    for (const p of a.papers) {
      expect(DOC_VISUALS[p.ids[0]]).toBeTruthy();
      if (lang !== "hi") expect(a.reply.toLowerCase()).toContain(p.label[lang].split(" ")[0].toLowerCase());
      else expect(a.reply).toContain(p.label.hi);
    }
    expect(a.sources[0].url).toContain("s3waas.gov.in");
  });
  it("other questions are left alone", () => {
    for (const q of [
      "UDID कार्ड के लिए कहाँ जाऊँ?",
      "UDID कार्ड खो गया",
      "UDID कार्ड है, व्हीलचेयर के लिए कौन से कागज़ चाहिए?",
      "दिव्यांग पेंशन के लिए कौन से कागज़ चाहिए?",
      "दिव्यांग रेल पास के लिए कौन से कागज़ चाहिए?",
      "UDID कार्ड नवीनीकरण के लिए कौन से कागज़ चाहिए?",
      "विधवा पेंशन के लिए कौन से कागज़ चाहिए?",
      "राशन कार्ड के लिए कौन से कागज़ चाहिए?",
    ])
      expect(udidPapers(q, "hi"), q).toBeUndefined();
  });
});
