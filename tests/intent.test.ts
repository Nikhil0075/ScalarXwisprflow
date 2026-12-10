import { describe, expect, it } from "vitest";
import { applyInput, newSession, nextStep, promptFor } from "../lib/core/session";
import { followUpInvite, followUps } from "../lib/core/followups";
import { applyRouted } from "../lib/agent/intent.server";

const say = (text: string, s = newSession("hi")) => applyInput(s, { type: "text", text });

describe("sector named without a specific help", () => {
  it.each(["मुझे किसान योजना में मदद चाहिए", "mujhe kisan yojana mein madad chahiye", "मैं किसान हूँ", "ମୁଁ ଜଣେ ଚାଷୀ"])("%s → farmer help question", (t) => {
    const r = say(t);
    expect(r.understood).toBe(true);
    expect(r.session.sector).toBe("agriculture");
    expect(nextStep(r.session).kind).toBe("need");
    expect(promptFor(r.session, nextStep(r.session))).not.toContain("दिव्यांग");
  });
  it("disability sector", () => {
    const r = say("मेरे बेटे के लिए दिव्यांग योजना");
    expect(r.session.sector).toBe("disability");
    expect(promptFor(r.session, nextStep(r.session))).toContain("प्रमाण पत्र");
  });
  it("after 'kisan yojana', a bare 'pension' is the farmer pension", () => {
    const r = say("पेंशन चाहिए", say("मैं किसान हूँ").session);
    expect(r.session.needs).toEqual(["farm_pension"]);
  });
  it("a specific need still wins", () => {
    expect(say("मेरे भाई को व्हीलचेयर चाहिए").session.needs).toEqual(["device"]);
  });
});

describe("intent", () => {
  it("'paise aane band' → PM-KISAN money", () => {
    expect(say("मेरे पैसे आने बंद हो गए").session.needs).toEqual(["farm_income"]);
  });
  it("'chhodiye ye, loan…' switches instead of adding", () => {
    const dev = applyInput(newSession("hi"), { type: "need", need: "device" }).session;
    expect(say("छोड़िए ये, मुझे खेती के लोन के बारे में बताइए", dev).session.needs).toEqual(["farm_credit"]);
  });
  it("router results are applied by code: switch replaces, choose adds, sector only sets the sector", () => {
    const s = applyInput(newSession("hi"), { type: "need", need: "device" }).session;
    applyRouted(s, { intent: "choose_help", needs: ["pension"], ms: 0 });
    expect(s.needs).toEqual(["device", "pension"]);
    applyRouted(s, { intent: "switch_help", needs: ["crop_insurance"], ms: 0 });
    expect(s.needs).toEqual(["crop_insurance"]);
    const f = newSession("hi");
    applyRouted(f, { intent: "choose_help", needs: [], sector: "agriculture", ms: 0 });
    expect(f.sector).toBe("agriculture");
    expect(applyRouted(f, { intent: "off_topic", needs: [], ms: 0 })).toBe(false);
  });
});

describe("follow-up suggestions", () => {
  it("offers up to 3 per help, mixing needs, skipping ones already asked", () => {
    const q = followUps(["farm_income", "crop_insurance"], "hi");
    expect(q).toHaveLength(3);
    expect(q[0]).toContain("किस्त");
    expect(q[1]).toContain("फसल");
    expect(followUps(["udid"], "hi", [q[0]])).not.toContain(q[0]);
  });
  it("spoken invite names an example in each language", () => {
    for (const l of ["hi", "en", "or"] as const) expect(followUpInvite(["device"], l)).toMatch(/".+"/);
  });
});
