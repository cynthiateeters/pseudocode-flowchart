// Pseudocode grammar for flowchart generation
// Parses .pseudo files and outputs a flow tree structure

{
  // Helper to create node objects
  function node(type, name, body = null) {
    const n = { type, name };
    if (body) n.body = body;
    return n;
  }
}

// ============================================
// Program Structure
// ============================================

Program
  = _ statements:TopLevelStatement* _
    { return { type: 'Program', name: 'start', body: statements.filter(s => s !== null) }; }

TopLevelStatement
  = FunctionDef
  / MainBlock
  / Statement

// Main BEGIN/END block
MainBlock
  = "BEGIN"i _ statements:Statement* _ "END"i _
    { return node('Function', 'Main', statements); }

// ============================================
// Function Definitions
// ============================================

FunctionDef
  = ("FUNCTION"i / "ALGORITHM"i / "PROCEDURE"i) _ name:Identifier _ params:Parameters? _ "BEGIN"i _ statements:Statement* _ "END"i _
    { return node('Function', name + (params ? '(' + params + ')' : '()'), statements); }

Parameters
  = "(" _ ")"
    { return ''; }
  / "(" _ first:Identifier rest:(_ "," _ Identifier)* _ ")"
    { return [first, ...rest.map(r => r[3])].join(', '); }

// ============================================
// Statements
// ============================================

Statement
  = IfStatement
  / WhileLoop
  / ForEachLoop
  / ForLoop
  / RepeatLoop
  / Assignment
  / InputStatement
  / OutputStatement
  / ReturnStatement
  / BreakStatement
  / ContinueStatement
  / CallStatement
  / Comment { return null; }

// ============================================
// Control Flow - Conditionals
// ============================================

IfStatement
  = "IF"i _ condition:Condition _ "THEN"i _ consequent:Statement* alternate:ElseClause? _ ("ENDIF"i / "END"i _ "IF"i) _
    {
      const n = node('Conditional', condition, consequent);
      if (alternate) n.alternate = alternate;
      return n;
    }

ElseClause
  = _ "ELSEIF"i _ condition:Condition _ "THEN"i _ consequent:Statement* alternate:ElseClause?
    {
      const n = node('Conditional', condition, consequent);
      if (alternate) n.alternate = alternate;
      return [n];
    }
  / _ "ELSE"i _ "IF"i _ condition:Condition _ "THEN"i _ consequent:Statement* alternate:ElseClause?
    {
      const n = node('Conditional', condition, consequent);
      if (alternate) n.alternate = alternate;
      return [n];
    }
  / _ "ELSE"i _ block:Statement*
    { return block; }

// ============================================
// Control Flow - Loops
// ============================================

// WHILE loop: WHILE condition ... ENDWHILE
WhileLoop
  = "WHILE"i _ condition:Condition _ ("DO"i _)? statements:Statement* _ ("ENDWHILE"i / "END"i _ "WHILE"i) _
    { return node('Loop', 'while ' + condition, statements); }

// FOR EACH loop: FOR EACH item IN collection ... END FOR
ForEachLoop
  = "FOR"i _ "EACH"i _ variable:Identifier _ "IN"i _ collection:ForEachCollection _ ("DO"i _)? statements:Statement* _ ("ENDFOR"i / "END"i _ "FOR"i) _
    { return node('Loop', 'for each ' + variable + ' in ' + collection, statements); }

// Collection expression for FOR EACH - stops at DO or newline
ForEachCollection
  = chars:ForEachCollectionPart+
    { return chars.join('').trim(); }

ForEachCollectionPart
  = PropertyAccess
  / CallExpression
  / ParenExpr
  / ArrayLiteral
  / !("DO"i ![\w]) char:[^ \t\n\r\(\)\[\]] { return char; }
  / [ \t]+ { return ' '; }

// FOR loop: FOR i = start TO end STEP step ... NEXT i
ForLoop
  = "FOR"i _ variable:Identifier _ "=" _ start:ForBoundExpr _ "TO"i _ end:ForBoundExpr step:StepClause? _ statements:Statement* _ "NEXT"i _ Identifier _
    {
      const stepText = step ? ' step ' + step : '';
      return node('Loop', 'for ' + variable + ' = ' + start + ' to ' + end + stepText, statements);
    }
  / "FOR"i _ variable:Identifier _ "FROM"i _ start:ForBoundExpr _ "TO"i _ end:ForBoundExpr step:StepClause? _ ("DO"i _)? statements:Statement* _ ("ENDFOR"i / "END"i _ "FOR"i) _
    {
      const stepText = step ? ' step ' + step : '';
      return node('Loop', 'for ' + variable + ' = ' + start + ' to ' + end + stepText, statements);
    }

// Expression for FOR loop bounds - stops at TO, STEP, DO, or newline
ForBoundExpr
  = chars:ForBoundPart+
    { return chars.join('').trim(); }

ForBoundPart
  = StringLiteral
  / ParenExpr
  / ArrayAccess
  / !("TO"i ![\w] / "STEP"i ![\w] / "DO"i ![\w]) char:[^ \t\n\r\(\)\[\]] { return char; }
  / [ \t]+ { return ' '; }

StepClause
  = _ "STEP"i _ value:StepValue { return value; }

StepValue
  = sign:"-"? _ num:Number { return sign ? sign + num : num; }

// REPEAT/UNTIL loop
RepeatLoop
  = "REPEAT"i _ statements:Statement* _ "UNTIL"i _ condition:Condition _
    { return node('Loop', 'repeat until ' + condition, statements); }

// ============================================
// Statements - Assignment
// ============================================

Assignment
  = "SET"i _ variable:VariableRef _ "=" _ value:Expression _
    { return node('Assignment', variable + ' ← ' + value); }
  / "SET"i _ variable:VariableRef _ "TO"i _ value:Expression _
    { return node('Assignment', variable + ' ← ' + value); }
  / "CALCULATE"i _ expression:Expression _
    { return node('Assignment', 'calculate ' + expression); }

VariableRef
  = name:IdentifierWithProperty index:ArrayIndex?
    { return index ? name + index : name; }

// Identifier with optional property access (object.property.subproperty)
IdentifierWithProperty
  = first:Identifier rest:("." Identifier)*
    { return rest.length > 0 ? first + rest.map(r => '.' + r[1]).join('') : first; }

ArrayIndex
  = "[" _ expr:Expression _ "]"
    { return '[' + expr + ']'; }

// ============================================
// Statements - I/O
// ============================================

InputStatement
  = ("READ"i / "INPUT"i) _ variable:VariableRef _ "FROM"i _ source:Expression _
    { return node('Input', 'read ' + variable + ' from ' + source); }
  / ("READ"i / "INPUT"i) _ variable:VariableRef _
    { return node('Input', 'input ' + variable); }

OutputStatement
  = "WRITE"i _ value:WriteExpression _ "TO"i _ dest:Expression _
    { return node('Output', 'write ' + value + ' to ' + dest); }
  / ("PRINT"i / "OUTPUT"i / "DISPLAY"i) _ value:Expression _
    { return node('Output', 'output ' + value); }

// Special expression for WRITE that stops at TO keyword
WriteExpression
  = chars:WriteExpressionPart+
    { return chars.join('').trim(); }

WriteExpressionPart
  = CallExpression
  / ParenExpr
  / StringLiteral
  / !("TO"i ![\w]) char:[^,\n\r\(\)\[\]"] { return char; }
  / ArrayAccess

// ============================================
// Statements - Control
// ============================================

ReturnStatement
  = "RETURN"i __ value:ReturnValue _
    { return node('ReturnStatement', 'return ' + value); }
  / "RETURN"i _
    { return node('ReturnStatement', 'return'); }

// Return value - stops at newline
ReturnValue
  = chars:ReturnValuePart+
    { return chars.join('').trim(); }

ReturnValuePart
  = CallExpression
  / ParenExpr
  / StringLiteral
  / ArrayLiteral
  / ArrayAccess
  / [^\n\r\(\)\[\]] { return text(); }

// Horizontal whitespace only (no newlines)
__
  = [ \t]+

BreakStatement
  = "BREAK"i _
    { return node('BreakStatement', 'break'); }

ContinueStatement
  = "CONTINUE"i _
    { return node('ContinueStatement', 'continue'); }

// ============================================
// Statements - Function Calls
// ============================================

CallStatement
  = "CALL"i _ name:Identifier _ args:Arguments? _
    { return node('CallExpression', 'call ' + name + (args || '()')); }

Arguments
  = "(" _ first:Expression? rest:(_ "," _ Expression)* _ ")"
    { return '(' + (first ? [first, ...rest.map(r => r[3])].join(', ') : '') + ')'; }

// ============================================
// Conditions (for IF, WHILE, UNTIL - stop at keywords)
// ============================================

Condition
  = chars:ConditionPart+
    { return chars.join('').trim(); }

ConditionPart
  = CallExpression
  / ParenExpr
  / StringLiteral
  / !("THEN"i / "DO"i / "ENDIF"i / "ENDWHILE"i / "ELSEIF"i / "ELSE"i) char:[^,\n\r\(\)\[\]"] { return char; }
  / ArrayAccess

// ============================================
// Expressions
// ============================================

Expression
  = chars:ExpressionPart+
    { return chars.join('').trim(); }

ExpressionPart
  = CallExpression
  / ParenExpr
  / StringLiteral
  / ArrayLiteral
  / PropertyAccess
  / [^,\n\r\(\)\[\]"] { return text(); }
  / ArrayAccess

// Property access: object.property or object.property.subproperty
PropertyAccess
  = first:Identifier "." rest:Identifier tail:("." Identifier)*
    { return first + '.' + rest + tail.map(t => '.' + t[1]).join(''); }

CallExpression
  = "CALL"i _ name:Identifier _ args:Arguments
    { return 'call ' + name + args; }

ParenExpr
  = "(" _ inner:Expression _ ")"
    { return '(' + inner + ')'; }

// Array literal: [value, value, value] or []
ArrayLiteral
  = "[" _ "]"
    { return '[]'; }
  / "[" _ first:ArrayElement rest:(_ "," _ ArrayElement)* _ "]"
    { return '[' + [first, ...rest.map(r => r[3])].join(', ') + ']'; }

ArrayElement
  = StringLiteral
  / Number
  / BooleanLiteral
  / Identifier

ArrayAccess
  = "[" _ inner:Expression _ "]"
    { return '[' + inner + ']'; }

// ============================================
// Basic Values
// ============================================

Value
  = Number
  / StringLiteral
  / BooleanLiteral
  / Identifier

Number
  = digits:[0-9]+ decimal:("." [0-9]+)?
    { return text(); }

StringLiteral
  = '"' chars:[^"]* '"'
    { return '"' + chars.join('') + '"'; }
  / "'" chars:[^']* "'"
    { return "'" + chars.join('') + "'"; }

BooleanLiteral
  = "true"i { return 'true'; }
  / "false"i { return 'false'; }

Identifier
  = first:[a-zA-Z_] rest:[a-zA-Z0-9_]*
    { return first + rest.join(''); }

// ============================================
// Whitespace and Comments
// ============================================

_
  = (WhiteSpace / Comment)*

WhiteSpace
  = [ \t\n\r]+

Comment
  = "//" [^\n\r]* [\n\r]?
  / "/*" (!"*/" .)* "*/"
