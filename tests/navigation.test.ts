import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { schemeJump, type SchemeNames } from "../lib/core/open";
import { voiceCommand } from "../lib/conversation/fast-path";

const schemes = (JSON.parse(fs.readFileSync("public/data/open-schemes.json", "utf8")) as { schemes: (SchemeNames & { minor: boolean })[] }).schemes;
const mudra = schemes.find((s) => s.aliases.includes("mudra yojana"))!;

describe("voice navigation: back and home", () => {
  it.each([
    ["wapas jao", "back"],
    ["वापस", "back"],
    ["पीछे जाओ", "back"],
    ["go back please", "back"],
    ["ପଛକୁ ଯାଆନ୍ତୁ", "back"],
    ["होम", "home"],
    ["shuru se karo", "home"],
    ["main menu", "home"],
  ])("%s -> %s", (text, cmd) => expect(voiceCommand(text)).toBe(cmd));

  it.each(["paisa wapas nahi aaya", "ghar chahiye", "wapas aana hai bank se", "pension wapas chalu karo"])("%s is not a command", (text) =>
    expect(["back", "home"]).not.toContain(voiceCommand(text)),
  );

  it("keeps the old commands", () => {
    expect(voiceCommand("फिर से")).toBe("repeat");
    expect(voiceCommand("धीरे बोलिए")).toBe("slow");
  });
});

describe("naming a scheme opens its card from anywhere outside a check", () => {
  it("from the home screen", () => {
    expect(schemeJump({ needs: [] }, "mudra yojana ke baare mein batao", schemes)).toEqual({ sector: mudra.sector, scheme: mudra.id });
  });
  it("from another sector's screen", () => {
    expect(schemeJump({ needs: [], topic: { sector: "food_security" } }, "mudra loan", schemes)?.scheme).toBe(mudra.id);
  });
  it("not the card already open", () => {
    expect(schemeJump({ needs: [], topic: { sector: mudra.sector, scheme: mudra.id } }, "mudra loan kitna milega", schemes)).toBeUndefined();
  });
  it("never during an eligibility check", () => {
    expect(schemeJump({ needs: ["pension"] }, "mudra yojana", schemes)).toBeUndefined();
  });
  it("nothing named, nothing opened", () => {
    expect(schemeJump({ needs: [] }, "mujhe madad chahiye", schemes)).toBeUndefined();
  });
});
