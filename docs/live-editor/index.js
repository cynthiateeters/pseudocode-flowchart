// Define custom pseudocode syntax highlighting mode
CodeMirror.defineSimpleMode('pseudocode', {
    start: [
        // Comments
        { regex: /\/\/.*/, token: 'comment' },
        { regex: /\/\*/, token: 'comment', next: 'comment' },

        // Strings
        { regex: /"(?:[^\\]|\\.)*?"/, token: 'string' },
        { regex: /'(?:[^\\]|\\.)*?'/, token: 'string' },

        // Numbers
        { regex: /\b\d+\.?\d*\b/, token: 'number' },

        // Keywords (case-insensitive)
        { regex: /\b(BEGIN|END|FUNCTION|PROCEDURE|ALGORITHM|IF|THEN|ELSE|ELSEIF|ENDIF|WHILE|ENDWHILE|FOR|TO|STEP|NEXT|REPEAT|UNTIL|SET|INPUT|READ|OUTPUT|PRINT|DISPLAY|RETURN|CALL|BREAK|CONTINUE|AND|OR|NOT|DO)\b/i, token: 'keyword' },

        // Booleans
        { regex: /\b(true|false)\b/i, token: 'atom' },

        // Operators
        { regex: /[=<>!]+|[+\-*/%]/, token: 'operator' },

        // Identifiers
        { regex: /[a-zA-Z_][a-zA-Z0-9_]*/, token: 'variable' }
    ],
    comment: [
        { regex: /.*?\*\//, token: 'comment', next: 'start' },
        { regex: /.*/, token: 'comment' }
    ]
});

// Default pseudocode example
const defaultCode = `// Welcome to the Pseudocode Flowchart Editor!
// Edit this code and watch the flowchart update in real-time.

BEGIN
    SET name = "World"
    DISPLAY "Hello, " + name + "!"

    IF name = "World" THEN
        DISPLAY "Welcome to pseudocode!"
    ELSE
        DISPLAY "Nice to meet you, " + name
    ENDIF

    SET counter = 1
    WHILE counter <= 3
        DISPLAY "Count: " + counter
        SET counter = counter + 1
    ENDWHILE

    DISPLAY "Done!"
END
`;

// Initialize CodeMirror
const editor = CodeMirror.fromTextArea(document.getElementById('code-input'), {
    mode: 'pseudocode',
    theme: 'elegant',
    lineNumbers: true,
    tabSize: 4,
    indentWithTabs: false,
    lineWrapping: false
});

editor.setValue(defaultCode);

// SVG output container
const svgOutput = document.getElementById('svg-output');

// Create Web Worker for off-thread SVG generation
const worker = new Worker('./worker.js');

// Handle SVG results from worker
worker.onmessage = function(e) {
    if (e.data.error) {
        let errorMsg = e.data.error;
        if (e.data.location) {
            errorMsg = `Line ${e.data.location.line}, Column ${e.data.location.column}:\n${errorMsg}`;
        }
        svgOutput.innerHTML = `<div class="error-message">${escapeHtml(errorMsg)}</div>`;
    } else {
        svgOutput.innerHTML = e.data.svg;
    }
};

// Handle worker errors
worker.onerror = function(e) {
    svgOutput.innerHTML = `<div class="error-message">Worker error: ${escapeHtml(e.message)}</div>`;
};

// Escape HTML for safe display
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Debounced function to send code to worker
const generateFlowchart = _.debounce(function(code) {
    worker.postMessage({ code: code });
}, 400);

// Listen for code changes
editor.on('change', function() {
    generateFlowchart(editor.getValue());
});

// Initial render
generateFlowchart(defaultCode);

// Example selector dropdown
const exampleSelect = document.getElementById('example-select');

// Populate dropdown with examples from bundled data
if (window.PSEUDOCODE_EXAMPLES) {
    Object.entries(window.PSEUDOCODE_EXAMPLES).forEach(function([catId, category]) {
        const optgroup = document.createElement('optgroup');
        optgroup.label = category.name;

        Object.entries(category.files).forEach(function([filename, file]) {
            const option = document.createElement('option');
            option.value = catId + '/' + filename;
            option.textContent = file.name;
            optgroup.appendChild(option);
        });

        exampleSelect.appendChild(optgroup);
    });
}

// Handle example selection
exampleSelect.addEventListener('change', function() {
    const value = this.value;
    if (!value) return;

    const parts = value.split('/');
    const catId = parts[0];
    const filename = parts[1];

    var category = window.PSEUDOCODE_EXAMPLES[catId];
    if (category && category.files[filename]) {
        var content = category.files[filename].content;
        editor.setValue(content);
        generateFlowchart(content);
    }

    // Reset dropdown to placeholder
    this.value = '';
});

// Download button
document.getElementById('download-btn').addEventListener('click', function(event) {
    event.preventDefault();
    event.stopPropagation();

    const svg = svgOutput.querySelector('svg');
    if (svg) {
        const svgData = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'flowchart.svg';
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();

        // Clean up after a short delay
        setTimeout(function() {
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 100);
    } else {
        alert('No flowchart to download. Please fix any errors first.');
    }
});
