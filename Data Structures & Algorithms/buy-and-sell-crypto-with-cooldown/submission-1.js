class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        const n = prices.length;
        const dp = Array.from({ length: n + 2 }, () => [0, 0]);

        for (let i = n - 1; i >= 0; i--) {
            dp[i][0] = Math.max(
                dp[i + 1][0], //skip
                -prices[i] + dp[i + 1][1], //buy
            );

            dp[i][1] = Math.max(
                dp[i + 1][1], //skip
                prices[i] + dp[i + 2][0], // sell
            );
        }

        return dp[0][0];
    }
}
