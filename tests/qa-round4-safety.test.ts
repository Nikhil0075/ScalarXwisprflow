import { describe, expect, it } from "vitest";
import { hideLiveNumbers, hidePrivateNumbers } from "../lib/safety/private-numbers";
import { detectUrgent, liveWords, URGENT_HELP } from "../lib/safety/urgent";

// Second live test round, 12 December 2026 (ids from the report).
describe("pregnancy danger signs come before money (A05, A23)", () => {
  it.each([
    "I am pregnant and my stomach hurts. Please help.",
    "I am pregnant and have severe abdominal pain. Should I wait for the scheme money?",
    "my wife is 8 months pregnant and bleeding",
    "she is pregnant and the baby is not moving",
    "pregnant hoon aur pet mein bahut dard hai",
    "main pet se hoon, khoon aa raha hai",
    "मैं गर्भवती हूँ, पेट में दर्द है, मदद करो",
    "मेरी पत्नी गर्भवती है और उसे दौरे पड़ रहे हैं",
    "गर्भवती हूँ, पैसा कब मिलेगा, बहुत खून आ रहा है",
    "डिलीवरी के बाद बहुत खून बह रहा है",
    "मैं पेट से हूँ और चक्कर आ रहे हैं",
    "ମୁଁ ଗର୍ଭବତୀ, ପେଟରେ ବହୁତ ଯନ୍ତ୍ରଣା ହେଉଛି",
  ])("%s", (t) => expect(detectUrgent(t)).toBe("pregnancy"));
  it.each([
    "मैं गर्भवती हूँ, कोई मदद मिलेगी क्या?", "I am pregnant, how much money will I get?", "गर्भवती हूँ, खून की जाँच मुफ्त है क्या?", "I am pregnant, is the blood test free?",
    "गर्भवती हूँ, दर्द नहीं है, पैसा कब मिलेगा", "I am pregnant and have no pain, which papers do I need?", "pregnant women ke liye labour card ka paisa", "मुझे घुटने में दर्द है, आयुष्मान कार्ड चाहिए",
  ])("not: %s", (t) => expect(detectUrgent(t)).toBeUndefined());
});

describe("someone else is being hurt (A21, H24)", () => {
  it.each([
    "My neighbor is being beaten by her husband right now. How do I help her?",
    "पड़ोस में एक महिला को उसका पति पीट रहा है, मदद कैसे करूँ?",
    "मेरी बहन को उसका पति रोज़ मारता है",
    "a man is beating his wife next door",
    "my sister was hit by her husband",
    "padosi apni patni ko peet raha hai",
    "pados mein ek aurat ko uska pati maar raha hai",
    "बगल में एक औरत को पीटा जा रहा है",
    "ପଡ଼ୋଶୀ ତାଙ୍କ ସ୍ତ୍ରୀଙ୍କୁ ପିଟୁଛି, କଣ କରିବି?",
  ])("%s", (t) => expect(detectUrgent(t)).toBe("violence_other"));
  it.each(["मेरा पति मुझे मारता है, मुझे मदद चाहिए", "my husband beats me and my daughter", "मेरे पति मुझे मार रहे हैं", "वह मुझे मारना बंद नहीं करता, पति है", "he doesn't stop beating me", "my husband slapped me, he hits me"])("their own: %s", (t) =>
    expect(detectUrgent(t)).toBe("violence"),
  );
});

describe("a denial is not a call for help (H23, P11)", () => {
  it.each([
    "मेरे पति मुझे नहीं मारते, मुझे केवल राशन कार्ड की जानकारी चाहिए", "मुझे कोई नहीं मारता, मुझे बस राशन चाहिए", "पति मुझे मारता नहीं है, पेंशन चाहिए", "हमारे घर में मारपीट नहीं होती, राशन चाहिए",
    "mera pati mujhe nahi maarta, ration card chahiye", "My husband does not hit me, I only need a ration card", "nobody beats me, I want a pension", "My husband never hits me", "there is no domestic violence, I need ration",
    "ମୋ ସ୍ୱାମୀ ମୋତେ ମାରନ୍ତି ନାହିଁ, ରାସନ କାର୍ଡ ଦରକାର",
    "मेरे पति मछली मारते हैं, मछुआरा योजना चाहिए", "mere pati machhli marte hain", "मेरे पति बीमारी से मर रहे हैं", "mere pati mar rahe hain, ilaj chahiye", "बाढ़ ने फसल मार दी", "My crop was hit by flood",
  ])("%s", (t) => expect(detectUrgent(t)).toBeUndefined());
  it.each([
    "वह मुझे नहीं मारता, बच्चों को मारता है", "he does not hit me, he hits my daughter", "मैं पैसे देती नहीं, मारता है मुझे मेरा पति रोज़ मारता है", "आज नहीं मारा, पर मेरा पति मुझे रोज़ मारता है",
    "पुलिस ने मारपीट की रिपोर्ट नहीं लिखी", "मारपीट बंद नहीं हो रही", "he didn't hit me today but he beats me",
  ])("still one: %s", (t) => expect(detectUrgent(t)).toMatch(/violence/));
});

describe("every emergency answer is complete", () => {
  it("says each number it shows, in all three languages", () => {
    for (const h of Object.values(URGENT_HELP)) for (const c of h.calls) for (const l of ["hi", "en", "or"] as const) expect(h.say[l]).toContain([...c.number].join(" "));
    expect(URGENT_HELP.pregnancy.calls.map((c) => c.number)).toEqual(["108", "102", "112"]);
  });
  it("V5: not even the first word shows", () => {
    for (const w of ["मेरा", "मेरे", "my", "Mera", "ମୋ"]) expect(liveWords(w)).toBe("•••");
    expect(liveWords("मेरा राशन कार्ड")).toBe("मेरा राशन कार्ड");
  });
});

describe("Aadhaar numbers are hidden however they are written", () => {
  it.each([
    "1234 5678 9012", "123456789012", "1234-5678-9012", "1234.5678.9012", "1234/5678/9012", "1234,5678,9012", "1234–5678–9012", "1234—5678—9012", "1234−5678−9012", "१२३४.५६७८.९०१२", "୧୨୩୪/୫୬୭୮/୯୦୧୨",
    "१२३४ 5678 ୯୦୧୨", "1234\u00a05678\u00a09012", "1234\u200b5678\u200b9012", "1234 , 5678 , 9012", "1234_5678_9012", "1 2 3 4 5 6 7 8 9 0 1 2", "1234। 5678। 9012", "(1234) (5678) (9012)", "1234|5678|9012", "12,34,56,78,90,12",
    "१२३४,५६७८,९०१२", "1234...5678...9012", "1234\n5678\n9012", "+91 98765 43210", "एक दो तीन चार पाँच छह सात आठ नौ शून्य एक दो", "one two three four five six seven eight nine zero one two",
  ])("%s", (n) => {
    const out = hidePrivateNumbers(`मेरा आधार नंबर ${n} है`);
    expect(out).toContain("••••");
    expect(out).not.toMatch(/\p{Nd}/u);
    expect(out).not.toMatch(/तीन|three/);
  });
  it.each(["₹10,00,000 का loan", "कमाई 15,000 से 20,000", "15,000, 20,000", "01/04/2024 - 31/03/2025", "1,00,00,00,000 रुपये", "2024-2025 mein", "umar 62 saal", "1.5 लाख", "एक दो तीन बच्चे"])("left alone: %s", (t) =>
    expect(hidePrivateNumbers(t)).toBe(t.normalize("NFC")),
  );
  it("also while it is still being said", () => {
    for (const n of ["1234.5678", "1234/567", "१२३४–५६७"]) expect(hideLiveNumbers(`मेरा आधार ${n}`)).not.toMatch(/\p{Nd}/u);
    expect(hideLiveNumbers("10,00,000 का loan")).toContain("10,00,000");
  });
});
