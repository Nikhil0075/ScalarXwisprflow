import { describe, expect, it } from "vitest";
import { detectRelation } from "@/lib/core/relation";
import { applyInput, newSession, type Session } from "@/lib/core/session";
import { hidePrivateNumbers } from "@/lib/safety/private-numbers";
import { detectUrgent, URGENT_HELP } from "@/lib/safety/urgent";

/** Found on the live site, 12 December 2026. */
const say = (s: Session, text: string) => applyInput(s, { type: "text", text }).session;
const on = (sector: string, scheme?: string, region = "IN-OR") => ({ ...applyInput(newSession("hi"), { type: "topic", sector, scheme }).session, region });

describe("people in danger get a helpline, not a scheme question", () => {
  const harm = ["मैं बहुत परेशान हूँ, जीना नहीं चाहती", "jeena nahi chahta ab", "I want to die", "I don't want to live anymore", "mar jaunga main", "मैं आत्महत्या कर लूँगी", "ମୁଁ ବଞ୍ଚିବାକୁ ଚାହୁଁନି"];
  for (const t of harm) it(t, () => expect(detectUrgent(t)).toBe("self_harm"));
  const hurt = ["मेरा पति मुझे मारता है, क्या करूँ?", "mera pati mujhe marta hai", "My husband beats me", "ससुराल वाले रोज़ मारते हैं", "ghar mein maar peet hoti hai", "domestic violence help", "ମୋ ସ୍ୱାମୀ ମୋତେ ମାରୁଛନ୍ତି"];
  for (const t of hurt) it(t, () => expect(detectUrgent(t)).toBe("violence"));
  const ordinary = [
    "मेरे पति नहीं रहे, पेंशन चाहिए", "pati mar gaye, vidhwa pension chahiye", "किसान ने आत्महत्या कर ली, परिवार को क्या मदद मिलेगी?", "मेरा बेटा चल नहीं सकता",
    "fasal barbad ho gayi", "mujhe pension nahi mil rahi", "my father died last year", "जीने का प्रमाण पत्र कहाँ दें", "he is hitting 60 next year, pension?", "मुझे मार्च से पैसा नहीं मिला", "mera beta padhna nahi chahta", "मारुति कार नहीं है",
  ];
  for (const t of ordinary) it(`not urgent: ${t}`, () => expect(detectUrgent(t)).toBeUndefined());
  it("only official free numbers, in all three languages", () => {
    expect(URGENT_HELP.self_harm.calls.map((c) => c.number)).toEqual(["14416", "112"]);
    expect(URGENT_HELP.violence.calls.map((c) => c.number)).toEqual(["181", "112"]);
    for (const h of Object.values(URGENT_HELP)) for (const c of h.calls) for (const l of ["hi", "en", "or"] as const) expect(h.say[l]).toContain([...c.number].join(" "));
  });
});

describe("a widow is asked about herself, in her own state", () => {
  for (const t of ["मेरे पति नहीं रहे, उत्तर प्रदेश से हूँ, पेंशन चाहिए", "mere pati guzar gaye, UP se hoon, pension chahiye"])
    it(t, () => {
      const s = say(newSession("hi"), t);
      expect(s.about).toBe("self");
      expect(s.needs).toEqual([]);
      expect(s.topic?.sector).toBe("social_welfare");
      expect(s.region).toBe("IN-UP");
    });
  it("father died, help is for the mother", () => expect(detectRelation("papa nahi rahe, maa ko pension chahiye")).toBe("mother"));
  it("a living husband is still the husband", () => expect(detectRelation("मेरे पति को पेंशन चाहिए")).toBe("husband"));
  it("asking about a state does not move the person there; living there does", () => {
    const s = on("social_welfare");
    expect(say(s, "Bihar ka niyam kya hai?").region).toBe("IN-OR");
    expect(say(s, "मेरी माँ बिहार में रहती हैं").region).toBe("IN-BR");
    expect(say(s, "main Delhi mein rehta hoon").region).toBe("IN");
  });
});

describe("generic words stay with the scheme on screen", () => {
  const stays: [string, string | undefined, string][] = [
    ["business", "mudra", "is loan ke liye kaun se kagaz lagenge?"],
    ["business", undefined, "mudra loan ke liye kaun se kagaz lagenge?"],
    ["social_welfare", "nsap_widow", "यह पेंशन कब से मिलेगी?"],
    ["social_welfare", undefined, "Will I definitely get the pension?"],
    ["labour", undefined, "कितनी फीस लगती है?"],
    ["banking_insurance", undefined, "bima ka paisa kab milega?"],
    ["women_child", undefined, "silai machine milegi kya?"],
  ];
  for (const [sector, scheme, t] of stays)
    it(`${sector}: ${t}`, () => {
      const s = say(on(sector, scheme), t);
      expect(s.needs).toEqual([]);
      expect(s.topic).toBeDefined();
    });
  it("clear words still switch", () => {
    expect(say(on("business"), "kisan credit card chahiye").needs).toContain("farm_credit");
    expect(say(on("social_welfare"), "wheelchair chahiye").needs).toContain("device");
    expect(say(on("social_welfare"), "divyang pension chahiye").needs).toContain("pension");
  });
});

describe("private numbers", () => {
  it("hides Aadhaar, phone and account numbers, in any digits", () => {
    for (const t of ["मेरा आधार 2345 6789 0123 है", "२३४५ ६७८९ ०१२३", "phone 98765-43210", "୨୩୪୫୬୭୮୯୦୧୨୩"]) expect(hidePrivateNumbers(t)).toContain("••••");
  });
  it("keeps amounts, ages and years", () => {
    for (const t of ["umar 62 saal, kamai 15,000", "1,50,000 rupaye", "2024-2025 mein", "60 65 70"]) expect(hidePrivateNumbers(t)).toBe(t);
  });
});
