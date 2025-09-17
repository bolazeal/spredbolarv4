/**
 * Figma Design Analysis Script
 *
 * This script fetches a specific node from a Figma file and analyzes its design details
 * for React Native Paper implementation.
 */

import FigmaApiService from './src/services/figma/figmaApi';

// Define interfaces for design analysis
interface ColorAnalysis {
  primary?: string;
  secondary?: string;
  background?: string;
  surface?: string;
  error?: string;
  text?: {
    primary?: string;
    secondary?: string;
    disabled?: string;
  };
}

interface TypographyAnalysis {
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number | string;
  lineHeight?: number;
  letterSpacing?: number;
}

interface SpacingAnalysis {
  padding?: number | { top?: number; right?: number; bottom?: number; left?: number };
  margin?: number | { top?: number; right?: number; bottom?: number; left?: number };
  gap?: number;
}

interface LayoutAnalysis {
  width?: number;
  height?: number;
  maxWidth?: number;
  maxHeight?: number;
  minWidth?: number;
  minHeight?: number;
  borderRadius?: number;
}

interface ComponentAnalysis {
  id: string;
  name: string;
  type: string;
  colors: ColorAnalysis;
  typography: TypographyAnalysis;
  spacing: SpacingAnalysis;
  layout: LayoutAnalysis;
  children?: ComponentAnalysis[];
  interactionStates?: {
    hover?: any;
    pressed?: any;
    focused?: any;
    disabled?: any;
  };
}

interface DesignSystemAnalysis {
  file: {
    id: string;
    name: string;
  };
  targetNode: {
    id: string;
    name: string;
  };
  designTokens: {
    colors: ColorAnalysis;
    typography: TypographyAnalysis;
    spacing: SpacingAnalysis;
    layout: LayoutAnalysis;
  };
  components: ComponentAnalysis[];
  reactNativePaperMapping: {
    colors: Record<string, string>;
    typography: Record<string, any>;
    spacing: Record<string, number>;
    components: Record<string, string>;
  };
}

// Helper function to convert Figma color to hex
function figmaColorToHex(figmaColor: any): string {
  if (!figmaColor) return '#000000';

  const { r = 0, g = 0, b = 0, a = 1 } = figmaColor;
  const toHex = (c: number) => Math.round(c * 255).toString(16).padStart(2, '0');

  return `#${toHex(r)}${toHex(g)}${toHex(b)}${a < 1 ? toHex(Math.round(a * 255)) : ''}`;
}

// Helper function to analyze Figma node
function analyzeFigmaNode(node: any): ComponentAnalysis {
  const analysis: ComponentAnalysis = {
    id: node.id,
    name: node.name,
    type: node.type,
    colors: {},
    typography: {},
    spacing: {},
    layout: {},
  };

  // Analyze colors
  if (node.fills && node.fills.length > 0) {
    const fill = node.fills[0];
    if (fill.type === 'SOLID' && fill.color) {
      analysis.colors.background = figmaColorToHex(fill.color);
    }
  }

  if (node.strokes && node.strokes.length > 0) {
    const stroke = node.strokes[0];
    if (stroke.type === 'SOLID' && stroke.color) {
      analysis.colors.primary = figmaColorToHex(stroke.color);
    }
  }

  // Analyze typography
  if (node.style) {
    analysis.typography = {
      fontFamily: node.style.fontFamily,
      fontSize: node.style.fontSize,
      fontWeight: node.style.fontWeight,
      lineHeight: node.style.lineHeightPx,
      letterSpacing: node.style.letterSpacing,
    };
  }

  // Analyze layout
  if (node.absoluteBoundingBox) {
    analysis.layout = {
      width: node.absoluteBoundingBox.width,
      height: node.absoluteBoundingBox.height,
    };
  }

  if (node.cornerRadius !== undefined) {
    analysis.layout.borderRadius = node.cornerRadius;
  }

  // Analyze spacing
  if (node.paddingLeft !== undefined || node.paddingRight !== undefined ||
      node.paddingTop !== undefined || node.paddingBottom !== undefined) {
    analysis.spacing.padding = {
      left: node.paddingLeft,
      right: node.paddingRight,
      top: node.paddingTop,
      bottom: node.paddingBottom,
    };
  }

  // Analyze children
  if (node.children && node.children.length > 0) {
    analysis.children = node.children.map((child: any) => analyzeFigmaNode(child));
  }

  return analysis;
}

// Function to extract design tokens from components
function extractDesignTokens(components: ComponentAnalysis[]) {
  const colors: ColorAnalysis = {};
  const typography: TypographyAnalysis = {};
  const spacing: SpacingAnalysis = {};
  const layout: LayoutAnalysis = {};

  components.forEach(component => {
    // Extract colors
    if (component.colors.background) colors.background = component.colors.background;
    if (component.colors.primary) colors.primary = component.colors.primary;
    if (component.colors.secondary) colors.secondary = component.colors.secondary;

    // Extract typography from first text component found
    if (component.typography.fontFamily && !typography.fontFamily) {
      typography.fontFamily = component.typography.fontFamily;
    }
    if (component.typography.fontSize && !typography.fontSize) {
      typography.fontSize = component.typography.fontSize;
    }
    if (component.typography.fontWeight && !typography.fontWeight) {
      typography.fontWeight = component.typography.fontWeight;
    }

    // Extract spacing
    if (component.spacing.padding) spacing.padding = component.spacing.padding;
    if (component.spacing.margin) spacing.margin = component.spacing.margin;
    if (component.spacing.gap) spacing.gap = component.spacing.gap;

    // Extract layout
    if (component.layout.borderRadius) layout.borderRadius = component.layout.borderRadius;
  });

  return { colors, typography, spacing, layout };
}

// Function to map to React Native Paper design system
function mapToReactNativePaper(designTokens: any) {
  return {
    colors: {
      primary: designTokens.colors.primary || '#6200ee',
      secondary: designTokens.colors.secondary || '#03dac6',
      background: designTokens.colors.background || '#ffffff',
      surface: '#ffffff',
      error: '#b00020',
      text: designTokens.colors.text || {
        primary: '#000000',
        secondary: '#666666',
        disabled: '#999999',
      },
    },
    typography: {
      fontFamily: designTokens.typography.fontFamily || 'System',
      fontSize: designTokens.typography.fontSize || 16,
      fontWeight: designTokens.typography.fontWeight || '400',
      lineHeight: designTokens.typography.lineHeight || 24,
      letterSpacing: designTokens.typography.letterSpacing || 0,
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 24,
      extraLarge: 32,
      ...(designTokens.spacing.padding && typeof designTokens.spacing.padding === 'object' ?
        designTokens.spacing.padding : {}),
    },
    components: {
      // Will be populated based on component analysis
    }
  };
}

// Main function to fetch and analyze Figma design
async function analyzeFigmaDesign() {
  try {
    console.log('🎨 Starting Figma Design Analysis...');

    const figmaService = FigmaApiService;
    const fileId = 'Ffh08ESQ6fpuBpEOACJpFa';
    const nodeId = '38-18';

    console.log(`📁 Fetching from file: ${fileId}`);
    console.log(`🎯 Target node: ${nodeId}`);

    // Check if service is configured
    if (!figmaService.isConfigured()) {
      const errors = figmaService.getValidationErrors();
      throw new Error(`Figma API not configured: ${errors.join(', ')}`);
    }

    // Fetch the specific node
    console.log('🔍 Fetching node data...');
    const response = await figmaService.getFileNodes([nodeId], fileId);

    if (!response.data.nodes || !response.data.nodes[nodeId]) {
      throw new Error(`Node ${nodeId} not found in the file`);
    }

    const nodeData = response.data.nodes[nodeId].document;
    console.log(`✅ Found node: ${nodeData.name} (${nodeData.type})`);

    // Analyze the node
    console.log('🔬 Analyzing design structure...');
    const componentAnalysis = analyzeFigmaNode(nodeData);

    // Extract design tokens
    console.log('🎨 Extracting design tokens...');
    const designTokens = extractDesignTokens([componentAnalysis]);

    // Map to React Native Paper
    console.log('📱 Mapping to React Native Paper...');
    const rnPaperMapping = mapToReactNativePaper(designTokens);

    // Create comprehensive analysis
    const analysis: DesignSystemAnalysis = {
      file: {
        id: fileId,
        name: response.data.name || 'Unknown',
      },
      targetNode: {
        id: nodeId,
        name: nodeData.name,
      },
      designTokens,
      components: [componentAnalysis],
      reactNativePaperMapping: rnPaperMapping,
    };

    // Log the analysis
    console.log('\n📊 DESIGN ANALYSIS RESULTS:');
    console.log('==========================================');

    console.log('\n🎨 COLOR SCHEME:');
    console.log('Primary:', analysis.designTokens.colors.primary);
    console.log('Secondary:', analysis.designTokens.colors.secondary);
    console.log('Background:', analysis.designTokens.colors.background);

    console.log('\n🔤 TYPOGRAPHY:');
    console.log('Font Family:', analysis.designTokens.typography.fontFamily);
    console.log('Font Size:', analysis.designTokens.typography.fontSize);
    console.log('Font Weight:', analysis.designTokens.typography.fontWeight);
    console.log('Line Height:', analysis.designTokens.typography.lineHeight);

    console.log('\n📐 SPACING & LAYOUT:');
    console.log('Padding:', JSON.stringify(analysis.designTokens.spacing.padding, null, 2));
    console.log('Border Radius:', analysis.designTokens.layout.borderRadius);
    console.log('Dimensions:', {
      width: analysis.designTokens.layout.width,
      height: analysis.designTokens.layout.height,
    });

    console.log('\n📱 REACT NATIVE PAPER MAPPING:');
    console.log('Colors:', JSON.stringify(analysis.reactNativePaperMapping.colors, null, 2));
    console.log('Typography:', JSON.stringify(analysis.reactNativePaperMapping.typography, null, 2));
    console.log('Spacing:', JSON.stringify(analysis.reactNativePaperMapping.spacing, null, 2));

    console.log('\n🏗️ COMPONENT STRUCTURE:');
    console.log('Name:', componentAnalysis.name);
    console.log('Type:', componentAnalysis.type);
    console.log('Children:', componentAnalysis.children?.length || 0);

    if (componentAnalysis.children && componentAnalysis.children.length > 0) {
      console.log('\nChild Components:');
      componentAnalysis.children.forEach((child, index) => {
        console.log(`  ${index + 1}. ${child.name} (${child.type})`);
        if (child.colors.background) console.log(`     Background: ${child.colors.background}`);
        if (child.typography.fontSize) console.log(`     Font Size: ${child.typography.fontSize}px`);
      });
    }

    return analysis;

  } catch (error) {
    console.error('❌ Error analyzing Figma design:', error);
    throw error;
  }
}

// Execute the analysis
if (require.main === module) {
  analyzeFigmaDesign()
    .then((analysis) => {
      console.log('\n✅ Design analysis completed successfully!');

      // Save analysis to file for future reference
      const fs = require('fs');
      const path = require('path');

      const outputPath = path.join(__dirname, 'figma_design_analysis.json');
      fs.writeFileSync(outputPath, JSON.stringify(analysis, null, 2));

      console.log(`📄 Analysis saved to: ${outputPath}`);
    })
    .catch((error) => {
      console.error('❌ Failed to complete design analysis:', error.message);
      process.exit(1);
    });
}

export { analyzeFigmaDesign, analyzeFigmaNode, extractDesignTokens, mapToReactNativePaper };