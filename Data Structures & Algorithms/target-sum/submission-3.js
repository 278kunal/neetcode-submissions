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

        const dp = Array.from({ length: n + 1 }, () => Array(2 * total + 1).fill(-1));

        return this.targetSum(nums, target, 0, 0, dp, total);
    }

    targetSum(nums, target, sum, i, dp, offset) {
        if (i === nums.length) return sum === target ? 1 : 0;

        if (dp[i][sum + offset]!== -1)
            return dp[i][sum + offset];

        const sub = this.targetSum(nums, target, sum + nums[i], i + 1, dp, offset);
        const add = this.targetSum(nums, target, sum - nums[i], i + 1, dp, offset);

        dp[i][sum + offset] = sub + add;
        return dp[i][sum + offset];
    }
}
