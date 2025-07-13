/**
 * Deep equality check for JSON objects.
 * @param a - The first object to compare
 * @param b - The second object to compare
 * @returns True if the objects are equal, false otherwise
 */
export const equals = (a: any, b: any): boolean => {
    if (a === b) return true;
    if (typeof a !== typeof b) return false;
    if (typeof a !== "object" || a === null || b === null) return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const aKeys = Object.keys(a);
    const bKeys = Object.keys(b);
    if (aKeys.length !== bKeys.length) return false;
    for (const key of aKeys) {
        if (bKeys.indexOf(key) === -1 || !equals(a[key], b[key])) return false;
    }
    return true;
};
