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

        let prev1 = nums[0];
        let prev2 = Math.max(nums[0], nums[1]);
        let curr = null;

        for (let i = 2; i < nums.length; i++) {
            curr = Math.max(prev2, nums[i] + prev1);
            prev1 = prev2;
            prev2 = curr;
        }

        return prev2;
    }
}
