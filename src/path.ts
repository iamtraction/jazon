import isPrototype from "./utils/isPrototype.js";

/**
 * Get value at path (e.g., "a.b.c")
 * @param obj - The object to get the value from
 * @param path - The path to the value in dot notation (e.g., "a.b.c")
 * @param defaultValue - The default value to return if the path is not found
 * @returns The value at the path
 */
export const get = (obj: any, path: string, defaultValue?: any): any => {
    if (obj == null) return defaultValue;
    const result = path.split(".").reduce(
        (acc, key) =>
            acc !== undefined && acc !== null && Object.prototype.hasOwnProperty.call(acc, key)
                ? acc[key]
                : undefined,
        obj
    );
    return result === undefined ? defaultValue : result;
};

/**
 * Set value at path
 * @param obj - The object to set the value in
 * @param path - The path in dot notation (e.g., "a.b.c")
 * @param value - The value to set
 */
export const set = (obj: any, path: string, value: any): void => {
    if (obj == null) return;
    const keys = path.split(".");
    if (keys.some(isPrototype)) return;
    let curr = obj;
    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!Object.prototype.hasOwnProperty.call(curr, key) || typeof curr[key] !== "object" || curr[key] === null) {
            curr[key] = {};
        }
        curr = curr[key];
    }
    curr[keys[keys.length - 1]] = value;
};
