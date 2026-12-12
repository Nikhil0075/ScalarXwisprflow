import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { asksPapers, papersReply, papersSources, schemeJump, type SchemeNames } from "../lib/core/open";

type Card = SchemeNames & { docs: { en: string }[] };
const schemes = (JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as { schemes: Card[] }).schemes;
const open = (text: string, region?: string, scheme?: string) => schemeJump({ needs: [], region, topic: scheme ? { sector: "social_welfare", scheme } : undefined }, text, schemes)?.scheme;

describe("a state's own pension card before the national one", () => {
  it.each([
    ["विधवा पेंशन के लिए कौन से कागज चाहिए?", "IN-UP", "up_widow_pension"],
    ["vidhwa pension ke kagaz", "IN-UP", "up_widow_pension"],
    ["ବିଧବା ଭତ୍ତା", "IN-UP", "up_widow_pension"],
    ["विधवा पेंशन", "IN-BR", "br_laxmibai_pension"],
    ["बुढ़ापा पेंशन", "IN-UP", "up_old_age_pension"],
    ["vridha pension", "IN-RJ", "rj_old_age_pension"],
    ["vridha pension", "IN-BR", "br_old_age_pension"],
  ])("%s in %s", (text, region, id) => expect(open(text, region)).toBe(id));

  it("the state named in the words wins over the person's state", () => {
    expect(open("उत्तर प्रदेश में विधवा पेंशन के कागज", "IN-OR")).toBe("up_widow_pension");
    expect(open("महाराष्ट्र में विधवा पेंशन", "IN-UP")).toBe("nsap_widow");
  });
  it("national stays national where the state has no card of its own, or when they ask for it", () => {
    expect(open("विधवा पेंशन", "IN-OR")).toBe("nsap_widow");
    expect(open("विधवा पेंशन")).toBe("nsap_widow");
    expect(open("राष्ट्रीय विधवा पेंशन", "IN-UP")).toBe("nsap_widow");
  });
  it("stays on the card that is open", () => {
    expect(open("विधवा पेंशन के कागज", "IN-UP", "up_widow_pension")).toBeUndefined();
    expect(open("विधवा पेंशन के कागज", "IN-UP", "nsap_widow")).toBeUndefined();
  });
  it("the UP widow card has every paper on the official list", () => {
    const docs = schemes.find((s) => s.id === "up_widow_pension")!.docs.map((d) => d.en.toLowerCase()).join("; ");
    for (const w of ["aadhaar", "bank account", "death", "age", "income", "mobile", "photo"]) expect(docs).toContain(w);
  });
});

describe("which papers?", () => {
  const up = schemes.find((s) => s.id === "up_widow_pension") as never;
  const national = schemes.find((s) => s.id === "nsap_widow") as never;
  it.each(["कौन से कागज लगेंगे?", "विधवा पेंशन के लिए कौन से कागज़ चाहिए?", "vidhwa pension ke kaun se kagaz", "What papers do I need?", "which documents are required", "କେଉଁ କାଗଜ ଦରକାର?", "क्या-क्या दस्तावेज चाहिए"])("%s", (t) =>
    expect(asksPapers(t)).toBe(true),
  );
  it.each(["उज्ज्वला गैस कनेक्शन के लिए क्या चाहिए?", "ujjwala ke liye kya chahiye", "आयुष्मान कार्ड के लिए क्या-क्या चाहिए?", "kya kya lagega", "What do I need for old age pension?", "what is required for Ujjwala", "ଉଜ୍ଜ୍ୱଳା ପାଇଁ କଣ ଦରକାର?"])("without the word papers: %s", (t) =>
    expect(asksPapers(t)).toBe(true),
  );
  it.each(["उम्र क्या चाहिए?", "income kya chahiye", "What age do I need?", "मुझे गैस कनेक्शन चाहिए", "क्या मुझे आवेदन करना चाहिए?", "what is the benefit?"])("something else: %s", (t) => expect(asksPapers(t)).toBe(false));
  it.each(["मेरे पास कागज नहीं है", "kagaz kho gaye, kya karun", "कागज कहाँ जमा करें?", "Can I apply without documents?", "क्या आधार कार्ड जरूरी है?", "କାଗଜ କେଉଁଠି ଦେବି?", "papers are ready"])("not: %s", (t) =>
    expect(asksPapers(t)).toBe(false),
  );
  it("names every paper, in each language", () => {
    for (const l of ["hi", "en", "or"] as const) {
      const r = papersReply(up, l === "en" ? "What papers do I need?" : "कौन से कागज चाहिए?", "IN-UP", l)!;
      for (const d of (up as Card).docs as never as Record<string, string>[]) expect(r).toContain(d[l]);
    }
  });
  it("says a short list may not be the whole list, and never repeats a paper", () => {
    expect(papersReply(national, "कौन से कागज चाहिए?", "IN-OR", "hi")).toContain("पूरी सूची");
    const r = papersReply(schemes.find((s) => s.id === "pmuy") as never, "कौन से कागज चाहिए?", "IN-OR", "hi")!;
    expect(r.split("आधार कार्ड").length).toBe(2);
  });
  it("links the page that lists the papers", () => {
    expect(papersSources(up)[0].url).toContain("jaunpur.nic.in");
  });
  it("never answers about a state the card is not for", () => {
    expect(papersReply(national, "महाराष्ट्र में कौन से कागज चाहिए?", "IN-OR", "hi")).toBeUndefined();
    expect(papersReply({ ...(up as Card), docs: [], state: "IN-UP" } as never, "कौन से कागज चाहिए?", "IN-UP", "hi")).toBeUndefined();
  });
  it("plain words open the state's card, else the list stays", () => {
    expect(open("What papers do I need for widow pension?", "IN-UP")).toBe("up_widow_pension");
    expect(open("वृद्धावस्था पेंशन के लिए कौन से कागज चाहिए?", "IN-RJ")).toBe("rj_old_age_pension");
    expect(open("old age pension", "IN-OR")).toBeUndefined();
  });
});
