import { describe, expect, it } from "vitest";

describe("test storage setup", () => {
  it("provides a functional localStorage API", () => {
    window.localStorage.setItem("sample", "value");
    expect(window.localStorage.getItem("sample")).toBe("value");

    window.localStorage.clear();
    expect(window.localStorage.getItem("sample")).toBeNull();
  });

  it("provides a functional sessionStorage API", () => {
    window.sessionStorage.setItem("sample", "value");
    expect(window.sessionStorage.getItem("sample")).toBe("value");

    window.sessionStorage.clear();
    expect(window.sessionStorage.getItem("sample")).toBeNull();
  });
});
