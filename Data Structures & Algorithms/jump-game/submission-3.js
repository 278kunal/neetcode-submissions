class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        return this.jump(nums, 0);
    }

    jump(nums, i, dp = new Map()) {
        if (i === nums.length - 1)
            return true;
        
        if (i > nums.length - 1 || nums[i] === 0)
            return false;

        if (dp.has(i))
            return dp.get(i);

        let res = false;
        for (let j = 1; j <= nums[i]; j++) {
            if(this.jump(nums, i + j, dp)) {
                res = true;
                dp.set(i + j, res);
            }
        }

        dp.set(i, res);
        return res;
    }
}
