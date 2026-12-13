class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    findTargetSumWays(nums, target) {
        const n = nums.length;

        const total = nums.reduce(
            (acc, num) => acc + Math.abs(num), 0
        );

        if (Math.abs(target) > total) return 0;

        const offset = total;

        const dp = Array.from(
            { length: n + 1 },
            () => Array(2 * total + 1).fill(0)
        );

        dp[n][target + offset] = 1;

        for (let i = n - 1; i >= 0; i--) {
            for (let sum = -total; sum <= total; sum++) {
                let add = 0;
                let sub = 0;

                if (Math.abs(sum + nums[i]) <= total) {
                    add = dp[i + 1][sum + nums[i] + offset];
                }

                if (Math.abs(sum - nums[i]) <= total) {
                    sub = dp[i + 1][sum - nums[i] + offset];
                }

                dp[i][sum + offset] = add + sub;
            }
        }

        return dp[0][0 + offset];
    }
}