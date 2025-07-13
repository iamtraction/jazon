import { flatten, unflatten } from "../src/flatten";

describe("flatten", () => {
    it("flattens a nested object", () => {
        expect(flatten({ a: { b: { c: 2 } } })).toEqual({ "a.b.c": 2 });
    });
    it("flattens a nested object without prototype properties", () => {
        const proto = { "a.c": 3 };
        const obj = Object.create(proto);
        obj["a.b"] = 2;
        const result = flatten(obj);
        expect(result).toEqual({ "a.b": 2 });
    });
});

describe("unflatten", () => {
    it("unflattens a flat object", () => {
        expect(unflatten({ "a.b": 2 })).toEqual({ a: { b: 2 } });
    });
    it("does not include prototype properties", () => {
        const proto = { "a.c": 3 };
        const obj = Object.create(proto);
        obj["a.b"] = 2;
        const result = unflatten(obj);
        expect(result).toEqual({ a: { b: 2 } });
        expect(result.a).not.toHaveProperty("c");
    });
});
