class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {
        candidates.sort((a, b) => a - b);
        
        const result = [];

        this.generateCombinations(candidates, target, 0, result, []);

        return result;
    }

    generateCombinations(nums, target, start, result, combination) {
        if (target === 0) {
            result.push([...combination]);
        }

        let prevNumber = -1;
        for (let i = start; i < nums.length; i++) {
            if (nums[i] <= target && prevNumber !== nums[i]) {
                combination.push(nums[i]);
                this.generateCombinations(nums, target - nums[i], i + 1, result, combination);
                prevNumber = combination.pop();
            }
        }
    }
}
