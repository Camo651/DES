const initialPermutationVector = [
    58, 50, 42, 34, 26, 18, 10, 2,
    60, 52, 44, 36, 28, 20, 12, 4,
    62, 54, 46, 38, 30, 22, 14, 6,
    64, 56, 48, 40, 32, 24, 16, 8,
    57, 49, 41, 33, 25, 17, 9, 1,
    59, 51, 43, 35, 27, 19, 11, 3,
    61, 53, 45, 37, 29, 21, 13, 5,
    63, 55, 47, 39, 31, 23, 15, 7
];

const finalPermutationVector = [
    40, 8, 48, 16, 56, 24, 64, 32,
    39, 7, 47, 15, 55, 23, 63, 31,
    38, 6, 46, 14, 54, 22, 62, 30,
    37, 5, 45, 13, 53, 21, 61, 29,
    36, 4, 44, 12, 52, 20, 60, 28,
    35, 3, 43, 11, 51, 19, 59, 27,
    34, 2, 42, 10, 50, 18, 58, 26,
    33, 1, 41, 9, 49, 17, 57, 25
];

const expansionPermutationVector = [
    32, 1, 2, 3, 4, 5,
    4, 5, 6, 7, 8, 9,
    8, 9, 10, 11, 12, 13,
    12, 13, 14, 15, 16, 17,
    16, 17, 18, 19, 20, 21,
    20, 21, 22, 23, 24, 25,
    24, 25, 26, 27, 28, 29,
    28, 29, 30, 31, 32, 1
];

const pBoxPermutationVector = [
    16, 7, 20, 21, 29, 12, 28, 17,
    1, 15, 23, 26, 5, 18, 31, 10,
    2, 8, 24, 14, 32, 27, 3, 9,
    19, 13, 30, 6, 22, 11, 4, 25
];

const applyPositionVector = (input: number[], positionVector: number[]): number[] => {
    return positionVector.map(position => input[position - 1]);
}

const xor = (a: number[], b: number[]): number[] => {
    if (a.length !== b.length) {
        throw new Error("Arrays must be of the same length for XOR operation");
    }
    return a.map((bit, index) => bit ^ b[index]);
};

const splitBlockIntoNBlocks = (block: number[], n: number): number[][] => {
    if (block.length % n !== 0) {
        throw new Error("Block length must be divisible by n to split");
    }
    const blockSize = block.length / n;
    const blocks: number[][] = [];
    for (let i = 0; i < n; i++) {
        blocks.push(block.slice(i * blockSize, (i + 1) * blockSize));
    }
    return blocks;
};

const mergeBlocks = (left: number[], right: number[]): number[] => {
    return [...left, ...right];
};

const bitArrayToDecimal = (bits: number[]): number => {
    const bitstring = bits.join('');
    return parseInt(bitstring, 2);
};

const decimalToBitArray = (num: number, length: number): number[] => {
    const bitstring = num.toString(2).padStart(length, '0');
    return bitstring.split('').map(bit => parseInt(bit, 10));
}


const sBoxes = [
    [ // S1
        [14,	4,	13,	1,	2,	15,	11,	8,	3,	10,	6,	12,	5,	9,	0,	7,],
        [0,	15,	7,	4,	14,	2,	13,	1,	10,	6,	12,	11,	9,	5,	3,	8,],
        [4,	1,	14,	8,	13,	6,	2,	11,	15,	12,	9,	7,	3,	10,	5,	0,],
        [15,	12,	8,	2,	4,	9,	1,	7,	5,	11,	3,	14,	10,	0,	6,	13,],
    ],
    [ // S2
        [15,	1,	8,	14,	6,	11,	3,	4,	9,	7,	2,	13,	12,	0,	5,	10,],
        [3,	13,	4,	7,	15,	2,	8,	14,	12,	0,	1,	10,	6,	9,	11,	5,],
        [0,	14,	7,	11,	10,	4,	13,	1,	5,	8,	12,	6,	9,	3,	2,	15,],
        [13,	8,	10,	1,	3,	15,	4,	2,	11,	6,	7,	12,	0,	5,	14,	9,],
    ],
    [ // S3
        [10,	0,	9,	14,	6,	3,	15,	5,	1,	13,	12,	7,	11,	4,	2,	8,],
        [13,	7,	0,	9,	3,	4,	6,	10,	2,	8,	5,	14,	12,	11,	15,	1,],
        [13,	6,	4,	9,	8,	15,	3,	0,	11,	1,	2,	12,	5,	10,	14,	7,],
        [1,	10,	13,	0,	6,	9,	8,	7,	4,	15,	14,	3,	11,	5,	2,	12,],
    ],
    [ // S4
        [7,	13,	14,	3,	0,	6,	9,	10,	1,	2,	8,	5,	11,	12,	4,	15,],
        [13,	8,	11,	5,	6,	15,	0,	3,	4,	7,	2,	12,	1,	10,	14,	9,],
        [10,	6,	9,	0,	12,	11,	7,	13,	15,	1,	3,	14,	5,	2,	8,	4,],
        [3,	15,	0,	6,	10,	1,	13,	8,	9,	4,	5,	11,	12,	7,	2,	14,],
    ],
    [ // S5
        [2,	12,	4,	1,	7,	10,	11,	6,	8,	5,	3,	15,	13,	0,	14,	9,],
        [14,	11,	2,	12,	4,	7,	13,	1,	5,	0,	15,	10,	3,	9,	8,	6,],
        [4,	2,	1,	11,	10,	13,	7,	8,	15,	9,	12,	5,	6,	3,	0,	14,],
        [11,	8,	12,	7,	1,	14,	2,	13,	6,	15,	0,	9,	10,	4,	5,	3,],
    ],
    [ // S6
        [12,	1,	10,	15,	9,	2,	6,	8,	0,	13,	3,	4,	14,	7,	5,	11,],
        [10,	15,	4,	2,	7,	12,	9,	5,	6,	1,	13,	14,	0,	11,	3,	8,],
        [9,	14,	15,	5,	2,	8,	12,	3,	7,	0,	4,	10,	1,	13,	11,	6,],
        [4,	3,	2,	12,	9,	5,	15,	10,	11,	14,	1,	7,	6,	0,	8,	13,],
    ],
    [ // S7
        [4,	11,	2,	14,	15,	0,	8,	13,	3,	12,	9,	7,	5,	10,	6,	1,],
        [13,	0,	11,	7,	4,	9,	1,	10,	14,	3,	5,	12,	2,	15,	8,	6,],
        [1,	4,	11,	13,	12,	3,	7,	14,	10,	15,	6,	8,	0,	5,	9,	2,],
        [6,	11,	13,	8,	1,	4,	10,	7,	9,	5,	0,	15,	14,	2,	3,	12,],
    ],
    [ // S8
        [13,	2,	8,	4,	6,	15,	11,	1,	10,	9,	3,	14,	5,	0,	12,	7,],
        [1,	15,	13,	8,	10,	3,	7,	4,	12,	5,	6,	11,	0,	14,	9,	2,],
        [7,	11,	4,	1,	9,	12,	14,	2,	0,	6,	10,	13,	15,	3,	5,	8,],
        [2,	1,	14,	7,	4,	10,	8,	13,	15,	12,	9,	0,	3,	5,	6,	11,],
    ]
];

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

const PC1PermutationVector = [
    57,	49,	41,	33,	25,	17,	9,
    1,	58,	50,	42,	34,	26,	18,
    10,	2,	59,	51,	43,	35,	27,
    19,	11,	3,	60,	52,	44,	36,
    63,	55,	47,	39,	31,	23,	15,
    7,	62,	54,	46,	38,	30,	22,
    14,	6,	61,	53,	45,	37,	29,
    21,	13,	5,	28,	20,	12,	4,
];

const PC2PermutationVector = [
    14,	17,	11,	24,	1,	5,
    3,	28,	15,	6,	21,	10,
    23,	19,	12,	4,	26,	8,
    16,	7,	27,	20,	13,	2,
    41,	52,	31,	37,	47,	55,
    30,	40,	51,	45,	33,	48,
    44,	49,	39,	56,	34,	53,
    46,	42,	50,	36,	29,	32,
];

const keyShifts = [
    1, 1, 2, 2,
    2, 2, 2, 2,
    1, 2, 2, 2,
    2, 2, 2, 1
];

const rotateLeft = (bits: number[], n: number): number[] => {
    return bits.slice(n).concat(bits.slice(0, n));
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

const DES = (plaintext64: number[], key64: number[]): number[] => {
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

const diff = (a: number[], b: number[]): string => {
    if (a.length !== b.length) {
        throw new Error("Arrays must be of the same length to compare");
    }
    return a.map((bit, index) => (bit === b[index] ? ' ' : '^')).join('');
};

const key = "0 0 1 0 0 0 0 0 0 0  0  0  1  1  1  0  1  0  1  1  1  0  0  0  0  1  0  0  1  0  1  0 1  1  1  1  1  1  0  0  1  0  1  1  0  1  1  0  1  1  1  1  1  0  1  0  1  1  1  1  1  1  1  0".replace(/\s+/g, '').split('').map(bit => parseInt(bit, 10));
const input1 = "1 0 1 1 0 0 1 1 0 0 0 0 1 1 1 1 1 1 0 0 1 0 0 0 1 0 1 0 0 1 1 0 1 1 1 1 0 1 0 0 0 0 1 1 0 0 0 1 0 1 0 1 1 1 1 1 1 0 0 1 0 1 1 0".replace(/\s+/g, '').split('').map(bit => parseInt(bit, 10));
const input2 = "1 1 1 1 0 0 1 1 0 0 0 0 1 1 1 1 1 1 0 0 1 0 0 0 1 0 1 0 0 1 1 0 1 1 1 1 0 1 0 0 0 0 1 1 0 0 0 1 0 1 0 1 1 1 1 1 1 0 0 1 0 1 1 0".replace(/\s+/g, '').split('').map(bit => parseInt(bit, 10));
const input3 = "0 0 1 1 0 0 1 1 0 0 0 0 1 1 1 1 1 1 0 0 1 0 0 0 1 0 1 0 0 1 1 0 1 1 1 1 0 1 0 0 0 0 1 1 0 0 0 1 0 1 0 1 1 1 1 1 1 0 0 1 0 1 1 0".replace(/\s+/g, '').split('').map(bit => parseInt(bit, 10));

const output1 = DES(input1, key);
const output2 = DES(input2, key);
const output3 = DES(input3, key);

//compare inputs
console.log("Key:       ", key.join(''));
console.log("\nComparing Inputs:");
console.log("Input 1 :  ", input1.join(''));
console.log("Input 2 :  ", input2.join(''));
console.log("Diff I1/I2:", diff(input1, input2));
console.log("Input 1 :  ", input1.join(''));
console.log("Input 3 :  ", input3.join(''));
console.log("Diff I1/I3:", diff(input1, input3));
console.log("Input 2 :  ", input2.join(''));
console.log("Input 3 :  ", input3.join(''));
console.log("Diff I2/I3:", diff(input2, input3));

// compare inputs to outputs
console.log("\nComparing Inputs to Outputs:");
console.log("Input 1:   ", input1.join(''));
console.log("Output 1:  ", output1.join(''));
console.log("Diff 1:    ", diff(input1, output1));
console.log("Input 2:   ", input2.join(''));
console.log("Output 2:  ", output2.join(''));
console.log("Diff 2:    ", diff(input2, output2));
console.log("Input 3:   ", input3.join(''));
console.log("Output 3:  ", output3.join(''));
console.log("Diff 3:    ", diff(input3, output3));

// compare outputs
console.log("\nComparing Outputs:");
console.log("Output 1:  ", output1.join(''));
console.log("Output 2:  ", output2.join(''));
console.log("Diff O1/O2:", diff(output1, output2));
console.log("Output 1:  ", output1.join(''));
console.log("Output 3:  ", output3.join(''));
console.log("Diff O1/O3:", diff(output1, output3));
console.log("Output 2:  ", output2.join(''));
console.log("Output 3:  ", output3.join(''));
console.log("Diff O2/O3:", diff(output2, output3));