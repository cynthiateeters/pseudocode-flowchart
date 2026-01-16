# pseudocode-flowchart

Generate SVG flowcharts from pseudocode text. This tool parses pseudocode syntax using a Peggy grammar and renders visual flowcharts using the SVG rendering engine from [js2flowchart](https://github.com/Bogdan-Lyashenko/js-code-to-svg-flowchart).

## Installation

Clone and build locally:

```bash
git clone https://github.com/your-username/pseudocode-flowchart.git
cd pseudocode-flowchart
npm install
npm run build
```

## Usage

### Command line

```bash
# Convert pseudocode file to SVG
node cli/index.js examples/01-basics/hello-world.pseudo

# Specify output file
node cli/index.js examples/09-complete-programs/calculator.pseudo -o calculator-flowchart.svg

# After npm link, use the command directly
pseudo2flowchart examples/01-basics/hello-world.pseudo
```

### As a library

```javascript
import { convertPseudocodeToSvg } from "pseudocode-flowchart";

const pseudocode = `
BEGIN
    SET name = "World"
    DISPLAY "Hello, " + name + "!"
END
`;

const svg = convertPseudocodeToSvg(pseudocode);
```

### Available exports

```javascript
import {
  convertPseudocodeToSvg, // Pseudocode string → SVG string
  convertPseudocodeToFlowTree, // Pseudocode string → flow tree object
  convertFlowTreeToSvg, // Flow tree → SVG string
  createSVGRender, // For custom themes and rendering options
} from "pseudocode-flowchart";
```

## Supported pseudocode syntax

### Program structure

```
BEGIN
    statements
END
```

### Functions

```
FUNCTION name (param1, param2)
BEGIN
    statements
END

FUNCTION noParams ()
BEGIN
    statements
END
```

### Conditionals

```
IF condition THEN
    statements
ELSEIF condition THEN
    statements
ELSE
    statements
ENDIF
```

### Loops

```
// While loop
WHILE condition
    statements
ENDWHILE

// For loop with NEXT
FOR i = 1 TO 10 STEP 1
    statements
NEXT i

// For each loop (iterate over collections)
FOR EACH item IN collection DO
    statements
END FOR

// Repeat until
REPEAT
    statements
UNTIL condition
```

### Statements

```
SET variable = value
SET variable TO value
SET object.property TO value
INPUT variable
READ variable
READ variable FROM "filename"
DISPLAY expression
PRINT expression
OUTPUT expression
WRITE expression TO "filename"
RETURN expression
CALL functionName(args)
BREAK
CONTINUE
```

### Property access

```
// Access object properties with dot notation
SET result TO object.property
SET value TO object.property.subproperty
IF user.isActive THEN
FOR EACH item IN order.items DO
```

### Comments

```
// Single line comment

/* Multi-line
   comment */
```

## Flowchart shapes

| Pseudocode construct      | Shape                                 |
| ------------------------- | ------------------------------------- |
| BEGIN/END block           | Rounded rectangle with vertical edges |
| FUNCTION                  | Rounded rectangle with vertical edges |
| IF/THEN/ELSE              | Diamond (condition)                   |
| WHILE/FOR/FOR EACH/REPEAT | Diamond with loop indicator           |
| RETURN                    | Rounded rectangle                     |
| BREAK/CONTINUE            | Small rounded shape                   |
| CALL                      | Rectangle with special styling        |
| SET/INPUT/OUTPUT          | Standard rectangle                    |
| Program root              | Circle                                |

## Live editor

Try the live editor at: **[pseudocode-flowchart.netlify.app](https://pseudocode-flowchart.netlify.app)**

Write pseudocode and see the flowchart update in real-time.

## Examples

The `examples/` directory contains 54 pseudocode files organized by topic:

```
examples/
├── 01-basics/           # Variables, comments, operators, sequence, arithmetic
├── 02-control-flow/     # IF/ELSE, ELSEIF, nested conditions, boolean logic
├── 03-loops/            # FOR, WHILE, REPEAT/UNTIL, nested loops, loop patterns
├── 04-functions/        # Function definitions, parameters, returns, recursion
├── 05-io-operations/    # INPUT, OUTPUT, DISPLAY, READ/WRITE, validation
├── 06-data-operations/  # Arrays, calculations, sorting, binary search
├── 07-web-operations/   # API examples (extended syntax)
├── 08-classes/          # Class definitions (extended syntax)
├── 09-complete-programs/# Calculator, login, quiz, tip calculator, and more
└── 10-workflows/        # Multi-step processes (CI/CD, Git workflow, order fulfillment)
```

Try converting an example:

```bash
node cli/index.js examples/09-complete-programs/calculator.pseudo
open examples/09-complete-programs/calculator.svg
```

## Build commands

```bash
# Build parser from Peggy grammar
npm run build:parser

# Full production build (parser + webpack bundle)
npm run build

# Development build with watch mode
npm run dev
```

## Project structure

```
pseudocode-flowchart/
├── index.js                    # Main entry point
├── package.json
├── webpack.config.js
├── babel.config.js
├── cli/
│   └── index.js                # CLI tool
├── src/
│   ├── parser/
│   │   ├── pseudocode.pegjs    # Peggy grammar
│   │   ├── parser.js           # Generated parser (do not edit)
│   │   └── index.js            # Parser exports
│   ├── shared/
│   │   ├── constants.js        # Token types
│   │   └── utils/              # Utility functions
│   └── render/
│       └── svg/                # SVG rendering engine
│           ├── SVGRender.js
│           ├── shapes/         # Shape classes
│           └── appearance/     # Themes
├── examples/                   # 46 example pseudocode files
└── dist/
    └── pseudocode-flowchart.js # Built bundle
```

## Beginner's guide

### What is pseudocode?

Pseudocode is a way to describe algorithms using plain language mixed with programming-like structure. It helps you plan your logic before writing actual code.

### Creating your first flowchart

1. Create a file called `my-program.pseudo`:

```
// My first pseudocode program
BEGIN
    DISPLAY "Hello, World!"
END
```

2. Run the converter:

```bash
node cli/index.js my-program.pseudo
```

3. Open `my-program.svg` in a browser to see your flowchart.

### Tips for writing pseudocode

- Use UPPERCASE for keywords (IF, WHILE, SET, DISPLAY, etc.)
- Use meaningful variable names
- Indent nested blocks for readability
- Add comments to explain complex logic
- Use `BEGIN`/`END` to wrap your main program
- Use `FUNCTION`/`END` to define reusable functions

## Contributing

Contributions are welcome. Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Make your changes
4. Run the build to verify (`npm run build`)
5. Commit your changes (`git commit -m "Add my feature"`)
6. Push to the branch (`git push origin feature/my-feature`)
7. Open a pull request

### Modifying the grammar

1. Edit `src/parser/pseudocode.pegjs`
2. Test in the [Peggy online playground](https://peggyjs.org/online)
3. Run `npm run build:parser` to regenerate the parser
4. Run `npm run build` to rebuild the bundle

## Credits

The SVG rendering engine (`src/render/` and `src/shared/`) is derived from [js2flowchart](https://github.com/Bogdan-Lyashenko/js-code-to-svg-flowchart) by Bohdan Liashenko, licensed under MIT.

## License

MIT License - see [LICENSE](LICENSE) for details.
