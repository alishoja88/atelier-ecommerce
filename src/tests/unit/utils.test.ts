import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("merges class names correctly", () => {
    expect(cn("flex", "items-center")).toBe("flex items-center");
  });

  it("handles conditional classes", () => {
    const active = true;
    expect(cn("base", active && "active")).toContain("active");
    expect(cn("base", !active && "hidden")).not.toContain("hidden");
  });

  it("resolves tailwind conflicts", () => {
    expect(cn("p-4", "p-8")).toBe("p-8");
  });
});
