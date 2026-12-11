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
        }

        const target = sum / 2;
        const dp = new Array(target + 1).fill(false);
        dp[0] = true; // A sum of 0 is always achievable with an empty subset

        for (const num of nums) {
            // Iterate backwards to avoid using the same item multiple times for one subset
            for (let j = target; j >= num; j--) {
                dp[j] = dp[j] || dp[j - num];
            }
        }

        return dp[target];
    }
}