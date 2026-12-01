
export interface DayPart {
    runTest: () => string;
    runReal: () => string;
}

export interface DaySolution {
    part1: DayPart;
    part2: DayPart;
}