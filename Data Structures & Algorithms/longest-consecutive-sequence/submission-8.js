class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numsSet = new Set(nums);
        let result = 0;

        for (let n of nums) {
            if (!numsSet.has(n - 1)) {
                let length = 1;
                let i = 1;

                while (numsSet.has(n + i)) {
                    length++;
                    i++;
                }
                result = Math.max(result, length);
            }
        }

        return result;
    }
}
