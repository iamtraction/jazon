import { clone } from "../src/clone";

describe("clone", () => {
    it("clones a simple object", () => {
        const obj = { a: 1 };
        expect(clone(obj)).toEqual(obj);
        expect(clone(obj)).not.toBe(obj);
    });
    it("clones a nested object", () => {
        const obj = { a: { b: 2 } };
        const cloned = clone(obj);
        expect(cloned).toEqual(obj);
        expect(cloned.a).not.toBe(obj.a);
    });
});
