class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let n = nums.length, prefix = 0, suffix = 0, result = nums[0];

        for (let i = 0; i < n; i++) {
            prefix = nums[i] * (prefix === 0 ? 1 : prefix);
            suffix = nums[n - i - 1] * (suffix === 0 ? 1 : suffix);
            result = Math.max(result, prefix, suffix);
        }

        return result === -0 ? 0 : result;
    }

}
