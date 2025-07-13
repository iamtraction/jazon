import { equals } from "../src/equal";

describe("equals", () => {
    it("returns true for deeply equal objects", () => {
        expect(equals({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } })).toBe(true);
    });
    it("returns false for deeply different objects", () => {
        expect(equals({ a: 1, b: { c: 2 } }, { a: 1, b: { c: 3 } })).toBe(false);
    });
    it("returns false for different types", () => {
        expect(equals({ a: 1 }, "1")).toBe(false);
    });
    it("returns false for different object types", () => {
        expect(equals({ a: 1 }, [ 1 ])).toBe(false);
    });
    it("returns false for different lengths", () => {
        expect(equals({ a: 1, b: 2 }, { a: 1 })).toBe(false);
    });
});
