class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        const dp = Array.from({ length: coins.length + 1 }, (_, r) =>
            Array.from({ length: amount + 1 }, (_, c) => {
                if ((r === 0 && c === 0) || (r !== 0 && c === 0)) {
                    return 0;
                } else if (r === 0 && c !== 0) {
                    return Infinity;
                } else {
                    return undefined;
                }
            }),
        );
        for (let i = 1; i < dp.length; i++) {
            for (let j = 1; j < dp[0].length; j++) {
                if (coins[i - 1] <= j) {
                    dp[i][j] = Math.min(dp[i][j - coins[i - 1]] + 1, dp[i - 1][j]);
                } else {
                    dp[i][j] = dp[i - 1][j];
                }
            }
        }
        return dp[coins.length][amount] === Infinity ? -1 : dp[coins.length][amount];
    }
}
