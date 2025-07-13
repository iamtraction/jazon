import { merge } from "../src/merge";

describe("merge", () => {
    it("merges two objects deeply", () => {
        expect(merge({ a: 1, b: { c: 2 } }, { b: { d: 3 }, e: 4 })).toEqual({ a: 1, b: { c: 2, d: 3 }, e: 4 });
    });
    it("returns source if target is not object", () => {
        expect(merge(null, { a: 1 })).toEqual({ a: 1 });
    });
    it("returns target if source is not object", () => {
        expect(merge({ a: 1 }, null)).toEqual({ a: 1 });
    });
    it("does not merge properties from the prototype chain", () => {
        const proto = { c: 3 };
        const source = Object.create(proto);
        source.a = 1;
        const target = { b: 2 };
        expect(merge(target, source)).toEqual({ a: 1, b: 2 });
        expect(merge({}, source)).not.toHaveProperty("c");
    });
});
