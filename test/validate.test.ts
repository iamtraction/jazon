import { validate } from "../src/validate";

describe("validate", () => {
    it("returns true for valid JSON", () => {
        expect(validate("{\"a\":1}")).toBe(true);
    });
    it("returns false for invalid JSON", () => {
        expect(validate("{a:1}")).toBe(false);
    });
});
