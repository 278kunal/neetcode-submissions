class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsetsWithDup(nums) {
        nums.sort((a, b) => a - b);

        const result = [];

        this.generateSubsets(nums, 0, result, []);

        return result;
    }

    generateSubsets(nums, start, result, subset) {
        result.push([...subset]);

        let prevNum = -100;

        for (let i = start; i < nums.length; i++) {
            if (nums[i] !== prevNum) {
                subset.push(nums[i]);
                this.generateSubsets(nums, i + 1, result, subset);
                prevNum = subset.pop();
            }
        }
    }
}
