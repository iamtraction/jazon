/**
 * Check if a string is valid JSON
 * @param text - The JSON string to check
 * @returns True if the string is valid JSON, false otherwise
 */
export const validate = (text: string): boolean => {
    try {
        JSON.parse(text);
        return true;
    } catch {
        return false;
    }
};
