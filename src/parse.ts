interface ParseOptions {
    /** The fallback value to return if the JSON string is invalid. */
    fallback?: any;
    /** A function that transforms the results. This function is called for each member of the object. If a member contains nested objects, the nested objects are transformed before the parent object is. */
    reviver?: (this: any, key: string, value: any) => any;
}

/**
 * Parse a JSON string into an object
 * @param text - The JSON string to parse
 * @param options - The options for the parse function
 * @param options.fallback - The fallback value to return if the JSON string is invalid.
 * @param options.reviver - A function that transforms the results. This function is called for each member of the object. If a member contains nested objects, the nested objects are transformed before the parent object is.
 * @returns The parsed object or the fallback value
 */
export const parse = <T = any>(text: string, options: ParseOptions = {}): T | null => {
    try {
        return JSON.parse(text, options.reviver);
    } catch {
        return options.fallback ?? null;
    }
};

interface StringifyOptions {
    /** A function that transforms the results. */
    replacer?: (this: any, key: string, value: any) => any;
    /** The fallback value to return if the object is not JSON-serializable. */
    fallback?: string;
    /** Adds indentation, white space, and line break characters to the return-value JSON text to make it easier to read. */
    space?: number;
}

/**
 * Stringify an object into a JSON string
 * @param value - The object to stringify
 * @param options - The options for the stringify function
 * @param options.replacer - A function that transforms the results.
 * @param options.fallback - The fallback value to return if the object is not JSON-serializable
 * @param options.space - Adds indentation, white space, and line break characters to the return-value JSON text to make it easier to read.
 * @returns The JSON string or the fallback value
 */
export const stringify = (value: any, options: StringifyOptions = {}): string => {
    try {
        return JSON.stringify(value, options.replacer, options.space);
    } catch {
        return options.fallback ?? "";
    }
};
