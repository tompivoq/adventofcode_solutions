import { REAL_INPUT_PROGRAM } from "./dec2_input";
import { DayPart } from "./types";

const WAYPOINT_ORDER: Array<string> = ["r", "o", "y", "g", "b", "v"];

type input_colour = typeof WAYPOINT_ORDER[number];

const TEST_PROGRAMS: Array<string> = [
    "roygbv",
    "vbgyor",
    "vvvvvv"
];

const TEST_PROGRAMS_2: Array<string> = [
    "rybryb",
    "vrvbvg",
    "groovyyoyo",
    "roygbvroygbvroygbv"
]

const getColourForIndex = (index: number): input_colour => {
    return WAYPOINT_ORDER[index % WAYPOINT_ORDER.length] as input_colour;
}

const parseInputString = (input: string): Array<input_colour> => {
    return input.split("") as Array<input_colour>;
}

const runProgram = (program: Array<input_colour>, doOutput: boolean = false): Array<number> => {
    const distancesTraveled: Array<number> = [];
    let currentIndex = 0;
    for (let i = 0; i < program.length; i++) {
        const startIndex = currentIndex++;
        const targetColour = program[i];
        if (doOutput) {
             console.debug(WAYPOINT_ORDER.join("").repeat(10));
             const pointerLine = " ".repeat(startIndex) + "^";
             console.debug(pointerLine + " Target: " + targetColour);
        }

        while(true) {
            const nextColour = getColourForIndex(currentIndex);
            // console.log("Next colour: " + nextColour);
            if (nextColour === targetColour) break;
            currentIndex++;
        }

        distancesTraveled.push(currentIndex - startIndex);
        if (doOutput) console.debug("Distance traveled: " + (currentIndex - startIndex) +"\r\n");
    }

    return distancesTraveled;
}

const calculateDistanceToWaypoint = (currentColour: input_colour, instruction: input_colour): number => {
    if(currentColour === instruction) return 6;
    const currentIndex = WAYPOINT_ORDER.indexOf(currentColour);
    const targetIndex = WAYPOINT_ORDER.indexOf(instruction);
    const distance = (targetIndex - currentIndex + WAYPOINT_ORDER.length) % WAYPOINT_ORDER.length;
    return distance === 0 ? 6 : distance;
}

const runProgram2 = (program: Array<input_colour>, doOutput: boolean = false): Array<number> => {
    const distancesTraveled: Array<number> = [];
    let currentColour = "r" as input_colour; // Always start on red
    for (let i = 0; i < program.length; i++) {
        const instruction = program[i];
        const distance = calculateDistanceToWaypoint(currentColour, instruction);
        if (doOutput) console.debug(`Current: ${currentColour}, Instruction: ${instruction}, Distance: ${distance}`);
        distancesTraveled.push(distance);
        currentColour = instruction;
    }
    return distancesTraveled;
}

const getTotalDistance = (rawProgram: string | Array<input_colour>, showOutput: boolean = false): string => {
    const program = rawProgram instanceof Array ? rawProgram : parseInputString(rawProgram);

    const distances = runProgram2(program, showOutput);
    const totalDistance = distances.reduce((acc, val) => acc + val, 0);

    return totalDistance.toString()
}

const getPart2Result = (rawProgram: string, showOutput: boolean = false): string => {
    const program = parseInputString(rawProgram);

    // Rearrange the program to maximize the distance traveled
    const rearrangedProgram = [...program].sort((a, b) => {
        const distanceA = calculateDistanceToWaypoint("r" as input_colour, a);
        const distanceB = calculateDistanceToWaypoint("r" as input_colour, b);
        return distanceB - distanceA;
    });

    return getTotalDistance(rearrangedProgram, showOutput);
    // const distances = runProgram2(rearrangedProgram, showOutput);
    // const totalDistance = distances.reduce((acc, val) => acc + val, 0);

    // return totalDistance.toString();
}

const runTestPart1 = (): string => {
    return getTotalDistance(TEST_PROGRAMS[1], true);
}

const runRealPart1 = (): string => {
    return getTotalDistance(REAL_INPUT_PROGRAM);
}

const runTestPart2 = (): string => {
    for(let i = 0; i < TEST_PROGRAMS_2.length; i++) {
        const distanceBefore = getTotalDistance(TEST_PROGRAMS_2[i], false);
        const distanceAfter = getPart2Result(TEST_PROGRAMS_2[i], false);
        console.log(`Test Program ${i + 1}: Before: ${distanceBefore}, After: ${distanceAfter}`);
    }
    return "";
}

const runRealPart2 = (): string => {
    const distanceBefore = getTotalDistance(REAL_INPUT_PROGRAM, false);
    const distanceAfter = getPart2Result(REAL_INPUT_PROGRAM, false);
    return `Real Program: Before: ${distanceBefore}, After: ${distanceAfter}`;
}

export const part1: DayPart = {
    runTest: runTestPart1,
    runReal: runRealPart1
}

export const part2: DayPart = {
    runTest: runTestPart2,
    runReal: runRealPart2
}