/**
 * Deep clone for JSON-serializable objects.
 * @param object - The object to clone
 * @returns The cloned object
 */
export const clone = <T>(object: T): T => JSON.parse(JSON.stringify(object));
