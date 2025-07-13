import { pretty, minify } from "../src/print";

describe("pretty", () => {
    it("pretty prints an object", () => {
        expect(pretty({ a: 1 })).toBe(`{
  "a": 1
}`);
        expect(pretty({ a: 1 }, 4)).toBe(`{
    "a": 1
}`);
    });
});

describe("minify", () => {
    it("minifies a JSON string", () => {
        expect(minify(`{
  "a": 1
}`)).toBe("{\"a\":1}");
    });
    it("returns empty string for invalid JSON", () => {
        expect(minify("{a:1}")).toBe("");
    });
});
