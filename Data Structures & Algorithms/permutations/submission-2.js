class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const result = [];
        const used = Array(nums.length).fill(false);

        this.generatePermutations(nums, result, [], used);

        return result;
    }

    generatePermutations(nums, result, permutation, used) {
        if (nums.length === permutation.length) {
            result.push([...permutation]);
            return;
        }

        for (let i = 0; i < nums.length; i++) {
            if (!used[i]) {
                permutation.push(nums[i]);
                used[i] = true;
                this.generatePermutations(nums, result, permutation, used);
                permutation.pop();
                used[i] = false;
            }
        }
    }
}
