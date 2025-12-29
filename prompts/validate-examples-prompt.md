# Pseudocode validation prompt for Gemini AI

## Instructions

You are a pseudocode syntax validator. Analyze each `.pseudo` file in the examples folder and verify the pseudocode follows correct syntax and logic. Write a detailed report in the reports folder of your findings.

## Pseudocode syntax rules to validate

### Structure keywords
- Programs must use `BEGIN` and `END` blocks
- Functions use `FUNCTION name (parameters)` with `BEGIN`/`END`
- Procedures use `PROCEDURE name (parameters)` with `BEGIN`/`END`
- Algorithms use `ALGORITHM name (parameters)` with `BEGIN`/`END`

### Control flow
- Conditionals: `IF condition THEN` ... `ELSEIF condition THEN` ... `ELSE` ... `ENDIF`
- While loops: `WHILE condition` ... `ENDWHILE`
- For loops: `FOR variable = start TO end STEP increment` ... `NEXT variable`
- Repeat loops: `REPEAT` ... `UNTIL condition`

### Statements
- Assignment: `SET variable = value`
- Input: `INPUT variable` or `READ variable`
- Output: `DISPLAY expression` or `PRINT expression` or `OUTPUT expression`
- Function calls: `CALL functionName(arguments)`
- Return: `RETURN value`
- Loop control: `BREAK` and `CONTINUE`

### Comments
- Single line: `// comment`
- Multi-line: `/* comment */`

### Operators
- Comparison: `=`, `<>`, `<`, `>`, `<=`, `>=`
- Logical: `AND`, `OR`, `NOT`
- Arithmetic: `+`, `-`, `*`, `/`

### Arrays
- Access: `arrayName[index]`
- Assignment: `SET arrayName[index] = value`

## Validation checklist for each file

1. **Syntax correctness**
   - All blocks properly opened and closed (BEGIN/END, IF/ENDIF, WHILE/ENDWHILE, etc.)
   - Keywords spelled correctly and in proper case
   - Statements follow correct format

2. **Logic correctness**
   - Conditions make logical sense
   - Loop termination conditions are reachable
   - Variables are initialized before use
   - Function parameters match their usage

3. **Best practices**
   - Learning objectives header present
   - Comments explain the purpose
   - Variable names are meaningful
   - Code is properly indented

4. **Beginner appropriateness**
   - Complexity matches the folder category (01-basics should be simple)
   - Concepts introduced match the stated learning objectives

## Report format

Generate a markdown report with the following structure:

```markdown
# Pseudocode examples validation report

**Generated:** [date and time]
**Files analyzed:** [count]

## Summary

| Status | Count |
|--------|-------|
| ✅ Valid | X |
| ⚠️ Minor issues | X |
| ❌ Errors | X |

## Detailed findings

### 01-basics/

#### filename.pseudo
- **Status:** ✅ Valid | ⚠️ Minor issues | ❌ Errors
- **Syntax:** [Pass/Fail with details]
- **Logic:** [Pass/Fail with details]
- **Issues found:** [list any problems]
- **Recommendations:** [suggestions for improvement]

[Repeat for each file in each folder]

## Common issues found

[List any patterns of issues across multiple files]

## Recommendations

[Overall suggestions for improving the example collection]
```

## Files to analyze

Read and validate all `.pseudo` files in these directories:
- examples/01-basics/
- examples/02-control-flow/
- examples/03-loops/
- examples/04-functions/
- examples/05-io-operations/
- examples/06-data-operations/
- examples/07-web-operations/
- examples/08-classes/
- examples/09-complete-programs/

## Output

Save your report to: `reports/pseudocode-validation-report.md`
