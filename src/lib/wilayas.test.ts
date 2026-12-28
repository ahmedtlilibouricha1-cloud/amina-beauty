import { describe, expect, it } from "vitest";
import { WILAYAS, carrierWilaya, wilayaLabel } from "./wilayas";
describe("Tunisian governorates", () => {
  it("lists all 24 governorates", () => {
    expect(WILAYAS).toHaveLength(24);
    expect(WILAYAS.map((w) => w.code)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
    expect(WILAYAS.find((w) => w.code === 15)?.fr).toBe("Sfax");
    expect(WILAYAS.find((w) => w.code === 22)?.ar).toBe("قفصة");
  });
  it("renders each governorate in the selected language", () => {
    expect(wilayaLabel("Sfax", "ar")).toBe("صفاقس");
    expect(wilayaLabel("قفصة", "fr")).toBe("Gafsa");
  });
  it("does not rewrite a Tunisian governorate name", () => {
    expect(carrierWilaya("Sfax")).toBe("Sfax");
  });
});
