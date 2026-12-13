import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { POST } from "@/app/api/nearby/route";
import { distanceWords, kmBetween, mapsSearch, nearbyAsked, OFFICE_KINDS, officesForCard, officesIn, placeIn, type DistrictRow, type OfficeKind } from "@/lib/core/nearby";
import { findNearby, findTown } from "@/lib/nearby.server";
import { kindsOf } from "@/lib/nearby-kinds";
import { DOCUMENTS } from "@/lib/core/rules";

const rows = JSON.parse(readFileSync("public/data/districts.json", "utf8")) as DistrictRow[];
const cards = JSON.parse(readFileSync("public/data/open-schemes.json", "utf8")).schemes as { id: string; where: { en: string } | null }[];
const where = (id: string) => officesForCard(cards.find((c) => c.id === id)!.where?.en);

describe("which offices a card sends people to", () => {
  it("reads them from the card's official line", () => {
    expect(where("pm_vishwakarma")).toEqual(["csc"]);
    expect(where("pmjjby")).toEqual(["bank", "post_office"]);
    expect(where("or_mbp_pension")).toEqual(["csc", "block"]);
    expect(where("jh_abua_awas")).toEqual(["panchayat", "block"]);
    expect(where("onorc")).toEqual(["ration"]);
    expect(where("pmuy")).toEqual(["gas"]);
    expect(where("one_stop_centre")).toEqual(["one_stop"]);
  });
  it("gives the card's own advice when no office is named, a CSC for online forms, and nothing for a helpline or a school", () => {
    expect(where("pmay_g")).toEqual(["block", "csc"]);
    expect(where("nsp")).toEqual(["csc"]);
    expect(where("mission_vatsalya")).toEqual([]);
    expect(where("tn_student_bus_pass")).toEqual([]);
  });
  it("reads where a missing paper is made", () => {
    expect(officesIn("District hospital (medical board) or online via CSC")).toEqual(["district_hospital", "csc"]);
    expect(officesIn("Tehsil office or CSC")).toEqual(["tehsil", "csc"]);
    expect(officesIn("Gram panchayat or municipality")).toEqual(["panchayat", "municipality"]);
    expect(officesIn("Photo studio")).toEqual([]);
    expect(Object.values(DOCUMENTS).flatMap((d) => officesIn(d.where_en)).length).toBeGreaterThan(8);
  });
});

describe("is the question about an office nearby?", () => {
  it.each([
    ["सबसे नज़दीकी जन सेवा केंद्र कहाँ है?", ["csc"]],
    ["सबसे नजदीक अस्पताल कहां है", ["hospital"]],
    ["मेरे पास का बैंक कहाँ है", ["bank"]],
    ["आसपास कोई पोस्ट ऑफिस है क्या", ["post_office"]],
    ["sabse nazdeeki CSC kahan hai", ["csc"]],
    ["nearest district hospital", ["district_hospital"]],
    ["where is the post office?", ["post_office"]],
    ["सीतापुर में ज़िला अस्पताल कहाँ है?", ["district_hospital"]],
    ["जन सेवा केन्द्र कहाँ है", ["csc"]],
    ["कोरापुट में hospital कौन सी है?", ["hospital"]],
    ["नज़दीकी दफ़्तर कहाँ है", []],
    ["ପାଖରେ ଥିବା ଡାକଘର କେଉଁଠି", ["post_office"]],
    ["ନିକଟସ୍ଥ ହସ୍ପିଟାଲ କେଉଁଠି ଅଛି", ["hospital"]],
  ])("%s", (text, kinds) => expect(nearbyAsked(text)).toEqual({ kinds }));

  it.each([
    "मेरे पास बैंक खाता है",
    "मेरे पास कागज़ नहीं है",
    "मेरे पास राशन कार्ड नहीं है, कहाँ बनेगा?",
    "बैंक में मेरा पैसा कहाँ अटका है",
    "दिव्यांग प्रमाण पत्र कहाँ बनेगा?",
    "मुद्रा लोन के लिए कहाँ आवेदन करें?",
    "where do I apply for Ayushman card",
    "अस्पताल में इलाज का कितना पैसा मिलता है",
    "मेरे पास ज़मीन नहीं है",
    "mere paas bank account hai",
    "my husband is in hospital",
    "पंचायत ने पैसे माँगे",
    "मुद्रा लोन कौन सा बैंक देता है",
    "कौन सा बैंक",
  ])("not: %s", (text) => expect(nearbyAsked(text)).toBeUndefined());
});

describe("the district or town they name", () => {
  const at = (text: string, region?: string, answer = false) => placeIn(text, rows, region, answer)?.name?.en;
  it("understands it in three scripts, by sound, and inside a question", () => {
    expect(at("सीतापुर में सबसे नज़दीकी अस्पताल", "IN-UP")).toBe("Sitapur");
    expect(at("मुज़फ़्फ़रपुर", "IN-BR", true)).toBe("Muzaffarpur");
    expect(at("कोरापुट", undefined, true)).toBe("Koraput");
    expect(at("କୋରାପୁଟ", undefined, true)).toBe("Koraput");
    expect(at("ଭୁବନେଶ୍ୱରରେ ହସ୍ପିଟାଲ କେଉଁଠି")).toBe("Bhubaneswar");
    expect(at("bhubaneshwar", undefined, true)).toBe("Bhubaneswar");
    expect(at("nearest bank in Lucknow")).toBe("Lucknow");
    expect(at("मैं पटना से हूँ", undefined, true)).toBe("Patna");
    expect(at("गया", "IN-BR", true)).toBe("Gaya");
  });
  it("does not take an ordinary word for a place", () => {
    expect(at("मेरा कार्ड खो गया, नज़दीकी अस्पताल कहाँ है")).toBeUndefined();
    expect(at("सबसे नज़दीकी जन सेवा केंद्र कहाँ है?")).toBeUndefined();
    expect(at("नहीं", undefined, true)).toBeUndefined();
    expect(at("मुझे नहीं पता", undefined, true)).toBeUndefined();
  });
  it("picks the one in their state when two share a name", () => {
    const b = (r: string) => placeIn("बिलासपुर", rows, r, true)!;
    expect(b("IN-CT").lat).toBeLessThan(25);
    expect(b("IN-HP").lat).toBeGreaterThan(30);
  });
  it("has the districts of the states we serve", () => {
    const n = (st: string) => rows.filter((r) => r[0] === st).length;
    expect(n("IN-OR")).toBeGreaterThanOrEqual(30);
    expect(n("IN-UP")).toBeGreaterThanOrEqual(75);
    expect(n("IN-BR")).toBeGreaterThanOrEqual(38);
  });
});

describe("distances and links", () => {
  it("measures in a straight line", () => {
    expect(kmBetween({ lat: 20.2961, lng: 85.8245 }, { lat: 20.4625, lng: 85.883 })).toBeCloseTo(19.5, 0);
    expect(distanceWords(0.4, "en")).toBe("under 1 km");
    expect(distanceWords(3.2, "hi")).toBe("लगभग 3 किलोमीटर");
  });
  it("never puts the phone's coordinates in the Google link", () => {
    for (const k of OFFICE_KINDS) expect(mapsSearch(k, { lat: 20.29612, lng: 85.82451 })).not.toMatch(/20\.|85\./);
    expect(decodeURIComponent(mapsSearch("csc", { lat: 1, lng: 2, name: { en: "Sitapur", hi: "", or: "" } }))).toContain("near Sitapur, India");
  });
});

const raw = (name: string, tag: string) => ({ t: { name, [tag.split("=")[0]]: tag.split("=")[1] }, p: [20, 85] as [number, number] });

describe("which places on the map count", () => {
  it.each([
    ["District Headquarters Hospital", "amenity=hospital", ["district_hospital", "hospital"]],
    ["Government Hospital", "amenity=hospital", ["hospital"]],
    ["Semiliguda CHC", "healthcare=centre", ["hospital"]],
    ["Apollo Hospital", "amenity=hospital", []],
    ["Hi Tech Medical College", "amenity=hospital", []],
    ["Sub-District Hospital, Kuchinda", "amenity=hospital", ["hospital"]],
    ["Generic Aadhar", "shop=yes", []],
    ["Dr Satyajeet Singh, Aiims Patna, Neuropsychiatrist", "amenity=doctors", []],
    ["Purani Tehsil", "office=government", []],
    ["Janpad Panchayat Geedam", "office=government", ["block"]],
    ["Ration Store", "shop=convenience", []],
    ["Bangalore One Citizen Service Center", "office=government", ["csc"]],
    ["One Stop Party Shop", "shop=toys", []],
    ["Bengaluru North Taluk Office", "office=government", ["tehsil"]],
    ["Deputy Commissioner's Office", "office=government", ["collector"]],
    ["Commissioner of Railway Safety", "office=government", []],
    ["Taluk Panchayat Samiti", "office=government", ["block"]],
    ["Grama Panchayathi Hoovinahalli", "office=government", ["panchayat"]],
    ["BBMP Ward Office", "office=government", ["municipality"]],
    ["BJP Office Madiwala Ward", "office=political_party", []],
    ["Namma Clinic", "amenity=clinic", ["hospital"]],
    ["Sindhu Clinic", "amenity=clinic", []],
    ["Taluk Hospital, Magadi", "amenity=hospital", ["hospital"]],
    ["CGHS Dispensary No.1", "amenity=clinic", []],
    ["ESI Hospital Peenya", "amenity=hospital", []],
    ["Swarnamoyee Indane GAS Godown", "shop=gas", []],
    ["Aident Social Welfare Organisation", "office=ngo", []],
    ["Aadhar Shila Vridha Ashram", "amenity=social_facility", []],
    ["District Women Hospital Banda", "amenity=hospital", ["hospital"]],
    ["District Magistrate Residence", "office=government", []],
    ["District Eye Hospital", "amenity=hospital", []],
    ["Government Ayurvedic Hospital", "amenity=hospital", []],
    ["CSC Jan Seva Kendra", "shop=copyshop", ["csc"]],
    ["Samsung Service Centre", "shop=electronics", []],
    ["Jan Aushadhi Kendra", "shop=chemist", []],
    ["Block Development Office", "office=government", ["block"]],
    ["Block Education Office", "office=government", []],
    ["Gram Panchayat Office", "office=government", ["panchayat"]],
    ["Tahasil Office Khurdha", "office=government", ["tehsil"]],
    ["Sub-Collector Office", "office=government", []],
    ["District Collector Office", "office=government", ["collector"]],
    ["State Bank of India ATM", "amenity=bank", []],
    ["Priya Beauty Sakhi Centre", "shop=beauty", []],
    ["Krishi University", "office=educational_institution", []],
  ])("%s", (name, tag, kinds) => expect(kindsOf(raw(name, tag))).toEqual(kinds));
});

describe("the nearest, from the app's own copy of the map", () => {
  const km = (k: OfficeKind, at: { lat: number; lng: number }) => findNearby(k, at).map((p) => kmBetween(at, p));
  it("finds hospitals, banks and post offices near towns in our states, nearest first", () => {
    for (const town of ["Koraput", "Bhubaneswar", "Sitapur", "Muzaffarpur", "Ranchi", "Raipur", "Jaipur", "Bhopal", "Amethi", "Patiala", "Pune", "Kolkata", "Guwahati", "Bangalore", "मैसूर"]) {
      const at = placeIn(town, rows, undefined, true)!;
      for (const k of ["hospital", "bank"] as const) {
        const d = km(k, at);
        expect(d.length, `${k} near ${town}`).toBeGreaterThan(0);
        expect(d).toEqual([...d].sort((a, b) => a - b));
        expect(d.at(-1)!).toBeLessThanOrEqual(60);
      }
    }
  });
  it("says nothing is on the map rather than sending someone 75 km to a bank", () => {
    const dahod = placeIn("Dahod", rows, undefined, true)!;
    expect(findNearby("hospital", dahod).length).toBeGreaterThan(0);
    expect(findNearby("bank", dahod)).toEqual([]);
  });
  it("finds nothing in the sea instead of something far away", () => expect(findNearby("hospital", { lat: 15, lng: 88 })).toEqual([]));
  it("knows smaller towns too", () => expect(findTown("जयपुर", "IN-OR")?.name?.en).toBe("Jeypore"));
});

describe("Bengaluru", () => {
  const at = placeIn("बैंगलोर में", rows)!;
  it("knows the city by its old and new names", () => {
    for (const t of ["Bangalore", "Bengaluru", "बैंगलोर", "बंगलौर", "बेंगलुरु"]) expect(placeIn(t, rows, undefined, true)?.name?.en, t).toBe("Bengaluru");
  });
  it("finds Bangalore One, Aadhaar, taluk and BBMP offices", () => {
    expect(findNearby("csc", at)[0].name).toMatch(/Bangalore One/);
    for (const k of ["aadhaar", "tehsil", "municipality", "post_office", "gas"] as const) expect(findNearby(k, at).length, k).toBeGreaterThan(0);
  });
  it("does not send people to the next district's hospital or collector", async () => {
    const r = await (await POST(new Request("http://x/api/nearby", { method: "POST", body: JSON.stringify({ kind: "district_hospital", lat: at.lat, lng: at.lng }) }))).json();
    expect(r.instead).toBe(true);
    expect(r.places.length).toBeGreaterThan(2);
    for (const p of r.places) expect(p.name).not.toMatch(/Ramanagara|clinic|dispensary|matern/i);
    expect(findNearby("collector", at)).toEqual([]);
  });
  it("understands the offices' local names", () => {
    expect(nearbyAsked("बैंगलोर वन कहाँ है")?.kinds).toEqual(["csc"]);
    expect(nearbyAsked("where is the nearest taluk office")?.kinds).toEqual(["tehsil"]);
    expect(nearbyAsked("nearest BBMP office")?.kinds).toEqual(["municipality"]);
  });
});

describe("/api/nearby", () => {
  const ask = (body: unknown) => POST(new Request("http://x/api/nearby", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body) }));
  it("refuses anything that is not an office kind, a point in India, or a short place name", async () => {
    for (const b of ["{", "null", {}, { kind: "bank" }, { kind: "pub", lat: 20, lng: 85 }, { kind: "bank", lat: 51.5, lng: 0 }, { place: "x".repeat(81) }, { place: "" }])
      expect((await ask(b)).status).toBe(400);
    expect((await ask("x".repeat(501))).status).toBe(413);
  });
  it("answers from its own data, asking no outside service", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("must not be called"))));
    const r = await (await ask({ kind: "bank", lat: 18.82, lng: 82.72 })).json();
    expect(r.places.length).toBeGreaterThan(0);
    expect((await (await ask({ place: "asdfgh" })).json()).place).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });
});
