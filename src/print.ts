/**
 * Pretty print JSON object
 * @param obj - The object to print
 * @param space - The number of spaces to indent the output
 * @returns The pretty printed JSON string
 */
export const pretty = (obj: any, space: number = 2): string => {
    return JSON.stringify(obj, null, space);
};

/**
 * Minify JSON string
 * @param json - The JSON string to minify
 * @returns The minified JSON string
 */
export const minify = (json: string): string => {
    try {
        return JSON.stringify(JSON.parse(json));
    } catch {
        return "";
    }
};
