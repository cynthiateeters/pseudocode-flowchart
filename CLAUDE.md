# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

pseudocode-flowchart converts pseudocode text into SVG flowcharts. It uses Peggy (PEG parser generator) to parse pseudocode syntax and reuses the SVG rendering engine from js2flowchart to produce visual output.

## Build commands

```bash
# Build parser from Peggy grammar
npm run build:parser

# Full production build (parser + webpack bundle)
npm run build

# Development build with watch mode
npm run dev

# Run CLI on a pseudocode file
node cli/index.js examples/filename.pseudo

# Or after npm link:
pseudo2flowchart examples/filename.pseudo
```

## Architecture

The project has three main components:

### 1. Parser (`src/parser/`)

- [pseudocode.pegjs](src/parser/pseudocode.pegjs) - Peggy grammar defining pseudocode syntax
- [parser.js](src/parser/parser.js) - Auto-generated parser (do not edit manually)
- [index.js](src/parser/index.js) - Parser exports and `convertPseudocodeToFlowTree()`

The grammar outputs a flow tree with this node structure:
```javascript
{
  type: 'Loop',           // TOKEN_TYPES value
  name: 'while (x > 0)',  // Human-readable label for shape
  body: [...]             // Child nodes (optional)
}
```

### 2. Rendering (`src/render/svg/`)

Copied from js2flowchart - handles all SVG generation:

- [SVGRender.js](src/render/svg/SVGRender.js) - Main renderer, theme application
- [shapesDefinitionsMap.js](src/render/svg/shapesDefinitionsMap.js) - Maps token types to shape classes
- `shapes/` - Individual shape classes (Rectangle, LoopRhombus, ConditionRhombus, etc.)
- `appearance/themes/` - Color themes (Default, Light, BlackAndWhite, Blurred)

### 3. Utilities (`src/shared/`)

- [constants.js](src/shared/constants.js) - TOKEN_TYPES enum and other constants
- `utils/` - Geometry, traversal, string helpers

## Token types to shapes mapping

| TOKEN_TYPE | Shape | Used for |
|------------|-------|----------|
| `Program` | RootCircle | Start node |
| `Function` | VerticalEdgedRectangle | ALGORITHM/FUNCTION/PROCEDURE |
| `Loop` | LoopRhombus | WHILE, FOR, REPEAT |
| `Conditional` | ConditionRhombus | IF/THEN/ELSE |
| `ReturnStatement` | ReturnStatement | RETURN |
| `BreakStatement` | BreakStatement | BREAK |
| `ContinueStatement` | ContinueStatement | CONTINUE |
| `CallExpression` | CallExpression | CALL |
| `Assignment` | Rectangle | SET x TO value |
| `Input` | Rectangle | READ/INPUT |
| `Output` | Rectangle | PRINT/OUTPUT/DISPLAY |

## Supported pseudocode syntax

```
ALGORITHM name(params)    // or FUNCTION, PROCEDURE
  statements
END ALGORITHM

IF condition THEN
  statements
ELSE IF condition THEN
  statements
ELSE
  statements
END IF

WHILE condition DO        // or FOR x FROM 1 TO 10 DO
  statements              // or REPEAT ... UNTIL condition
END WHILE

SET variable TO value
READ variable
PRINT expression
RETURN value
BREAK
CONTINUE
CALL functionName(args)

// Comments supported
/* Block comments too */
```

## Modifying the grammar

1. Edit `src/parser/pseudocode.pegjs`
2. Test in Peggy playground: https://peggyjs.org/online
3. Run `npm run build:parser` to regenerate parser.js
4. Run `npm run build` to rebuild bundle

## Key exports

```javascript
import {
  convertPseudocodeToSvg,      // One-liner: pseudocode string → SVG string
  convertPseudocodeToFlowTree, // Parse only: pseudocode → flow tree
  convertFlowTreeToSvg,        // Render only: flow tree → SVG
  createSVGRender              // For custom themes and rendering options
} from 'pseudocode-flowchart';
```

## Adding new pseudocode constructs

1. Add token type to `src/shared/constants.js` TOKEN_TYPES
2. Add grammar rule to `src/parser/pseudocode.pegjs`
3. Map token to shape in `src/render/svg/shapesDefinitionsMap.js`
4. Rebuild: `npm run build`
