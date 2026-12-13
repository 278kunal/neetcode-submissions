class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {
        return this.combinations(amount, coins, 0);
    }

    combinations(amount, coins, prevCoin, dp = new Map()) {
        if (amount === 0)
            return 1;
        
        if (amount < 0)
            return 0;

        if (dp.has(`${amount}-${prevCoin}`))
            return dp.get(`${amount}-${prevCoin}`);
        
        let result = 0;
        for(let i = 0; i < coins.length; i++) {
            if (coins[i] <= amount && coins[i] >= prevCoin) {
                result += this.combinations(amount - coins[i], coins, coins[i], dp)
            }
        }
        
        dp.set(`${amount}-${prevCoin}`, result);
        return result;
    }
}
