class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        let sum = 0;

        for (const n of nums) {
            sum += n;
        }

        if (sum % 2 !== 0) {
            return false;
        } else {
            const dp = Array.from({ length: nums.length }, () => Array(nums.length).fill(undefined));
            return this.targetSum(nums, 0, nums.length, sum / 2, dp);
        }
    }

    targetSum(nums, i, n, target, dp) {
        if (target === 0) return true;

        if (i >= n || target <= 0) return false;

        if (dp[i][target])
            return dp[i][target];

        let res = false;
        for (let j = i; j < nums.length; j++) {
            if (this.targetSum(nums, j + 1, n, target - nums[j], dp)) {
                res = true;
                return res;
            }
        }

        dp[i][target] = res;
        return res;
    }
}
