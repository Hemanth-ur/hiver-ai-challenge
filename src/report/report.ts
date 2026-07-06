import { EvaluationResult } from "../types";

export interface Report {

    totalEmails: number;

    averageScore: number;

    highestScore: number;

    lowestScore: number;

    passed: number;

    failed: number;

}

export function generateReport(
    evaluations: EvaluationResult[]
): Report {

    const totalEmails = evaluations.length;

    const scores = evaluations.map(e => e.overall);

    const averageScore =
        Number(
            (
                scores.reduce(
                    (a, b) => a + b,
                    0
                ) / totalEmails
            ).toFixed(2)
        );

    const highestScore = Math.max(...scores);

    const lowestScore = Math.min(...scores);

    const passed =
        evaluations.filter(
            e => e.overall >= 50
        ).length;

    const failed = totalEmails - passed;

    return {

        totalEmails,

        averageScore,

        highestScore,

        lowestScore,

        passed,

        failed

    };

}