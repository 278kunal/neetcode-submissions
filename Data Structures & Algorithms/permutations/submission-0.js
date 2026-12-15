class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const result = [];

        this.generatePermutations(nums, 0, result, []);

        return result;
    }

    generatePermutations(nums, start, result, permutation) {
        if (nums.length === permutation.length) {
            result.push([...permutation]);
        }

        for (let i = start; i < nums.length; i++) {
            if (!permutation.includes(nums[i])) {
                permutation.push(nums[i]);
                this.generatePermutations(nums, start, result, permutation);
                permutation.pop();
            }
        }
    }
}
