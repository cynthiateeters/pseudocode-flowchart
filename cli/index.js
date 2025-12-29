#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Parse command line arguments
const args = process.argv.slice(2);

if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    console.log(`
pseudocode-flowchart - Convert pseudocode to SVG flowcharts

Usage:
  pseudo2flowchart <file.pseudo>              Convert to SVG (same name)
  pseudo2flowchart <file.pseudo> -o <out.svg> Specify output file

Options:
  -o, --output <file>   Output file path
  -h, --help            Show this help message

Examples:
  pseudo2flowchart examples/01-basics/hello-world.pseudo
  pseudo2flowchart myfile.pseudo -o flowchart.svg
`);
    process.exit(args.length === 0 ? 1 : 0);
}

// Get input file (first non-flag argument that's not after -o)
let inputFile = null;
const outputIndex = args.findIndex(arg => arg === '-o' || arg === '--output');

for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    // Skip flags and the argument after -o/--output
    if (arg.startsWith('-')) continue;
    if (outputIndex !== -1 && i === outputIndex + 1) continue;
    inputFile = arg;
    break;
}

if (!inputFile) {
    console.error('Error: No input file specified');
    process.exit(1);
}

// Get output file
let outputFile;

if (outputIndex !== -1 && args[outputIndex + 1]) {
    outputFile = args[outputIndex + 1];
} else {
    // Default: same name with .svg extension
    outputFile = inputFile.replace(/\.[^.]+$/, '.svg');
}

// Check if input file exists
if (!fs.existsSync(inputFile)) {
    console.error(`Error: Input file not found: ${inputFile}`);
    process.exit(1);
}

try {
    // Read pseudocode file
    const pseudocode = fs.readFileSync(inputFile, 'utf8');

    // Import the library (from dist after build)
    const { convertPseudocodeToSvg } = require('../dist/pseudocode-flowchart.js');

    // Convert to SVG
    const svg = convertPseudocodeToSvg(pseudocode);

    // Ensure output directory exists
    const outputDir = path.dirname(outputFile);
    if (outputDir && !fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Write SVG file
    fs.writeFileSync(outputFile, svg);

    console.log(`Created: ${outputFile}`);
} catch (err) {
    if (err.location) {
        // Parser error with location info
        console.error(`Parse error at line ${err.location.start.line}, column ${err.location.start.column}:`);
        console.error(`  ${err.message}`);
    } else {
        console.error(`Error: ${err.message}`);
    }
    process.exit(1);
}
