// Web Worker for pseudocode-flowchart SVG generation
// Runs in a separate thread to keep the UI responsive

// Import the pseudocode-flowchart library
importScripts('./pseudocode-flowchart.js');

// Handle messages from main thread
self.onmessage = function(e) {
    const code = e.data.code;

    // Skip empty input
    if (!code || !code.trim()) {
        self.postMessage({ svg: '' });
        return;
    }

    try {
        // Use the library's main conversion function
        const svg = pseudocodeFlowchart.convertPseudocodeToSvg(code);
        self.postMessage({ svg: svg });
    } catch (error) {
        // Send error back to main thread with location if available
        const response = {
            error: error.message
        };

        // Peggy parser errors include location info
        if (error.location) {
            response.location = {
                line: error.location.start.line,
                column: error.location.start.column
            };
        }

        self.postMessage(response);
    }
};
