class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const result = [];

        this.generateSubsets(nums, 0, result, []);

        return result;
    }

    generateSubsets(nums, start, result, subset) {
        result.push([...subset]);

        for (let j = start; j < nums.length; j++) {
            subset.push(nums[j]);
            this.generateSubsets(nums, j + 1, result, subset);
            subset.pop();
        }
    }
}
