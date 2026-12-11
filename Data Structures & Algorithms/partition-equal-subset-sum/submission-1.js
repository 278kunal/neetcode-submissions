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
            return this.targetSum(nums, 0, nums.length, sum / 2);
        }
    }

    targetSum(nums, i, n, target) {
        if (target === 0)
            return true;
            
        if (i >= n - 1 || target <= 0)
            return false;

        for (let j = i; j < nums.length; j++) {
            if (this.targetSum(nums, j + 1, n, target - nums[j])) {
                return true;
            }
        }
        return false;
    }
}
