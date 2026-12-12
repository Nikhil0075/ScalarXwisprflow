import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { extract } from "../lib/core/extract";
import { detectOpenScheme } from "../lib/core/open";
import { applyInput, newSession, type Session } from "../lib/core/session";
import { soundOf } from "../lib/core/sound";
import { asksAmount, planTurn, stateAnswer, type PlanCard } from "../lib/core/workflow";
import { checkClaims, isClean } from "../lib/safety/claims";
import { keytermsFor } from "../lib/speech/keyterms";

const schemes = (JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as { schemes: PlanCard[] }).schemes;
const talk = (...turns: string[]) => {
  let s: Session = newSession("hi");
  return turns.map((t) => {
    const p = planTurn(s, t, schemes);
    if (p) s = p.session;
    return p;
  });
};

// The words the app heard when the user tested it by voice on 12 December 2026.
describe("the six spoken test cases, as they were heard", () => {
  it("1. UP widow pension papers", () => {
    const [p] = talk("मैं UP से हूँ। विधवा पेंशन के लिए कौन से कागज़ चाहिए?");
    expect(p?.session.topic?.scheme).toBe("up_widow_pension");
    expect(p?.reply).toContain("पासपोर्ट साइज़ फोटो");
  });
  it("2. Ujjwala heard as उजाला", () => {
    const [p] = talk("उजाला gas connection के लिए क्या चाहिए?");
    expect(p?.session.topic?.scheme).toBe("pmuy");
    expect(p?.reply).toContain("स्वघोषणा");
  });
  it("4. MUDRA loan is not a farm loan", () => {
    const [p] = talk("मुद्रा loan के लिए कौन-कौन से कागज़ चाहिए?");
    expect(p?.session.topic?.scheme).toBe("mudra");
    expect(p?.reply).toContain("बैंक स्टेटमेंट");
    expect(extract("मुद्रा loan के लिए कौन-कौन से कागज़ चाहिए?").needs).toEqual([]);
  });
  it("5. Bihar heard as बाहर: gives the central amount, asks the state, then answers for Bihar", () => {
    const [ask, bihar] = talk("मेरी माँ बाहर रहती है, वहाँ विधवा pension कितने में मिलती है?", "बिहार");
    expect(ask?.kind).toBe("ask_state");
    expect(ask?.reply).toContain("₹300");
    expect(ask?.reply).toContain("किस राज्य");
    expect(bihar?.session.topic?.scheme).toBe("br_laxmibai_pension");
    expect(bihar?.reply).toContain("₹1,100");
    expect(bihar?.session.pending).toBeUndefined();
  });
  it("6. Mahtari Vandan heard as बंधन", () => {
    const [p] = talk("महतारी बंधन योजना में कितना पैसा मिलती है?");
    expect(p?.session.topic?.scheme).toBe("ct_mahtari_vandan");
    expect(p?.reply).toContain("₹1,000");
  });
});

describe("which state?", () => {
  it("is asked only when the answer depends on it and it is not known", () => {
    expect(talk("विधवा पेंशन के कागज")[0]?.kind).toBe("ask_state");
    expect(talk("राष्ट्रीय विधवा पेंशन कितनी मिलती है")[0]?.kind).toBe("amount");
    expect(talk("उज्ज्वला के लिए कौन से कागज चाहिए")[0]?.kind).toBe("papers");
  });
  it("is not asked again once known", () => {
    const [, , again] = talk("विधवा पेंशन के कागज", "यूपी", "वृद्धावस्था पेंशन के लिए कहाँ जाऊँ");
    expect(again?.kind).not.toBe("ask_state");
    expect(again?.session.topic?.scheme).toBe("up_old_age_pension");
  });
  it("'I don't know' gets the national answer, another question ends the wait", () => {
    expect(talk("विधवा पेंशन कितनी मिलती है", "पता नहीं")[1]?.reply).toContain("₹300");
    const [, other] = talk("विधवा पेंशन कितनी मिलती है", "उज्ज्वला के लिए कौन से कागज चाहिए");
    expect(other?.session.topic?.scheme).toBe("pmuy");
    expect(other?.session.pending).toBeUndefined();
  });
  it.each([["बिहार", "IN-BR"], ["बाहर", "IN-BR"], ["दिल्ली", "IN"], ["दूसरा राज्य", "IN"], ["ଓଡ଼ିଶା", "IN-OR"], ["मुझे बाहर जाकर काम करना है भाई", undefined]])("%s → %s", (t, r) => expect(stateAnswer(t)).toBe(r));
  it("never interrupts an eligibility check", () => {
    const s = applyInput(newSession("hi"), { type: "need", need: "device" }).session;
    expect(planTurn(s, "विधवा पेंशन कितनी मिलती है", schemes)).toBeUndefined();
  });
});

describe("how much?", () => {
  it.each(["कितना पैसा मिलता है", "kitne paise milte hain", "how much money will I get", "ପେନସନ କେତେ ମିଳେ"])("%s", (t) => expect(asksAmount(t)).toBe(true));
  it.each(["उम्र कितनी चाहिए", "पैसा कितने दिन में मिलता है", "फीस कितनी लगेगी", "pension kab milegi", "kitni income honi chahiye"])("not %s", (t) => expect(asksAmount(t)).toBe(false));
  it("a card without an amount never makes one up", () => expect(talk("अटल पेंशन योजना में कितना पैसा मिलता है")[0]?.reply).toBeUndefined());
});

describe("names by sound", () => {
  it.each([["loan", "लोन"], ["pension", "पेंशन"], ["connection", "कनेक्शन"], ["ration", "राशन"], ["card", "कार्ड"], ["vandan", "बंधन"], ["scholarship", "स्कॉलरशिप"]])("%s = %s", (a, b) => expect(soundOf(a)).toBe(soundOf(b)));
  it.each(["क्या मुझे आवेदन करना चाहिए?", "Matru Vandana ke liye Anganwadi didi ko kaunsa card dena hai?", "पीएम ग्रामीण डिजिटल साक्षरता", "मुझे मदद चाहिए"])("no false match: %s", (t) => expect(detectOpenScheme(t, schemes)).toBeUndefined());
});

describe("a loan with no purpose", () => {
  const say = (t: string, s = newSession("hi")) => applyInput(s, { type: "text", text: t }).session;
  it("shows small-business loans; a farming loan stays a farming loan", () => {
    expect(say("मुझे loan चाहिए").topic?.sector).toBe("business");
    expect(say("खेती के लिए loan चाहिए").needs).toContain("farm_credit");
    expect(say("KCC loan chahiye").needs).toContain("farm_credit");
    expect(say("loan chahiye", say("kisan yojana")).needs).toContain("farm_credit");
  });
});

it("the first words are listened for with state and scheme names", () => {
  expect(keytermsFor("hi", { kind: "need" })).toEqual(expect.arrayContaining(["बिहार", "उज्ज्वला", "मुद्रा", "Madhu Babu"]));
  expect(keytermsFor("hi", { kind: "ask", field: "age" })).not.toContain("बिहार");
});

describe("3. the age follow-up", () => {
  const card = ["who can get it (official, English): The applicant must be an adult woman, at least 18"];
  it("an age backed by the card is not thrown away as an unbacked time period", () => {
    expect(isClean(checkClaims("आवेदक महिला की उम्र 18 वर्ष या उससे अधिक होनी चाहिए।", card))).toBe(true);
    expect(isClean(checkClaims("The woman must be at least 18 years old.", card))).toBe(true);
  });
  it("a wrong age and a made-up waiting time are still caught", () => {
    expect(checkClaims("उम्र 21 वर्ष होनी चाहिए।", card).numbers).toEqual([21]);
    expect(checkClaims("कार्ड 18 साल में बनता है।", card).durations).toEqual(["year"]);
    expect(checkClaims("उम्र 18 वर्ष होनी चाहिए। पैसा एक साल में आता है।", card).durations).toEqual(["year"]);
    expect(checkClaims("उम्र 18 वर्ष हो तो 18 महीने में मिलेगा।", card).durations).toEqual(["month"]);
  });
});

describe("amounts and help asked by voice", () => {
  it.each([
    ["सुभद्रा योजना में कितना पैसा मिलता है?", "or_subhadra", "₹50,000"],
    ["मुद्रा loan कितना मिलता है?", "mudra", "₹10 लाख"],
    ["श्रम योगी मानधन में कितनी पेंशन मिलेगी?", "pm_sym", "₹3,000"],
    ["आयुष्मान भारत में कितने पैसे का इलाज मिलता है?", "pmjay", "₹5 लाख"],
  ])("%s", (q, id, amount) => {
    const [p] = talk(q);
    expect(p?.session.topic?.scheme).toBe(id);
    expect(p?.reply).toContain(amount);
  });
  it("a pregnant woman asking for help gets the maternity benefit, Odisha's own one only if she is from there", () => {
    const [p] = talk("मैं गर्भवती हूँ, कोई मदद मिलेगी क्या?");
    expect(p?.session.topic?.scheme).toBe("pmmvy");
    expect(p?.reply).toContain("₹5,000");
    expect(talk("मैं ओडिशा से हूँ, मैं गर्भवती हूँ, कोई योजना है?")[0]?.session.topic?.scheme).toBe("or_mamata_pmmvy");
    expect(talk("मैं गर्भवती हूँ, पेट में दर्द है, मदद करो")[0]).toBeUndefined();
  });
});

describe("where do I go?", () => {
  it("is read from the card, and keeps the card open", () => {
    const [, p] = talk("उज्ज्वला के लिए क्या चाहिए?", "कहाँ जाना है?");
    expect(p?.kind).toBe("where");
    expect(p?.reply).toContain("वितरक");
    expect(talk("प्रधानमंत्री मातृ वंदना योजना", "इसके लिए कहाँ आवेदन करें?")[1]?.kind).toBe("where");
  });
  it("is not confused with where a paper is made or where the money is", () => {
    expect(talk("उज्ज्वला के लिए क्या चाहिए?", "आय प्रमाण पत्र बनवाने कहाँ जाना है?")[1]?.kind).not.toBe("where");
    expect(talk("उज्ज्वला के लिए क्या चाहिए?", "मेरा पैसा कहाँ अटका है?")[1]?.kind).not.toBe("where");
  });
  it("'awas yojana' alone gives the village housing amount under its full name", () => {
    const [p] = talk("आवास योजना में घर के लिए कितना पैसा मिलता है?");
    expect(p?.session.topic?.scheme).toBe("pmay_g");
    expect(p?.reply).toMatch(/ग्रामीण.*₹1\.20 लाख/);
  });
});

it("a new subject is understood while another scheme's card is open", () => {
  expect(talk("मुद्रा लोन के लिए कौन से कागज़ चाहिए?", "मैं गर्भवती हूँ, कोई मदद मिलेगी क्या?")[1]?.session.topic?.scheme).toBe("pmmvy");
  expect(talk("मुद्रा लोन के लिए कौन से कागज़ चाहिए?", "आवास योजना में कितना पैसा मिलता है?")[1]?.session.topic?.scheme).toBe("pmay_g");
  expect(talk("ममता योजना के लिए कौन से कागज़ चाहिए?", "गर्भवती को कितना पैसा मिलता है?")[1]?.session.topic?.scheme).toBe("or_mamata_pmmvy");
});
