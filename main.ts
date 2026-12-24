const fs = require('fs');
const entries = fs.readdirSync('/input');
const inputFilename = entries.find(name => name);
const buffer = fs.readFileSync('/input/' + inputFilename);
const originalLength = buffer.length;
let readIndex = 0;
let writeIndex = 0;
let hasContent = false;
let speculativeSpace = false;
while (readIndex < originalLength) {
    const byte = buffer[readIndex++];
    if (byte > 32) {
        hasContent = true;
        speculativeSpace = false;
        buffer[writeIndex++] = byte;
    } else if (byte === 32 || byte === 9) {
        if (hasContent && !speculativeSpace) {
            buffer[writeIndex++] = 32;
            speculativeSpace = true;
        }
    } else if (byte === 10) {
        if (speculativeSpace) {
            writeIndex--;
        }
        hasContent = false;
        speculativeSpace = false;
        buffer[writeIndex++] = 10;
    } else {
        hasContent = true;
        speculativeSpace = false;
        buffer[writeIndex++] = byte;
    }
}
if (speculativeSpace) {
    writeIndex--;
}
const outputFilename = inputFilename.slice(0, -2) + 'out';
fs.writeFileSync('/output/' + outputFilename, buffer.subarray(0, writeIndex));
