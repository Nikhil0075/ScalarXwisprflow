import { describe, expect, it } from "vitest";
import { detectRelation } from "../lib/core/relation";
import { applyInput, newSession } from "../lib/core/session";

describe("who the help is for", () => {
  it("finds the relation in Hinglish, Hindi, Odia and English", () => {
    expect(detectRelation("mera beta chal nahi sakta")).toBe("son");
    expect(detectRelation("मेरी माँ को पेंशन चाहिए")).toBe("mother");
    expect(detectRelation("ମୋ ସ୍ୱାମୀଙ୍କୁ ପେନସନ ଦରକାର")).toBe("husband"); // Odia case ending
    expect(detectRelation("ମୋ ଝିଅକୁ ଛାତ୍ରବୃତ୍ତି ଦରକାର")).toBe("daughter");
    expect(detectRelation("ମୋ ସ୍ୱାମୀ ପାଇଁ ପେନସନ")).toBe("husband");
    expect(detectRelation("my brother needs a wheelchair")).toBe("brother");
    expect(detectRelation("main khud kisan hoon")).toBe("self");
    expect(detectRelation("pension chahiye")).toBe(undefined);
  });

  it("is remembered from the first mention for the whole conversation", () => {
    let s = applyInput(newSession("hi"), { type: "text", text: "meri behen ko wheelchair chahiye" }).session;
    expect(s.about).toBe("sister");
    s = applyInput(s, { type: "text", text: "nahi bana" }).session;
    s = applyInput(s, { type: "text", text: "mere papa bhi saath rehte hain" }).session; // a later mention doesn't replace it
    expect(s.about).toBe("sister");
  });
});
