#!/usr/bin/env node

import { processTransactions } from '../app/index.js';

const handleOutput = (outputs) => {
    process.stdout.write(`${JSON.stringify(outputs)}\n`);
};

const handleInput = (data) => {
    const lines = data.trim().split('\n');

    lines.forEach(line => {
        const outputs = processTransactions(JSON.parse(line));
        handleOutput(outputs);
    });
};

process.stdin.setEncoding('utf8');
process.stdin.on('data', handleInput);
