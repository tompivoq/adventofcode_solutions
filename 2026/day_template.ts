import { DayPart } from "./types";

const TEST_INPUT: Array<number> = [];

const getPart1Result = (input: Array<number>): string => {
    return "Not implemented"
}

const runTestPart1 = (): string => {
    return getPart1Result(TEST_INPUT);
}

const runRealPart1 = (): string => {
    return getPart1Result([]);
}

export const part1: DayPart = {
    runTest: runTestPart1,
    runReal: runRealPart1
}

export const part2: DayPart = {
    runTest: () => { return "" },
    runReal: () => { return "" }
}