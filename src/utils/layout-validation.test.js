import { isValidLayout } from "./layout-validation";

import baseLayout from "../layouts/hashfrog-base.json";
import tournamentS10Layout from "../layouts/hashfrog-tournament-s10.json";
import mentor2026Layout from "../layouts/hashfrog-mentor-2026.json";
import leagueS10Layout from "../layouts/hashfrog-league-s10.json";
import SAWSBeginnerLayout from "../layouts/hashfrog-saws-beginner.json";
import escapeFromKakLayout from "../layouts/hashfrog-escape-from-kak.json";
import linsoLayout from "../layouts/hashfrog-linso.json";

describe("isValidLayout", () => {
  it("accepts every bundled layout", () => {
    [
      baseLayout,
      tournamentS10Layout,
      mentor2026Layout,
      leagueS10Layout,
      SAWSBeginnerLayout,
      escapeFromKakLayout,
      linsoLayout,
    ].forEach(layout => {
        expect(isValidLayout(layout)).toBe(true);
    });
  });

  it("accepts a minimal valid layout", () => {
    expect(isValidLayout({ layoutConfig: { width: 100, height: 200 }, components: [] })).toBe(true);
  });

  it("rejects null and undefined", () => {
    expect(isValidLayout(null)).toBe(false);
    expect(isValidLayout(undefined)).toBe(false);
  });

  it("rejects non-object values", () => {
    expect(isValidLayout("layout")).toBe(false);
    expect(isValidLayout(42)).toBe(false);
    expect(isValidLayout([])).toBe(false);
  });

  it("rejects a layout without layoutConfig", () => {
    expect(isValidLayout({ components: [] })).toBe(false);
  });

  it("rejects a layout whose layoutConfig is not an object", () => {
    expect(isValidLayout({ layoutConfig: "config", components: [] })).toBe(false);
    expect(isValidLayout({ layoutConfig: [100, 200], components: [] })).toBe(false);
  });

  it("rejects a layout with non-numeric dimensions", () => {
    expect(isValidLayout({ layoutConfig: { width: "100", height: 200 }, components: [] })).toBe(false);
    expect(isValidLayout({ layoutConfig: { width: 100 }, components: [] })).toBe(false);
    expect(isValidLayout({ layoutConfig: { width: NaN, height: 200 }, components: [] })).toBe(false);
  });

  it("rejects a layout without a components array", () => {
    expect(isValidLayout({ layoutConfig: { width: 100, height: 200 } })).toBe(false);
    expect(isValidLayout({ layoutConfig: { width: 100, height: 200 }, components: {} })).toBe(false);
  });
});
