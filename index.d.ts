declare const nameMap: {
    /**
     * The emoji name to unicode emoji character mapping.
     */
    emoji: Record<string, string>;

    /**
     * Gets the emoji character (unicode) by providing the name.
     *
     * @param name The emoji name (e.g. `"heart_eyes"` or `":heart_eyes:"`).
     * @returns The emoji character (unicode), or `undefined` if not found.
     */
    get(name: string): string | undefined;
};

export = nameMap;
