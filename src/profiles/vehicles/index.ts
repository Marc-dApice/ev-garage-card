import type { VehicleProfile } from "../types";
import { bydSealion7Performance } from "./byd-sealion-7-performance";
import { genericEv } from "./generic-ev";

const vehicleProfiles: Record<string, VehicleProfile> = {
  [bydSealion7Performance.id]: bydSealion7Performance,
  [genericEv.id]: genericEv,
};

export function getVehicleProfile(id?: string): VehicleProfile {
  return id && Object.hasOwn(vehicleProfiles, id)
    ? vehicleProfiles[id]
    : bydSealion7Performance;
}
