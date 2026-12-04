class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        const minCoins = this._coinChange(coins, amount)

        return minCoins === Infinity ? - 1 : minCoins
    }

    _coinChange(coins, amount, dp = new Map()) {
        if (amount < 0) {
            return Infinity;
        }
        if (amount === 0) {
            return 0;
        }

        if (dp.has(amount))
            return dp.get(amount);

        let minCoins = Infinity;

        for (let c of coins) {
            const min = 1 + this._coinChange(coins, amount - c, dp); 
            minCoins = Math.min(minCoins, min);  
        }

        dp.set(amount, minCoins);
        return minCoins;
    }
}
