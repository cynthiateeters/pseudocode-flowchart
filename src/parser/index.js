// Parser module for pseudocode-flowchart
// Uses pre-compiled Peggy parser

import * as parser from './parser.js';

/**
 * Parse pseudocode text into a flow tree structure
 * @param {string} pseudocode - The pseudocode text to parse
 * @returns {Object} Flow tree with type, name, and body properties
 */
export function parse(pseudocode) {
    return parser.parse(pseudocode);
}

/**
 * Convert pseudocode to a flow tree suitable for SVG rendering
 * @param {string} pseudocode - The pseudocode text to parse
 * @returns {Object} Flow tree structure
 */
export function convertPseudocodeToFlowTree(pseudocode) {
    return parse(pseudocode);
}

export default {
    parse,
    convertPseudocodeToFlowTree
};
