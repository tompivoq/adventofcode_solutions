import { REAL_INPUT_MAP, TEST_INPUT_MAPS, TEST_INPUT_MAPS_2 } from "./dec3_input";
import { DayPart } from "./types";

type GridValue = "." | "#"

interface Position {
    x: number;
    y: number;
}
interface SquareCorners {
    leftTopCorner: Position;
    rightTopCorner: Position;
    leftBottomCorner: Position;
    rightBottomCorner: Position;
}

const getMapMatrix = (input: Array<string>): Array<Array<GridValue>> => {
    return input.map(row => row.split("") as Array<GridValue>);
}

const hasTree = (mapMatrix: Array<Array<GridValue>>, pos: {x: number, y: number}): boolean => {
    return mapMatrix[pos.y][pos.x] === "#";
}

const countGridAlignedSquares = (mapMatrix: Array<Array<GridValue>>, pos: {x: number, y: number}): number => {
    let treeSquares = 0;
    let sideLength = 1;
    while(pos.x + sideLength < mapMatrix[pos.y].length && pos.y + sideLength < mapMatrix.length) {
        const rightTopCorner = { x: pos.x + sideLength, y: pos.y };
        const leftBottomCorner = { x: pos.x, y: pos.y + sideLength };
        const rightBottomCorner = { x: pos.x + sideLength, y: pos.y + sideLength };
        if(hasTree(mapMatrix, rightTopCorner) && 
            hasTree(mapMatrix, leftBottomCorner) &&
            hasTree(mapMatrix, rightBottomCorner)) {
            // console.log(`Square found with corners at (${pos.y},${pos.x}) (${rightTopCorner.y},${rightTopCorner.x}) (${leftBottomCorner.y},${leftBottomCorner.x}) (${rightBottomCorner.y},${rightBottomCorner.x})`)
            treeSquares++;
        }
        sideLength++;
    }
    return treeSquares;
}

const getPossibleVectorsFromPosition = (mapMatrix: Array<Array<GridValue>>, pos: {x: number, y: number}): Array<Position> => {
    const vectors: Array<Position> = [];
    let length = 1;
    while(length <= mapMatrix[pos.y].length && length <= mapMatrix.length) {
        for(let dx = 1; dx <= length; dx++) {
            const dy = length - dx;
            vectors.push({ x: dx, y: dy });
        }
        length++;
    }
    return vectors;
}

const getCornerCoordinates = (pos: Position, vector: Position): SquareCorners | undefined => {
    const rightTop = { x: pos.x + vector.x, y: pos.y + vector.y };
    const leftBottom = { x: pos.x - vector.y, y: pos.y + vector.x };
    const rightBottom = { x: rightTop.x - vector.y, y: rightTop.y + vector.x };
    if(rightTop.x < 0 || rightTop.y < 0 || leftBottom.x < 0 || leftBottom.y < 0 || rightBottom.x < 0 || rightBottom.y < 0) {
        return undefined;
    }
    return {
        leftTopCorner: { x: pos.x, y: pos.y },
        rightTopCorner: rightTop,
        leftBottomCorner: leftBottom,
        rightBottomCorner: rightBottom
    };
}

const areCornersValid = (corners: SquareCorners, mapMatrix: Array<Array<GridValue>>) => {
    return corners.leftTopCorner.x >= 0 && corners.leftTopCorner.y >= 0 && corners.leftTopCorner.x < mapMatrix[0].length && corners.leftTopCorner.y < mapMatrix.length &&
           corners.rightTopCorner.x >= 0 && corners.rightTopCorner.y >= 0 && corners.rightTopCorner.x < mapMatrix[0].length && corners.rightTopCorner.y < mapMatrix.length &&
           corners.leftBottomCorner.x >= 0 && corners.leftBottomCorner.y >= 0 && corners.leftBottomCorner.x < mapMatrix[0].length && corners.leftBottomCorner.y < mapMatrix.length &&
           corners.rightBottomCorner.x >= 0 && corners.rightBottomCorner.y >= 0 && corners.rightBottomCorner.x < mapMatrix[0].length && corners.rightBottomCorner.y < mapMatrix.length;
}

const countRotatedSquares = (mapMatrix: Array<Array<GridValue>>, pos: {x: number, y: number}): number => {
    let treeSquares = 0;
    const vectors = getPossibleVectorsFromPosition(mapMatrix, pos);
    // console.log(`Possible vectors from position (${pos.x},${pos.y}): `, vectors);
    for(const coord of vectors) {
        // console.log(coord);
        const cornerCoordinates = getCornerCoordinates(pos, coord);
        if(!cornerCoordinates) continue;
        const allCornersValid = areCornersValid(cornerCoordinates, mapMatrix);
        if(allCornersValid) {
            // console.log(`Corner coordinates for vector (${coord.x},${coord.y}): `, cornerCoordinates);
            const { rightTopCorner, leftBottomCorner, rightBottomCorner } = cornerCoordinates;
            if(hasTree(mapMatrix, rightTopCorner) && 
            hasTree(mapMatrix, leftBottomCorner) &&
            hasTree(mapMatrix, rightBottomCorner)) {
                // console.log(`Found rotated square with corners at (${pos.x},${pos.y}) (${rightTopCorner.x},${rightTopCorner.y}) (${rightBottomCorner.x},${rightBottomCorner.y}) (${leftBottomCorner.x},${leftBottomCorner.y})`);
            treeSquares++;
        }
        }
    }
    return treeSquares;
}

const countTreeSquaresInMap = (input: Array<string>): number => {
    let currentCoordinate = { x: 0, y: 0 };
    const mapMatrix = getMapMatrix(input);
    let treeSquares = 0;
    while(currentCoordinate.y < input.length) {
        while(currentCoordinate.x < mapMatrix[currentCoordinate.y].length) {
            // console.log(`Pos: ${currentCoordinate.x},${currentCoordinate.y}. Value: ${mapMatrix[currentCoordinate.y][currentCoordinate.x]}`)
            if(mapMatrix[currentCoordinate.y][currentCoordinate.x] === "#") {
                treeSquares += countGridAlignedSquares(mapMatrix, currentCoordinate);
            }
            currentCoordinate.x++;
        }
        currentCoordinate.x = 0;
        currentCoordinate.y++;
    }
    return treeSquares;
}

const countTreeSquaresInMapWithRotated = (input: Array<string>): number => {
    let currentCoordinate = { x: 0, y: 0 };
    const mapMatrix = getMapMatrix(input);
    let treeSquares = 0;
    while(currentCoordinate.y < input.length) {
        while(currentCoordinate.x < mapMatrix[currentCoordinate.y].length) {
            if(mapMatrix[currentCoordinate.y][currentCoordinate.x] === "#") {
                treeSquares += countRotatedSquares(mapMatrix, currentCoordinate);
            }
            currentCoordinate.x++;
        }
        currentCoordinate.x = 0;
        currentCoordinate.y++;
    }
    return treeSquares;
}

const runTestPart1 = (): string => {
    for(let i = 0; i < TEST_INPUT_MAPS.length; i++) {
        const countedSquares = countTreeSquaresInMap(TEST_INPUT_MAPS[i].map);
        console.log(`Counted squares in test input map: ${countedSquares}. Expected: ${TEST_INPUT_MAPS[i].expectedSquares}`);
        TEST_INPUT_MAPS[i].map.forEach(row => console.log(row));
        console.log("");
    }
    return "Done";
}

const runRealPart1 = (): string => {
    const countedSquares = countTreeSquaresInMap(REAL_INPUT_MAP);
    // console.log(`Counted squares in real input map: ${countedSquares}`);
    return "Squares counted: " + countedSquares;
}

const runTestPart2 = (): string => {
    for(const map of TEST_INPUT_MAPS_2) {
        const countedSquares = countTreeSquaresInMapWithRotated(map.map);
        console.log(`Counted squares in test input map ${TEST_INPUT_MAPS_2.indexOf(map)}: ${countedSquares}. Expected: ${map.expectedSquares}`);
        map.map.forEach(row => console.log(row));
        console.log("");
    }
    // const testInput = TEST_INPUT_MAPS_2[2];
    // const countedSquares = countTreeSquaresInMapWithRotated(testInput.map);
    // console.log(`Counted squares in test input map 2: ${countedSquares}. Expected: ${testInput.expectedSquares}`);
    // testInput.map.forEach(row => console.log(row));
    // console.log("");
    return "Done";
}

const runRealPart2 = (): string => {
    const countedSquares = countTreeSquaresInMapWithRotated(REAL_INPUT_MAP);
    // console.log(`Counted squares in real input map: ${countedSquares}`);
    return "Squares counted: " + countedSquares;
}

export const part1: DayPart = {
    runTest: runTestPart1,
    runReal: runRealPart1
}

export const part2: DayPart = {
    runTest: runTestPart2,
    runReal: runRealPart2
}