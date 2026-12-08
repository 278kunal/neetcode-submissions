class Solution {
    combinationSum(nums, target) {
        const result = [];
        this.findCombinationSum(nums, target, 0, [], result);
        return result;
    }

    findCombinationSum(nums, target, index, current, final) {
        if (target === 0) {
            final.push([...current]);
            return;
        }

        if (index === nums.length) {
            return;
        }

        // Pick: stay at this index because reuse is allowed.
        if (nums[index] <= target) {
            current.push(nums[index]);

            this.findCombinationSum(
                nums,
                target - nums[index],
                index,
                current,
                final
            );

            // Undo the pick before exploring the skip branch.
            current.pop();
        }

        // Skip: move to the next number.
        this.findCombinationSum(
            nums,
            target,
            index + 1,
            current,
            final
        );
    }
}