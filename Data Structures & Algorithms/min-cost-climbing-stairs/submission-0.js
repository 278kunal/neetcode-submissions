class Solution {
    /**
     * @param {number[]} cost
     * @return {number}
     */
    minCostClimbingStairs(cost) {
        const n = cost.length;
        return Math.min(this.climbCost(cost, 0, n), this.climbCost(cost, 1, n));
    }

    climbCost(cost, i, n, dp = new Map()) {
        if (i > n - 1) return 0;

        if (dp.has(i))
            return dp.get(i);

        const result = Math.min(
            cost[i] + this.climbCost(cost, i + 1, n, dp),
            cost[i] + this.climbCost(cost, i + 2, n, dp),
        );

        dp.set(i, result);
        return result;
    }
}
