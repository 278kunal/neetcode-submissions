class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length === 0) return 0;
        if (nums.length === 1) return nums[0];
        
        const robRemovingFirst = this.houseRob(nums.slice(1));
        const robRemovingLast = this.houseRob(nums.slice(0, - 1));
        return Math.max(robRemovingFirst, robRemovingLast);
    }

    houseRob(nums) {
        if (nums.length === 0)
            return 0;

        if (nums.length === 1)
            return nums[0];

        const dp = new Array(nums.length);
        dp[0] = nums[0];
        dp[1] = Math.max(nums[0], nums[1]);

        for (let i = 2; i < dp.length; i++) {
            dp[i] = Math.max(dp[i - 1], nums[i] + dp[i - 2]);
        }

        return dp[nums.length - 1];
    }
}
