import { SYNONYMS } from "./synonyms";

function normalize(text: string) {

    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, "");

}

export function keyPointCoverage(
    keyPoints: string[],
    generatedReply: string
): number {

    const reply = normalize(generatedReply);

    let matched = 0;

    for (const point of keyPoints) {

        const words =
            normalize(point).split(" ");

        let pointMatched = true;

        for (const word of words) {

            const synonyms =
                SYNONYMS[word] ?? [word];

            const exists =
                synonyms.some(s =>
                    reply.includes(s)
                );

            if (!exists) {
                pointMatched = false;
                break;
            }

        }

        if (pointMatched)
            matched++;

    }

    return Number(
        (
            matched /
            keyPoints.length
        )
        .toFixed(2)
    ) * 100;

}