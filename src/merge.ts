/**
 * Deep merge two JSON objects.
 *
 * This function does not modify the input `target` or `source` objects.
 * It returns a new merged object.
 *
 * @param target - The target object
 * @param source - The source object
 * @returns The merged object
 */
export const merge = (target: any, source: any): any => {
    if (typeof target !== "object" || target === null) return source;
    if (typeof source !== "object" || source === null) return target;
    const result = { ...target };
    for (const key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
            if (typeof source[key] === "object" && source[key] !== null && !Array.isArray(source[key])) {
                result[key] = merge(target[key], source[key]);
            } else {
                result[key] = source[key];
            }
        }
    }
    return result;
};
