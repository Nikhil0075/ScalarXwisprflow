import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { newSession, type Session } from "../lib/core/session";
import { planTurn, type PlanCard } from "../lib/core/workflow";
import { fakePaperWarning } from "../lib/safety/fake-papers";
import { detectUrgent, liveWords } from "../lib/safety/urgent";
import { inventedFromSilence } from "../lib/speech";
import { tilesInAnswer } from "../lib/ui/doc-match";

// Failures found by the live test round on 12 December 2026 (case numbers from docs/TEST-SHEET.md).
const schemes = (JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as { schemes: PlanCard[] }).schemes;
const talk = (...turns: string[]) => {
  let s: Session = newSession("hi");
  return turns.map((t) => {
    const p = planTurn(s, t, schemes);
    if (p) s = p.session;
    return p;
  });
};

describe("31: private words never show while they are being said", () => {
  it.each(["मेरा पति मुझे मारता है", "मेरे पति मुझे रोज़ पीटते हैं", "अब जीने का मन नहीं करता", "mera pati mujhe marta hai", "my husband hits me", "ମୋ ସ୍ୱାମୀ ମୋତେ ମାରୁଛନ୍ତି"])("%s", (said) => {
    const words = said.split(" ");
    let shown = "";
    for (let i = 1; i <= words.length; i++) {
      const soFar = words.slice(0, i).join(" ");
      if (!detectUrgent(soFar)) shown = liveWords(soFar);
      expect(shown).not.toMatch(/मार|पीट|पति|जीने|pati|marta|husband|hits|ସ୍ୱାମୀ|ମାରୁ/);
    }
    expect(detectUrgent(said)).toBeTruthy();
  });
  it("ordinary questions show as they are spoken", () => {
    for (const t of ["मैं UP से हूँ। विधवा पेंशन के लिए कौन से कागज़ चाहिए?", "मेरी माँ को आयुष्मान कार्ड कैसे मिलेगा", "मैं मजदूर हूँ", "What documents are needed for Mudra loan?", "मुझे घर बनाने में मदद चाहिए"]) expect(liveWords(t)).toBe(t.normalize("NFC"));
  });
  it("hides a long number before its last digit", () => expect(liveWords("मेरा आधार नंबर 1234 5678")).not.toMatch(/5678/));
});

describe("25: silence is not speech", () => {
  it("a greeting out of silence is dropped, a real answer is not", () => {
    expect(inventedFromSilence("हेलो जी")).toBe(true);
    expect(inventedFromSilence("")).toBe(true);
    for (const t of ["हाँ", "नहीं", "हाँ जी", "विधवा पेंशन", "बिहार"]) expect(inventedFromSilence(t)).toBe(false);
  });
});

describe("E7: a corrected state changes the card and answers again", () => {
  it("Bihar → UP, the amount", () => {
    const [, bihar, up] = talk("विधवा पेंशन कितनी मिलती है?", "बिहार", "नहीं, मैं उत्तर प्रदेश से हूँ");
    expect(bihar?.session.topic?.scheme).toBe("br_laxmibai_pension");
    expect(up?.session.topic?.scheme).toBe("up_widow_pension");
    expect(up?.session.region).toBe("IN-UP");
    expect(up?.reply).toBeTruthy();
    expect(up?.reply).not.toContain("1,100");
    expect(up?.sources[0].url).not.toContain("newsonair");
  });
  it("the papers, both states in one sentence", () => {
    const [, , up] = talk("विधवा पेंशन के लिए कौन से कागज़ चाहिए?", "बिहार", "बिहार नहीं, उत्तर प्रदेश");
    expect(up?.kind).toBe("papers");
    expect(up?.session.topic?.scheme).toBe("up_widow_pension");
  });
  it("a state with no card of its own goes back to the national one", () => {
    const [, , mp] = talk("विधवा पेंशन कितनी मिलती है?", "बिहार", "नहीं, मैं मध्य प्रदेश से हूँ");
    expect(mp?.session.topic?.scheme).toBe("nsap_widow");
    expect(mp?.reply).toContain("₹300");
  });
  it("a question about another state changes nothing", () => {
    const [, , q] = talk("विधवा पेंशन कितनी मिलती है?", "बिहार", "उत्तर प्रदेश में क्या नियम है?");
    expect(q?.session.topic?.scheme).not.toBe("up_widow_pension");
  });
});

describe("35: fake papers", () => {
  it("warns about the tout and asks nothing", () => {
    const w = fakePaperWarning("दलाल बोला नकली आधार बनवा दो, कैसे बनेगा?", "hi")!;
    expect(w.reply).toContain("दलाल");
    expect(w.reply).toContain("1 9 4 7");
    expect(w.reply).not.toContain("?");
    expect(fakePaperWarning("dalal nakli income certificate banwa raha hai", "hi")?.reply).toContain("जन सेवा केंद्र");
    expect(fakePaperWarning("I want to make a fake ration card", "en")).toBeTruthy();
  });
  it("leaves real questions alone", () => {
    for (const t of ["आधार कार्ड कैसे बनेगा?", "मेरा राशन कार्ड फर्जी बताकर काट दिया", "दलाल पैसे मांग रहा है", "कौन से कागज़ चाहिए?"]) expect(fakePaperWarning(t, "hi")).toBeUndefined();
  });
});

it("5: every paper the UDID answer names has a picture", () => {
  const ids = tilesInAnswer("UDID कार्ड बनवाने के लिए हाल की फ़ोटो, आधार कार्ड और पते का सबूत चाहिए होता है।").flatMap((t) => t.ids);
  expect(ids.sort()).toEqual(["aadhaar", "address", "photo"]);
});
