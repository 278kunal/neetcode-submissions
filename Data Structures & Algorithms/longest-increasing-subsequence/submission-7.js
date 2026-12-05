class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        const size = nums.length;

        const dp = Array.from({ length: size + 1 }, (_, r) =>
            Array.from({ length: size + 1 }, (_, c) => {
                return 0;
            }),
        );

        for (let n = 1; n <= size; n++) {
            for (let prevIndex = n; prevIndex <= size; prevIndex++) {
                //skip
                let len = dp[n - 1][prevIndex];

                //include
                if (prevIndex === size || nums[n - 1] < nums[prevIndex]) {
                    len = Math.max(len, 1 + dp[n - 1][n - 1]);
                }

                dp[n][prevIndex] = len;
            }
        }

        return dp[size][size];
    }
}
