import { set } from "./path.js";

/**
 * Flatten nested JSON object to dot notation keys
 * @param obj - The object to flatten
 * @param prefix - The prefix to add to the keys
 * @param res - The result object
 * @returns The flattened object
 */
export const flatten = (obj: any, prefix = "", res: any = {}): any => {
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            const prop = prefix ? `${prefix}.${key}` : key;
            if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
                flatten(obj[key], prop, res);
            } else {
                res[prop] = obj[key];
            }
        }
    }
    return res;
};

/**
 * Unflatten dot notation keys to nested JSON object
 * @param obj - The object to unflatten
 * @returns The unflattened object
 */
export const unflatten = (obj: any): any => {
    const res: any = {};
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            set(res, key, obj[key]);
        }
    }
    return res;
};
