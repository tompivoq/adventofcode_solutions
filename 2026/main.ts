import {part1 as dec1Part1, part2 as dec1Part2} from "./dec1";
import {part1 as dec2Part1, part2 as dec2Part2} from "./dec2";
import {part1 as dec3Part1, part2 as dec3Part2} from "./dec3";
import yargs from "yargs";
import { isNumber } from "lodash";
import process from "process";
import { DaySolution } from "./types";

const puzzleDays: Record<number, DaySolution> = {
    1: {
        part1: dec1Part1,
        part2: dec1Part2
    },
    2: {
        part1: dec2Part1,
        part2: dec2Part2
    },
    3: {
        part1: dec3Part1,
        part2: dec3Part2
    }
}

async function main() {
    const args = await yargs(process.argv.slice(2)).argv;

    const dayToRun = isNumber(args["day"]) ? args["day"] : undefined;
    if(!dayToRun) {
        console.error("Please pass in required --day argument");
        return;
    }
    const dayRunner = puzzleDays[dayToRun];
    if(!dayRunner) {
        console.error(`No puzzle found for day ${dayToRun}`);
        return;
    }
    const partToRun = args["part"] ?? 1;
    if(partToRun !== 1 && partToRun !== 2) {
        console.error(`Invalid part specified: ${partToRun}`);
        return;
    }

    const runners = partToRun === 1 ? dayRunner.part1 : dayRunner.part2;

    const isTest = args["test"] ?? false;
    if(isTest) {
        const testResult = runners.runTest();
        console.log(`Result ${dayToRun}. december (test): ${testResult}`);
        return;
    }
    const realResult = runners.runReal();
    console.log(`Result ${dayToRun}. december: ${realResult}`);
}

main();