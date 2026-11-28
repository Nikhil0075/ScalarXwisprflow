import { describe, expect, it } from "vitest";
import { ackFor } from "../lib/conversation/acks";
import { isSimpleAnswer, looksLikeQuestion, voiceCommand } from "../lib/conversation/fast-path";
import { applyInput, newSession, nextStep, type Input, type Session } from "../lib/core/session";

const step = (s: Session) => nextStep(s);

describe("fast path: when the AI is not needed", () => {
  const pension = applyInput(newSession(), { type: "need", need: "pension" }).session; // asks age
  const confirming = applyInput(pension, { type: "text", text: "पचास साल" }).session; // read-back pending

  it("short, clear answers skip the agent", () => {
    expect(isSimpleAnswer("पचास साल", step(pension))).toBe(true);
    expect(isSimpleAnswer("haan", step(confirming))).toBe(true);
    expect(isSimpleAnswer("ହଁ", step(confirming))).toBe(true);
    expect(isSimpleAnswer("batai pe", step(pension))).toBe(true);
  });

  it("questions, 'but…' and long answers go to the agent", () => {
    expect(isSimpleAnswer("haan, lekin zameen pita ke naam hai", step(confirming))).toBe(false);
    expect(isSimpleAnswer("certificate banwane mein kitna paisa lagta hai", step(pension))).toBe(false);
    expect(isSimpleAnswer("ହଁ, କିନ୍ତୁ ଜମି ବାପାଙ୍କ ନାମରେ", step(confirming))).toBe(false);
    expect(isSimpleAnswer("woh to abhi chalis paar kar chuke hain pure bayalis ke hain", step(pension))).toBe(false);
    // the first open turn ("what do you need?") always gets the warm agent reply
    expect(isSimpleAnswer("pension", step(newSession()))).toBe(false);
  });

  it("detects questions in all three languages", () => {
    expect(looksLikeQuestion("pension kab milegi")).toBe(true);
    expect(looksLikeQuestion("पैसा कब आएगा")).toBe(true);
    expect(looksLikeQuestion("ଟଙ୍କା କେବେ ଆସିବ")).toBe(true);
    expect(looksLikeQuestion("pachas saal")).toBe(false);
  });
});

describe("voice commands", () => {
  it("understands repeat / slow / more time — only when that's the whole utterance", () => {
    expect(voiceCommand("फिर से बोलिए")).toBe("repeat");
    expect(voiceCommand("dobara bolo")).toBe("repeat");
    expect(voiceCommand("ଆଉଥରେ କୁହନ୍ତୁ")).toBe("repeat");
    expect(voiceCommand("thoda dheere boliye")).toBe("slow");
    expect(voiceCommand("ଧୀରେ କୁହନ୍ତୁ")).toBe("slow");
    expect(voiceCommand("mujhe thoda samay do")).toBe("more_time");
    expect(voiceCommand("mera beta phir se school jaane laga hai aur wheelchair chahiye")).toBeNull();
    expect(voiceCommand("पचास साल")).toBeNull();
  });
});

describe("meaningful acknowledgements", () => {
  const say = (s: Session, text: string) => {
    const input: Input = { type: "text", text };
    return { next: applyInput(s, input).session, input };
  };

  it("acknowledges what was understood, in the person's language", () => {
    const s = applyInput(newSession(), { type: "need", need: "device" }).session; // asks certificate
    const { next, input } = say(s, "nahi bana");
    expect(ackFor(s, next, input)).toBe("अच्छा, अभी प्रमाण पत्र नहीं बना है।");

    const o = applyInput(newSession("or"), { type: "need", need: "farm_income" }).session; // asks farmerType
    const r = say(o, "ଭାଗଚାଷ");
    expect(ackFor(o, r.next, r.input)).toBe("ଆଚ୍ଛା, ଭାଗଚାଷ କରନ୍ତି।");
  });

  it("'don't know' is met kindly; read-backs and results need no extra ack", () => {
    const s = applyInput(newSession(), { type: "need", need: "pension" }).session;
    const unk = say(s, "pata nahi");
    expect(ackFor(s, unk.next, unk.input)).toBe("कोई बात नहीं।");
    const num = say(s, "pachas saal"); // → read-back is the acknowledgement
    expect(ackFor(s, num.next, num.input)).toBeUndefined();
  });

  it("confirming a read-back says 'noted'", () => {
    let s = applyInput(newSession(), { type: "need", need: "pension" }).session;
    s = applyInput(s, { type: "text", text: "pachas saal" }).session;
    const r = say(s, "haan");
    expect(ackFor(s, r.next, r.input)).toBe("जी, नोट कर लिया।");
  });
});
