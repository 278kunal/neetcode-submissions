class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        let sum = 0;

        for (const num of nums) {
            sum += num;
        }

        if (sum % 2 !== 0) return false;

        const target = sum / 2;
        const n = nums.length;

        // dp[i][t]: Can elements from index i onward make sum t?
        const dp = Array.from(
            { length: n + 1 },
            () => Array(target + 1).fill(false)
        );

        // Base case: zero can always be made by choosing nothing.
        for (let i = 0; i <= n; i++) {
            dp[i][0] = true;
        }

        for (let i = n - 1; i >= 0; i--) {
            for (let t = 1; t <= target; t++) {
                const skip = dp[i + 1][t];

                let take = false;
                if (nums[i] <= t) {
                    take = dp[i + 1][t - nums[i]];
                }

                dp[i][t] = skip || take;
            }
        }

        return dp[0][target];
    }
}