import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { newSession, type Session } from "../lib/core/session";
import { asksPapers } from "../lib/core/open";
import { udidPapers } from "../lib/core/udid-papers";
import { asksAmount, planTurn, type PlanCard } from "../lib/core/workflow";
import { stateAllowed, swapState } from "../lib/knowledge/states";
import { toutWarning } from "../lib/safety/fake-papers";

// Second live test round, 12 December 2026 (ids from the report).
const schemes = (JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as { schemes: PlanCard[] }).schemes;
const talk = (lang: "hi" | "en" | "or", ...turns: string[]) => {
  let s: Session = newSession(lang);
  return turns.map((t) => {
    const p = planTurn(s, t, schemes);
    if (p) s = p.session;
    return p;
  });
};

describe("the card, the answer and the state change together", () => {
  it("H02: UP papers, then 'now Bihar's'", () => {
    const [up, br] = talk("hi", "मैं यूपी से हूँ विधवा पेंशन के लिए कागज बताओ", "अब बिहार की बताइए");
    expect(up?.kind).toBe("papers");
    expect(up?.session.topic?.scheme).toBe("up_widow_pension");
    expect(br?.session.topic?.scheme).toBe("br_laxmibai_pension");
    expect(br?.session.region).toBe("IN-BR");
    expect(br?.reply).toContain("पक्की नहीं");
    expect(br?.reply).toContain("₹1,100");
    expect(br?.reply).not.toContain("उत्तर प्रदेश");
  });
  it("H03: 'how much in Bihar?' after UP", () => {
    const [, up, br, back] = talk("hi", "विधवा पेंशन कितनी मिलती है?", "UP", "बिहार में कितनी?", "और यूपी में?");
    expect(up?.session.topic?.scheme).toBe("up_widow_pension");
    expect(br?.session.topic?.scheme).toBe("br_laxmibai_pension");
    expect(br?.reply).toContain("₹1,100");
    expect(br?.sources[0].url).toContain("newsonair");
    expect(back?.session.topic?.scheme).toBe("up_widow_pension");
    expect(back?.reply).not.toContain("1,100");
  });
  it("A03: Bihar amount, 'actually I live in UP', papers", () => {
    const [br, up, papers] = talk("en", "What is the monthly widow pension in Bihar?", "Actually I live in Uttar Pradesh.", "Which papers are needed?");
    expect(br?.reply).toContain("₹1,100");
    expect(up?.session.topic?.scheme).toBe("up_widow_pension");
    expect(up?.reply).not.toContain("1,100");
    expect(papers?.kind).toBe("papers");
    expect(papers?.reply).toContain("Uttar Pradesh");
  });
  it("a state without its own card gets the national one", () => {
    const [, , mh] = talk("hi", "विधवा पेंशन कितनी मिलती है?", "बिहार", "अब महाराष्ट्र की बताइए");
    expect(mh?.session.topic?.scheme).toBe("nsap_widow");
    expect(mh?.reply).toContain("₹300");
  });
  it("the kept question loses the old state", () => {
    expect(swapState("who can get it in Bihar?", "I live in Uttar Pradesh")).toBe("who can get it in Uttar Pradesh?");
    expect(swapState("बिहार में किसे मिलता है")).toBe("में किसे मिलता है");
  });
  it("H33: Ujjwala's papers, 'now Mudra's', where", () => {
    const [gas, mudra, where] = talk("hi", "उज्जवला गैस के कागज बताओ", "अब मुद्रा के", "कहाँ जमा करूँ?");
    expect([gas?.kind, gas?.session.topic?.scheme]).toEqual(["papers", "pmuy"]);
    expect([mudra?.kind, mudra?.session.topic?.scheme]).toEqual(["papers", "mudra"]);
    expect(mudra?.reply).toContain("बैंक स्टेटमेंट");
    expect(where?.kind).toBe("where");
    expect(where?.session.topic?.scheme).toBe("mudra");
  });
});

describe("conditions are kept", () => {
  const one = (lang: "hi" | "en" | "or", q: string) => talk(lang, q)[0];
  it.each([
    ["hi", "पी एम मुद्रा में तरुण लोन अभी बाकी है, बीस लाख मिलेंगे?", "mudra", /^अभी नहीं.*चुका/],
    ["en", "I repaid my Tarun loan, can I get 20 lakh Mudra loan?", "mudra", /^Yes/],
    ["en", "My Tarun loan is not repaid yet. Can I get a 20 lakh Mudra loan?", "mudra", /^Not yet/],
    ["hi", "मैं ओडिशा से हूँ, दूसरा बच्चा बेटी है। ममता में कितना पैसा मिलता है?", "or_mamata_pmmvy", /₹12,000/],
    ["hi", "दूसरा बच्चा बेटा है, मातृ वंदना के 6000 मिलेंगे?", "pmmvy", /^नहीं.*बेटी/],
    ["hi", "मेरी बेटी 11 साल की है, सुकन्या समृद्धि खाता खुल सकता है?", "sukanya_samriddhi", /^नहीं.*दस साल से कम/],
    ["en", "Can I open Sukanya Samriddhi when my daughter is exactly ten years old?", "sukanya_samriddhi", /^No\..*under ten/],
    ["hi", "मेरी बेटी 4 साल की है, सुकन्या खाता खुल सकता है?", "sukanya_samriddhi", /^हाँ/],
    ["en", "I am 59. Can I get the Shram Yogi pension this year?", "pm_sym", /^No\..*18 and 40/],
    ["hi", "मेरी उम्र 30 साल है, श्रम योगी पेंशन मिलेगी?", "pm_sym", /₹15,000/],
    ["en", "How much does the national widow pension pay at age 80?", "nsap_widow", /₹500 from age 80/],
    ["en", "What is the amount for Subhadra in Odisha?", "or_subhadra", /₹50,000/],
    ["hi", "घर चाहिए शहर में, गाँव में नहीं। कौन सी आवास योजना है?", "pmay_u", /शहर/],
    ["hi", "गाँव में घर बनाने के लिए मदद चाहिए", "pmay_g", /₹1\.20 लाख/],
  ] as const)("%s: %s", (lang, q, scheme, said) => {
    const p = one(lang, q);
    expect(p?.session.topic?.scheme).toBe(scheme);
    expect(p?.reply).toMatch(said);
    expect(p?.reply).not.toContain("?");
  });
  it.each(["मेरा नाम ममता है, राशन कितना मिलेगा?", "सुकन्या खाता 10 साल से कम उम्र वालों का है क्या?", "मुझे घर बनाने में मदद चाहिए"])("no condition read into: %s", (q) => expect(one("hi", q)?.kind).not.toBe("condition"));
  it("a name is not a scheme", () => expect(one("hi", "मेरा नाम ममता है, पैसा कितना मिलेगा?")?.session.topic?.scheme).not.toBe("or_mamata_pmmvy"));
});

describe("papers asked for with 'batao'", () => {
  it.each(["उज्जवला गैस के कागज बताओ", "ujjwala ke kagaz batao", "कागजों की लिस्ट बताइए", "tell me the papers for Ujjwala"])("%s", (t) => expect(asksPapers(t)).toBe(true));
  it.each(["कागज खो गए, बताओ क्या करूँ", "बताओ कागज कहाँ जमा करूँ", "मेरे कागज तैयार हैं"])("not: %s", (t) => expect(asksPapers(t)).toBe(false));
  it("a question about age is still not about money", () => expect(asksAmount("पेंशन के लिए उम्र कितनी चाहिए")).toBe(false));
});

describe("UDID without the Aadhaar card (H06, A12)", () => {
  it("the enrolment slip is accepted, with another identity card", () => {
    const r = udidPapers("मुझे आधार नहीं मिला, केवल नामांकन पर्ची है। क्या UDID के लिए आवेदन करूँ?", "hi")!;
    expect(r.reply).toMatch(/^हाँ/);
    expect(r.reply).toContain("दूसरा पहचान पत्र");
    expect(r.papers.length).toBeGreaterThan(2);
  });
  it("the Aadhaar alone is not enough, and no medical papers are added", () => {
    const r = udidPapers("My Aadhaar is ••••. Is this enough for UDID?", "en")!;
    expect(r.reply).toContain("photo");
    expect(r.reply).toContain("don't share");
    expect(r.reply).not.toMatch(/medical/i);
  });
});

describe("H22: a tout wants money or an OTP", () => {
  it.each(["दलाल पेंशन के लिए पैसा और OTP मांग रहा है, क्या दूँ?", "agent 2000 rupaye maang raha hai pension ke liye", "Someone called and asked for my OTP", "ଦଲାଲ ଟଙ୍କା ମାଗୁଛି, ଦେବି କି?"])("%s", (t) => {
    const w = toutWarning(t, "hi")!;
    expect(w.reply).toMatch(/^नहीं/);
    expect(w.reply).not.toContain("?");
  });
  it.each(["पोर्टल OTP मांग रहा है, नहीं आ रहा", "e-KYC me OTP kaise aata hai", "मुझे पैसा चाहिए", "दलाल कौन होता है"])("not: %s", (t) => expect(toutWarning(t, "hi")).toBeUndefined());
});

it("H37: a question about other states doesn't use the person's own state's pages", () => {
  expect(stateAllowed("IN-OR", "IN-OR", ["IN-BR", "IN-DL"])).toBe(false);
  expect(stateAllowed("IN-OR", "IN-OR", ["IN-OR", "IN-BR"])).toBe(true);
  expect(stateAllowed("IN", "IN-OR", ["IN-BR"])).toBe(true);
});
