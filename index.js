// pseudocode-flowchart
// Convert pseudocode to SVG flowcharts

import { convertPseudocodeToFlowTree } from './src/parser';
import SVGRender from './src/render/svg/SVGRender';

// Re-export parser function
export { convertPseudocodeToFlowTree };

// Export SVG renderer for custom usage
export const createSVGRender = () => new SVGRender();

/**
 * Convert a flow tree to SVG string
 * @param {Object} flowTree - The flow tree structure from the parser
 * @param {Object} printConfig - Optional configuration for SVG output
 * @returns {string} SVG string
 */
export function convertFlowTreeToSvg(flowTree, printConfig) {
    const svgRender = createSVGRender();
    const shapesTree = svgRender.buildShapesTree(flowTree);
    return shapesTree.print(printConfig);
}

/**
 * Convert pseudocode text directly to SVG string
 * @param {string} pseudocode - The pseudocode text to convert
 * @param {Object} printConfig - Optional configuration for SVG output
 * @returns {string} SVG string
 */
export function convertPseudocodeToSvg(pseudocode, printConfig) {
    const flowTree = convertPseudocodeToFlowTree(pseudocode);
    return convertFlowTreeToSvg(flowTree, printConfig);
}

// Default export with all functions
export default {
    convertPseudocodeToSvg,
    convertPseudocodeToFlowTree,
    convertFlowTreeToSvg,
    createSVGRender
};
