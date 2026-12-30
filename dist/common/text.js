export function nullableText(value) {
    const trimmed = value?.trim();
    return trimmed === undefined || trimmed.length === 0 ? null : trimmed;
}
//# sourceMappingURL=text.js.map