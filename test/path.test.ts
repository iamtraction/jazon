import { get, set } from "../src/path";

describe("get", () => {
    it("gets value at path", () => {
        expect(get({ a: { b: 2 } }, "a.b")).toBe(2);
    });
    it("returns default for missing path", () => {
        expect(get({}, "a.b", 5)).toBe(5);
    });
    it("returns default for null or undefined object", () => {
        expect(get(null, "a.b", 5)).toBe(5);
        expect(get(undefined, "a.b", 5)).toBe(5);
    });
});

describe("set", () => {
    it("sets value at path", () => {
        const obj: any = {};
        set(obj, "a.b.c", 3);
        expect(obj.a.b.c).toBe(3);
    });
    it("sets value at path with existing object", () => {
        const obj: any = { a: { b: 2 } };
        set(obj, "a.b", 3);
        expect(obj.a.b).toBe(3);
    });
    it("overwrites non-object with object when setting nested path", () => {
        const obj: any = { a: { b: 2 } };
        set(obj, "a.b.c", 3);
        expect(obj.a.b.c).toBe(3);
    });
    it("doesn't throw for null or undefined object", () => {
        const obj1: any = null;
        const obj2: any = undefined;
        set(obj1, "a.b", 3);
        set(obj2, "a.b", 3);
    });
    it("does not set prototype properties", () => {
        const obj: any = {};
        set(obj, "__proto__", 3);
        set(obj, "constructor", 3);
        set(obj, "prototype", 3);
        expect(obj.__proto__).toBe(Object.prototype);
        expect(obj.constructor).toBe(Object.prototype.constructor);
        expect(obj.prototype).toBe(undefined);
        set(obj, "a.__proto__.b", 3);
        expect(obj.a).toBeUndefined();
        set(obj, "a.constructor.b", 3);
        expect(obj.a).toBeUndefined();
        set(obj, "a.prototype.b", 3);
        expect(obj.a).toBeUndefined();
    });
});
