import { describe, expect, it } from "vitest";
import { addLeadingZeros } from "./index.ts";

describe("addLeadingZeros", () => {
	it("adds leading zeros when number has fewer digits than target length", () => {
		expect(addLeadingZeros(7, 3)).toBe("007");
		expect(addLeadingZeros(7, 2)).toBe("07");
		expect(addLeadingZeros(7, 1)).toBe("7");
		expect(addLeadingZeros(7, 0)).toBe("7");
		expect(addLeadingZeros(7, -1)).toBe("7");
	});

	it("throws for NaN", () => {
		expect(() => addLeadingZeros(NaN, 2)).toThrow("Expected a finite number");
	});

	it("throws for Infinity", () => {
		expect(() => addLeadingZeros(Infinity, 2)).toThrow("Expected a finite number");
	});

	it("throws for negative Infinity", () => {
		expect(() => addLeadingZeros(-Infinity, 2)).toThrow("Expected a finite number");
	});
});
