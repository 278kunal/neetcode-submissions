class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {
        const n = coins.length;
        const dp = Array.from({ length: n }, () => Array(amount + 1).fill(-1));
        return this.combinations(amount, coins, n, 0, dp);
    }

    combinations(amount, coins, n, i, dp) {
        if (amount === 0) return 1;

        if (amount < 0 || i === n) return 0;

        if (dp[i][amount] !== -1) return dp[i][amount];

        let pick = this.combinations(amount - coins[i], coins, n, i, dp);
        let notPick = this.combinations(amount, coins, n, i + 1, dp);

        dp[i][amount] = pick + notPick;

        return dp[i][amount];
    }
}
