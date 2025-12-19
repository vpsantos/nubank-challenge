const MAX_GAIN_WITHOUT_TAX = 20000;
const TAX_RATE = 0.2;

export const calculateQuantity = (transaction, quantity) => {
    if (transaction.operation === 'buy') {
        return quantity + transaction.quantity;
    }
    
    return quantity - transaction.quantity;
};

export const calculateAveragePrice = (transaction, quantity, averagePrice) => {
    const newQuantity = quantity + transaction.quantity;
    
    return Math.round((quantity * averagePrice + (transaction.quantity * transaction['unit-cost'])) / newQuantity * 100) / 100;
};

export const calculateLoss = (transaction, averagePrice) => {
    return (averagePrice - transaction['unit-cost']) * transaction.quantity;
};

export const calculateTaxAndAccumulatedLoss = (transaction, averagePrice, accumulatedLoss) => {
    let newAccumulatedLoss = accumulatedLoss;

    if (transaction.operation === 'buy') {
        return { tax: 0, newAccumulatedLoss };
    }

    const transactionCosts = transaction['unit-cost'] * transaction.quantity;

    if (transaction['unit-cost'] > averagePrice) {
        if (transactionCosts <= MAX_GAIN_WITHOUT_TAX) {
            return { tax: 0, newAccumulatedLoss };
        }

        let gain = (transaction['unit-cost'] - averagePrice) * transaction.quantity;

        if (accumulatedLoss > 0) {
            if (accumulatedLoss <= gain) {
                gain -= accumulatedLoss;
                newAccumulatedLoss = 0;
            } else {
                newAccumulatedLoss -= gain;
                gain = 0;
            }
        }

        return { tax: Math.round(gain * TAX_RATE * 100) / 100, newAccumulatedLoss };
    }

    newAccumulatedLoss += calculateLoss(transaction, averagePrice);

    return { tax: 0, newAccumulatedLoss };
};

export const resetState = () => {
    return {
        quantity: 0,
        averagePrice: 0,
        accumulatedLoss: 0
    };
};

export const processTransactions = (transactions) => {
    let { quantity, averagePrice, accumulatedLoss } = resetState();
    const outputs = [];

    transactions.forEach(transaction => {
        const { tax, newAccumulatedLoss } = calculateTaxAndAccumulatedLoss(transaction, averagePrice, accumulatedLoss);

        if (transaction.operation === 'buy') {
            averagePrice = calculateAveragePrice(transaction, quantity, averagePrice);
        } else {
            accumulatedLoss = newAccumulatedLoss;
        }

        quantity = calculateQuantity(transaction, quantity);
        outputs.push({ tax });
    });

    return outputs;
};
