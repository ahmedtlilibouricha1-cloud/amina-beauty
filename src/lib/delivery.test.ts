import { describe, expect, it } from "vitest";
import type { StoreSettings } from "./store-settings";
import { pickupFee, resolveDelivery, type DeliveryZone } from "./delivery";

// Tunisian store defaults: delivery is 7 DT unless a governorate has its own price.
const settings = { delivery_fee_flat: 7, free_shipping_threshold: 0 } as StoreSettings;
const zones: DeliveryZone[] = [
  { wilaya: "Sfax", fee: 8, stopdesk_fee: null, eta_days: 2, is_active: true },
  { wilaya: "Tunis", fee: 9, stopdesk_fee: null, eta_days: 3, is_active: true },
];

describe("resolveDelivery", () => {
  it("uses the governorate fee, then the 7 DT flat fee", () => {
    expect(resolveDelivery(settings, zones, "Sfax", 25).fee).toBe(8);
    expect(resolveDelivery(settings, zones, "Gafsa", 25).fee).toBe(7);
  });

  it("does not offer carrier-office pickup until a Tunisian pickup method is configured", () => {
    expect(pickupFee(zones, "Sfax")).toBeNull();
    expect(pickupFee(zones, "Tunis")).toBeNull();
  });

  it("applies a configured free-delivery threshold", () => {
    const withThreshold = { ...settings, free_shipping_threshold: 50 } as StoreSettings;
    expect(resolveDelivery(withThreshold, zones, "Sfax", 50).fee).toBe(0);
    expect(resolveDelivery(withThreshold, zones, "Tunis", 70).fee).toBe(0);
    expect(resolveDelivery(settings, zones, "Sfax", 50).fee).toBe(8);
  });
});
