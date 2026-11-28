import { describe, expect, it } from "vitest";
import { checkClaims, isClean, numbersIn } from "../lib/safety/claims";

describe("claim check for agent answers", () => {
  it("reads numbers written as digits or words", () => {
    expect(numbersIn("₹6,000 साल में")).toEqual([6000]);
    expect(numbersIn("एक-दो महीने")).toEqual([1, 2]);
    expect(numbersIn("पंद्रह दिन")).toEqual([15]);
    expect(numbersIn("ପନ୍ଦର ଦିନ")).toEqual([15]);
  });

  it("flags the real case from testing: an unsupported 'one or two months'", () => {
    const answer = "कार्ड मिलने में आमतौर पर कुछ हफ़्तों से लेकर एक-दो महीने तक का समय लग सकता है।";
    const sources = ["UDID card banwane mein kitne din lagte hain?", "दिव्यांग प्रमाण पत्र और UDID कार्ड — कहाँ जाएँ: ज़िला अस्पताल का मेडिकल बोर्ड।"];
    const c = checkClaims(answer, sources);
    expect(c.numbers).toContain(2);
    expect(c.durations).toEqual(expect.arrayContaining(["week", "month"]));
    expect(isClean(c)).toBe(false);
  });

  it("passes numbers and periods that the sources contain", () => {
    const answer = "पीएम किसान में साल में ₹6,000 मिलते हैं।";
    const sources = ["PM-KISAN: साल में ₹6,000, सीधे बैंक खाते में।"];
    expect(isClean(checkClaims(answer, sources))).toBe(true);
  });

  it("allows the person's own numbers and 'one moment' phrasing", () => {
    expect(isClean(checkClaims("आपकी माताजी 68 साल की हैं, एक पल।", ["meri maa 68 saal ki hain"]))).toBe(true);
  });

  it("checks Odia too", () => {
    const c = checkClaims("ଏଥିପାଇଁ ତିନି ମାସ ଲାଗେ।", ["UDID କାର୍ଡ ପାଇଁ ଜିଲ୍ଲା ହସ୍ପିଟାଲ ଯାଆନ୍ତୁ।"]);
    expect(c.numbers).toContain(3);
    expect(c.durations).toContain("month");
  });
});
