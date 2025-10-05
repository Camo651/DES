import { DES } from "./DES";
import { diff } from "./utils";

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