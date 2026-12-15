class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const result = [];

        this.generatePermutations(nums, result, []);

        return result;
    }

    generatePermutations(nums, result, permutation) {
        if (nums.length === permutation.length) {
            result.push([...permutation]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {
            if (!permutation.includes(nums[i])) {
                permutation.push(nums[i]);
                this.generatePermutations(nums, result, permutation);
                permutation.pop();
            }
        }
    }
}
