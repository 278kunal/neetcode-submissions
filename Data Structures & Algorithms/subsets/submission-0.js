class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const result = [];

        this.generateSubsets(nums, -1, result, []);

        return result;
    }

    generateSubsets(nums, i, result, subset) {
        if (i < nums.length) {
            result.push([...subset]);
        }
        for (let j = i + 1; j < nums.length; j++) {
            subset.push(nums[j]);
            this.generateSubsets(nums, j, result, subset);
            subset.pop();
        }
    }
}
