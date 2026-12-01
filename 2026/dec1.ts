import { chain, countBy, each, sortBy, take } from "lodash";
import { REAL_INPUT } from "./dec1_input";
import { DayPart } from "./types";

const TEST_INPUT: Array<number> = [
    57,
    57,
    55,
    57,
    76,
    78,
    57,
    45,
    43,
    78,
    43,
    76,
    43,
    78,
    57,
    45,
    57,
    76,
    43,
    43,
    76,
];

interface CountedEntry {
    id: number;
    count: number;
}

const countInstances = (arr: Array<number>): Array<CountedEntry> => {
    return chain(arr)
    .reduce(
        (acc, cur) => {
            acc[cur] = (acc[cur] || 0) + 1;
            return acc;
        },
        {} as Record<number, number>
    )
    .map<CountedEntry>((count, id) => {
        // console.log(`Mapping id: ${id}, count: ${count}`)
        return ({ id: Number(id), count });
    })
    .value()
};

const getMostCommon = (arr: Array<number>, outputCount: number): Array<CountedEntry> => {
    const counts = countInstances(arr);
    const orderedCounts = sortBy(counts, c => c.count).reverse()
    each(orderedCounts, c => console.log(JSON.stringify(c)));
    // console.log(`Counts: ${orderedCounts}`);
    const maxN = take(orderedCounts, outputCount)

    return maxN;
};

const getLeastCommon = (arr: Array<number>, outputCount: number): Array<CountedEntry> => {
    const counts = countInstances(arr);
    const orderedCounts = sortBy(counts, c => c.count)
    each(orderedCounts, c => console.log(JSON.stringify(c)));
    const minN = take(orderedCounts, outputCount)

    return minN;
};

const getPart1Result = (input: Array<number>): string => {
    const mostCommon = getMostCommon(input, 3);
    console.log(`Most common: ${JSON.stringify(mostCommon)}`);
    const multipledResult = mostCommon.reduce((acc, entry) => acc * entry.id, 1);
    return `Three most common: ${JSON.stringify(mostCommon)}, multiplied result: ${multipledResult}`;
}

const runTestPart1 = (): string => {
    return getPart1Result(TEST_INPUT);
}

const runRealPart1 = (): string => {
    return getPart1Result(REAL_INPUT);
}

const getPart2Result = (input: Array<number>): string => {
    const leastCommon = getLeastCommon(input, 3);
    console.log(`Least common: ${JSON.stringify(leastCommon)}`);
    const multipledResult = leastCommon.reduce((acc, entry) => acc * entry.id, 1);
    return `Three least common: ${JSON.stringify(leastCommon)}, multiplied result: ${multipledResult}`;
}

const runTestPart2 = (): string => {
    return getPart2Result(TEST_INPUT);
}

const runRealPart2 = (): string => {
    return getPart2Result(REAL_INPUT);
}

export const part1: DayPart = {
    runTest: runTestPart1,
    runReal: runRealPart1
}

export const part2: DayPart = {
    runTest: runTestPart2,
    runReal: runRealPart2
}