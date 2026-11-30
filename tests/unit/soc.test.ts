import { describe, expect, it } from "vitest";
import {
  pulseIntervalSeconds,
  socColor,
  socGeometry,
} from "../../src/rendering/soc";

describe("SOC rendering", () => {
  it.each([0, 10, 25, 50, 62, 75, 100])(
    "fills %s%% from right to left",
    (soc) => {
      const geometry = socGeometry(soc, 100, 400);
      expect(geometry.filledWidth).toBe(4 * soc);
      expect(geometry.boundaryX).toBe(500 - 4 * soc);
    },
  );

  it("uses exact colors at defined stops", () => {
    expect(socColor(0)).toBe("rgb(255, 48, 48)");
    expect(socColor(25)).toBe("rgb(255, 139, 0)");
    expect(socColor(50)).toBe("rgb(255, 222, 0)");
    expect(socColor(75)).toBe("rgb(164, 255, 18)");
    expect(socColor(100)).toBe("rgb(61, 255, 20)");
  });

  it("interpolates rather than applying a permanent gradient", () => {
    expect(socColor(62)).toBe("rgb(211, 238, 9)");
  });

  it("calculates the 0.1 percentage point pulse interval", () => {
    expect(pulseIntervalSeconds(82.5, 7)).toBeCloseTo(42.4286, 3);
    expect(pulseIntervalSeconds(82.5, 0)).toBeNull();
    expect(pulseIntervalSeconds(undefined, 7)).toBeNull();
  });
});
