class Solution {
    lengthOfLIS(nums) {
        const size = nums.length;

        const dp = Array.from(
            { length: size + 1 },
            () => new Array(size + 1).fill(-1)
        );

        return this.LIS(nums, size, size, dp);
    }

    LIS(arr, n, prevIndex, dp) {
        if (n === 0) return 0;

        if (dp[n][prevIndex] !== -1) {
            return dp[n][prevIndex];
        }

        // Skip: the previously selected index stays the same.
        let len = this.LIS(arr, n - 1, prevIndex, dp);

        // Include: the current index becomes the selected index.
        if (
            prevIndex === arr.length ||
            arr[n - 1] < arr[prevIndex]
        ) {
            len = Math.max(
                len,
                1 + this.LIS(arr, n - 1, n - 1, dp)
            );
        }

        dp[n][prevIndex] = len;
        return len;
    }
}