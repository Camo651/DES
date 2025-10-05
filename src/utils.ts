export const applyPositionVector = (input: number[], positionVector: number[]): number[] => {
    return positionVector.map(position => input[position - 1]);
}

export const xor = (a: number[], b: number[]): number[] => {
    if (a.length !== b.length) {
        throw new Error("Arrays must be of the same length for XOR operation");
    }
    return a.map((bit, index) => bit ^ b[index]);
};

export const splitBlockIntoNBlocks = (block: number[], n: number): number[][] => {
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

export const mergeBlocks = (left: number[], right: number[]): number[] => {
    return [...left, ...right];
};

export const bitArrayToDecimal = (bits: number[]): number => {
    const bitstring = bits.join('');
    return parseInt(bitstring, 2);
};

export const decimalToBitArray = (num: number, length: number): number[] => {
    const bitstring = num.toString(2).padStart(length, '0');
    return bitstring.split('').map(bit => parseInt(bit, 10));
}

export const rotateLeft = (bits: number[], n: number): number[] => {
    return bits.slice(n).concat(bits.slice(0, n));
};

export const diff = (a: number[], b: number[]): string => {
    if (a.length !== b.length) {
        throw new Error("Arrays must be of the same length to compare");
    }
    return a.map((bit, index) => (bit === b[index] ? ' ' : '^')).join('');
};