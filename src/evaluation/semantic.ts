import { SYNONYMS } from "./synonyms";

function normalize(text: string): string[] {

    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .split(/\s+/)
        .filter(Boolean);

}

function expand(words: string[]) {

    const expanded = new Set<string>();

    for (const word of words) {

        expanded.add(word);

        const synonyms =
            SYNONYMS[word];

        if (synonyms) {

            synonyms.forEach(s =>
                expanded.add(s)
            );

        }

    }

    return expanded;

}

export function semanticSimilarity(
    expected: string,
    generated: string
): number {

    const expectedWords =
        expand(normalize(expected));

    const generatedWords =
        expand(normalize(generated));

    const intersection =
        [...expectedWords]
            .filter(word =>
                generatedWords.has(word)
            );

    const union =
        new Set([
            ...expectedWords,
            ...generatedWords
        ]);

    return Number(
        (
            (intersection.length / union.size)
            * 100
        )
        .toFixed(2)
    );

}