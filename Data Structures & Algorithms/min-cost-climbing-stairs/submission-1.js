class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        const n = cost.length;
        const dp = new Array(n + 2).fill(-1);
        return this.climbCost(cost, n - 1, n, dp);
    }

    climbCost(cost, i, n, dp) {
        dp[n] = 0;
        dp[n + 1] = 0;

        for (let j = i; j >= 0; j--) {
            dp[j] = Math.min(
                cost[j] + dp[j + 1],
                cost[j] + dp[j + 2],
            );
        }

        return Math.min(dp[0], dp[1]);
    }
}
