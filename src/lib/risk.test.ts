import { describe, expect, it } from "vitest";
import { classifyVT, hostOf, runHeuristic, worstRisk } from "./risk";
import { encodeBase64Url } from "./base64";

describe("hostOf", () => {
  it.each([
    ["https://www.example.com/path?q=1", "example.com"],
    ["HTTP://Example.COM", "example.com"],
    ["example.com?x=1", "example.com"],
    ["example.com#frag", "example.com"],
    ["example.com:8080/x", "example.com"],
    ["https://user:pw@example.com/x", "example.com"],
    ["https://paypal.com@evil.xyz/login", "evil.xyz"],
    ["  www.example.com  ", "example.com"],
  ])("%s -> %s", (raw, host) => expect(hostOf(raw)).toBe(host));
});

describe("runHeuristic", () => {
  it("is SAFE for an ordinary domain", () => expect(runHeuristic("https://tokopedia.com/p/1")).toEqual({ risk: "SAFE", reasons: [] }));
  it.each(["https://promo.xyz", "https://promo.xyz/", "https://promo.xyz?ref=1", "https://promo.xyz#a", "https://promo.xyz:8080/x", "https://user@promo.xyz"])(
    "flags a bad TLD even with extras: %s",
    (u) => expect(runHeuristic(u).risk).toBe("DANGER"),
  );
  it("does not flag a bad TLD that only appears in the path", () => {
    expect(runHeuristic("https://example.com/redirect.xyz").risk).toBe("SAFE");
  });
  it("flags dangerous keywords, typosquats and warns on promo words", () => {
    expect(runHeuristic("https://cepat-kaya-banget.com").risk).toBe("DANGER");
    expect(runHeuristic("https://tok0pedia.com").risk).toBe("DANGER");
    const w = runHeuristic("https://hadiah-gratis.com");
    expect(w.risk).toBe("WARNING");
    expect(w.reasons.length).toBeGreaterThan(0);
  });
  it("warns on many digits, many hyphens and deep subdomains", () => {
    expect(runHeuristic("https://shop12345.com").risk).toBe("WARNING");
    expect(runHeuristic("https://a-b-c-d-e.com").risk).toBe("WARNING");
    expect(runHeuristic("https://a.b.c.d.example.com").risk).toBe("WARNING");
  });
  it("warns when an @ hides the real host", () => {
    const r = runHeuristic("https://google.com@example.com/login");
    expect(r.risk).toBe("WARNING");
    expect(r.reasons.join(" ")).toMatch(/@/);
  });
  it("DANGER beats WARNING reasons", () => {
    expect(runHeuristic("https://hadiah-12345.xyz").risk).toBe("DANGER");
  });
  it("digits in the path do not count", () => expect(runHeuristic("https://example.com/order/1234567").risk).toBe("SAFE"));
});

describe("classifyVT", () => {
  const s = (malicious: number, suspicious = 0) => ({ malicious, suspicious, harmless: 0, undetected: 0 });
  it("thresholds", () => {
    expect(classifyVT(s(0))).toBe("SAFE");
    expect(classifyVT(s(0, 2))).toBe("SAFE");
    expect(classifyVT(s(0, 3))).toBe("WARNING");
    expect(classifyVT(s(1))).toBe("WARNING");
    expect(classifyVT(s(2))).toBe("WARNING");
    expect(classifyVT(s(3))).toBe("DANGER");
  });
});

describe("worstRisk", () => {
  it("returns the more severe level in either order", () => {
    expect(worstRisk("SAFE", "DANGER")).toBe("DANGER");
    expect(worstRisk("DANGER", "WARNING")).toBe("DANGER");
    expect(worstRisk("WARNING", "SAFE")).toBe("WARNING");
    expect(worstRisk("SAFE", "SAFE")).toBe("SAFE");
  });
});

describe("encodeBase64Url (VirusTotal url id)", () => {
  it("has no padding, plus or slash", () => {
    const id = encodeBase64Url("https://example.com/?a=>>>&b=???");
    expect(id).not.toMatch(/[+/=]/);
  });
  it("matches the known VirusTotal id format", () => {
    expect(encodeBase64Url("http://www.example.com/")).toBe("aHR0cDovL3d3dy5leGFtcGxlLmNvbS8");
  });
});
