import {
    initialPermutationVector,
    finalPermutationVector,
    expansionPermutationVector,
    pBoxPermutationVector,
    sBoxes,
    PC1PermutationVector,
    PC2PermutationVector,
    keyShifts
} from './consts';
import { decimalToBitArray, splitBlockIntoNBlocks, applyPositionVector, xor, rotateLeft, mergeBlocks } from './utils';

const applyBox = (input6: number[], box: number[][]): number[] => {
    if (input6.length !== 6) {
        throw new Error("Input must be 6 bits for S-Box application");
    }
    const rowBits = [input6[0], input6[5]];
    const colBits = input6.slice(1, 5);
    const row = parseInt(rowBits.join(''), 2);
    const col = parseInt(colBits.join(''), 2);
    const boxValue = box[row][col];
    const boxBits = decimalToBitArray(boxValue, 4);
    return boxBits;
};

const applyBoxes = (input48: number[]): number[] => {
    if (input48.length !== 48) {
        throw new Error("Input must be 48 bits for S-Boxes application");
    }
    const output32: number[] = [];
    const chunks = splitBlockIntoNBlocks(input48, 8);
    for (let i = 0; i < 8; i++) {
        const chunk = chunks[i];
        const sBox = sBoxes[i];
        const boxOutput = applyBox(chunk, sBox);
        output32.push(...boxOutput);
    }
    return output32;
};

const fFunction = (input32: number[], subkey48: number[]): number[] => {
    const expanded = applyPositionVector(input32, expansionPermutationVector);
    const xored = xor(expanded, subkey48);
    const sBoxed = applyBoxes(xored);
    const pBoxed = applyPositionVector(sBoxed, pBoxPermutationVector);
    return pBoxed;
};

const keySchedule = (key64: number[]): number[][] => {
    const key56 = applyPositionVector(key64, PC1PermutationVector);
    const [C, D] = splitBlockIntoNBlocks(key56, 2);
    const subkeys: number[][] = [];
    let currentC = C;
    let currentD = D;

    for (let i = 0; i < 16; i++) {
        currentC = rotateLeft(currentC, keyShifts[i]);
        currentD = rotateLeft(currentD, keyShifts[i]);
        const combined = mergeBlocks(currentC, currentD);
        const subkey48 = applyPositionVector(combined, PC2PermutationVector);
        subkeys.push(subkey48);
    }

    return subkeys;
};

export const DES = (plaintext64: number[], key64: number[]): number[] => {
    const initialPermuted = applyPositionVector(plaintext64, initialPermutationVector);
    const [L, R] = splitBlockIntoNBlocks(initialPermuted, 2);
    const subkeys = keySchedule(key64);
    let currentL = L;
    let currentR = R;

    for (let i = 0; i < 16; i++) {
        const subkey = subkeys[i];
        const fOutput = fFunction(currentR, subkey);
        const newR = xor(currentL, fOutput);
        currentL = currentR;
        currentR = newR;
    }
    const preoutput = mergeBlocks(currentR, currentL);
    const ciphertext64 = applyPositionVector(preoutput, finalPermutationVector);
    return ciphertext64;
};

