import { parse, stringify } from "../src/parse";

describe("parse", () => {
    it("parses valid JSON", () => {
        expect(parse("{\"a\":1}")).toEqual({ a: 1 });
    });
    it("returns null for invalid JSON", () => {
        expect(parse("{a:1}")).toEqual(null);
    });
    it("returns fallback for invalid JSON", () => {
        expect(parse("{a:1}", { fallback: { b: 2 } })).toEqual({ b: 2 });
    });
});

describe("stringify", () => {
    it("stringifies valid object", () => {
        expect(stringify({ a: 1 })).toBe("{\"a\":1}");
    });
    it("returns empty string for circular reference", () => {
        const obj: any = {};
        obj.self = obj;
        expect(stringify(obj)).toBe("");
    });
    it("returns fallback for circular reference", () => {
        const obj: any = {};
        obj.self = obj;
        expect(stringify(obj, { fallback: "fallback" })).toBe("fallback");
    });
});
