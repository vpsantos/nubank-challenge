import {exec } from 'child_process';

const app = './bin/index.js';

const runTest = (input) => {
    const inputString = Array.isArray(input) ? JSON.stringify(input) : input;

    return new Promise((resolve) => {
        const process = exec(`echo '${inputString}' | ${app}`, (error, stdout) => {
            const lines = stdout.trim().split('\n').filter(line => line);

            if (lines.length === 1) {
                resolve(JSON.parse(lines[0]));
            } else {
                resolve(lines.map(line => {
                    return JSON.parse(line);
                }));
            }
        });
    });
};

describe('Capital Gains Tax Calculator', () => {
    it('should not charge tax for a sale with gain if total value is under 20,000', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 100}, {"operation": "sell", "unit-cost": 15.00, "quantity": 50}];
        const expected = [{"tax": 0}, {"tax": 0}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should not charge tax for any sale with a loss', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 100}, {"operation": "sell", "unit-cost": 5.00, "quantity": 50}];
        const expected = [{"tax": 0}, {"tax": 0}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should calculate the tax for a series of transactions with both gains and losses', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 10000}, {"operation": "sell", "unit-cost": 20.00, "quantity": 5000}, {"operation": "sell", "unit-cost": 5.00, "quantity": 5000}];
        const expected = [{"tax": 0}, {"tax": 10000}, {"tax": 0}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should not charge tax for a sale of exactly 20,000', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 1000}, {"operation": "sell", "unit-cost": 20.00, "quantity": 1000}];
        const expected = [{"tax": 0}, {"tax": 0}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should charge tax for a sale with gain of just over 20,000', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 2001}, {"operation": "sell", "unit-cost": 11.00, "quantity": 2001}];
        const expected = [{"tax": 0}, {"tax": 400.20}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should use accumulated loss to offset a gain', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 10000}, {"operation": "sell", "unit-cost": 5.00, "quantity": 5000}, {"operation": "sell", "unit-cost": 20.00, "quantity": 5000}];
        const expected = [{"tax": 0}, {"tax": 0}, {"tax": 5000}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should correctly calculate the tax after selling all stocks and buying again', async () => {
        const input = [{"operation": "buy", "unit-cost": 10.00, "quantity": 10000}, {"operation": "sell", "unit-cost": 20.00, "quantity": 10000}, {"operation": "buy", "unit-cost": 15.00, "quantity": 5000}, {"operation": "sell", "unit-cost": 25.00, "quantity": 5000}];
        const expected = [{"tax": 0}, {"tax": 20000}, {"tax": 0}, {"tax": 10000}];
        const result = await runTest(input);
        expect(result).toEqual(expected);
   });

    it('should correctly calculate the tax for multiple lists of transactions', async () => {
        const input = `[{"operation": "buy", "unit-cost": 10.00, "quantity": 10000}, {"operation": "sell", "unit-cost": 20.00, "quantity": 5000}]\n[{"operation": "buy", "unit-cost": 10.00, "quantity": 10000}, {"operation": "sell", "unit-cost": 5.00, "quantity": 5000}]`;
        const expected = [[{"tax": 0}, {"tax": 10000}], [{"tax": 0}, {"tax": 0}]];
        const result = await runTest(input);
        expect(result).toEqual(expected);
    });
});
