class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        return this.solve(prices, 0, false);
    }

    solve(prices, i, holding, dp = new Map()) {
        if (i >= prices.length) {
            return 0;
        }

        if (dp.has(`${i},${holding}`)) {
           return dp.get(`${i},${holding}`);
        }

        let result = 0;

        if (!holding) {
            result =  Math.max(
                this.solve(prices, i + 1, holding, dp), //skip
                -prices[i] + this.solve(prices, i + 1, true, dp), //buy
            );
        } else {
            result = Math.max(
                this.solve(prices, i + 1, true, dp), //skip
                prices[i] + this.solve(prices, i + 2, false, dp), // sell
            );
        }

        dp.set(`${i},${holding}`, result);
        return result;
    }
}
