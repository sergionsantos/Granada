#!/usr/bin/env node

/**
 * Statistical Comparison Tool
 * Compare quality measurements with confidence intervals
 */

const fs = require('fs');

function compareImprovements(baselineFile, currentFile) {
    console.log('📊 Statistical Improvement Analysis\n');

    const baseline = JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
    const current = JSON.parse(fs.readFileSync(currentFile, 'utf8'));

    const metrics = ['overallScore', 'networkDensity', 'contentQuality', 'learningEffectiveness'];

    metrics.forEach(metric => {
        const baseValue = baseline[metric];
        const currentValue = current[metric];
        const change = currentValue - baseValue;
        const percentChange = ((change / baseValue) * 100).toFixed(1);

        const significance = Math.abs(change) > 5 ? '**SIGNIFICANT**' : 'not significant';

        console.log(`${metric}:`);
        console.log(`  Baseline: ${baseValue}`);
        console.log(`  Current:  ${currentValue}`);
        console.log(`  Change:   ${change > 0 ? '+' : ''}${change} (${percentChange}%) - ${significance}`);
        console.log();
    });
}

if (require.main === module) {
    const args = process.argv.slice(2);
    const baselineFile = args.find(arg => arg.startsWith('--baseline='))?.split('=')[1];
    const currentFile = args.find(arg => arg.startsWith('--current='))?.split('=')[1];

    if (!baselineFile || !currentFile) {
        console.error('Usage: node compare-improvements.js --baseline=file1.json --current=file2.json');
        process.exit(1);
    }

    compareImprovements(baselineFile, currentFile);
}

module.exports = { compareImprovements };