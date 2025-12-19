import { calculateQuantity, calculateAveragePrice, calculateLoss, calculateTaxAndAccumulatedLoss, resetState } from '../app/index.js';

describe('Unit Tests', () => {
    let state;

    beforeEach(() => {
        state = resetState();
    });

    describe('calculateQuantity', () => {
        it('should increase quantity on buy', () => {
            state.quantity = 100;
            const transaction = { operation: 'buy', quantity: 50 };
            expect(calculateQuantity(transaction, state.quantity)).toBe(150);
        });

        it('should decrease quantity on sell', () => {
            state.quantity = 100;
            const transaction = { operation: 'sell', quantity: 50 };
            expect(calculateQuantity(transaction, state.quantity)).toBe(50);
        });
    });

    describe('calculateAveragePrice', () => {
        it('should calculate the average price correctly on buy', () => {
            state.quantity = 100;
            state.averagePrice = 10;
            const transaction = { operation: 'buy', 'unit-cost': 20, quantity: 100 };
            expect(calculateAveragePrice(transaction, state.quantity, state.averagePrice)).toBe(15);
        });
    });

    describe('calculateLoss', () => {
        it('should calculate the loss correctly on sell', () => {
            state.quantity = 100;
            state.averagePrice = 10;
            const transaction = { operation: 'sell', 'unit-cost': 5, quantity: 50 };
            expect(calculateLoss(transaction, state.averagePrice)).toBe(250);
        });
    });

    describe('calculateTaxAndAccumulatedLoss', () => {
        it('should return 0 tax for a buy operation', () => {
            const transaction = { operation: 'buy', 'unit-cost': 10, quantity: 100 };
            const result = calculateTaxAndAccumulatedLoss(transaction, state.averagePrice, state.accumulatedLoss);
            expect(result.tax).toBe(0);
        });

        it('should return 0 tax if transaction cost is less than or equal to 20,000', () => {
            state.quantity = 100;
            state.averagePrice = 10;
            const transaction = { operation: 'sell', 'unit-cost': 15, quantity: 100 };
            const result = calculateTaxAndAccumulatedLoss(transaction, state.averagePrice, state.accumulatedLoss);
            expect(result.tax).toBe(0);
        });

        it('should calculate tax correctly for a gain', () => {
            state.quantity = 10000;
            state.averagePrice = 10;
            const transaction = { operation: 'sell', 'unit-cost': 20, quantity: 5000 };
            const result = calculateTaxAndAccumulatedLoss(transaction, state.averagePrice, state.accumulatedLoss);
            expect(result.tax).toBe(10000);
        });

        it('should use accumulated loss to offset gain', () => {
            state.quantity = 10000;
            state.averagePrice = 10;
            state.accumulatedLoss = 10000;
            const transaction = { operation: 'sell', 'unit-cost': 20, quantity: 5000 };
            const result = calculateTaxAndAccumulatedLoss(transaction, state.averagePrice, state.accumulatedLoss);
            expect(result.tax).toBe(8000);
        });

        it('should handle loss correctly', () => {
            state.quantity = 10000;
            state.averagePrice = 10;
            const transaction = { operation: 'sell', 'unit-cost': 5, quantity: 5000 };
            const result = calculateTaxAndAccumulatedLoss(transaction, state.averagePrice, state.accumulatedLoss);
            expect(result.tax).toBe(0);
            expect(result.newAccumulatedLoss).toBe(25000);
        });
    });
});
