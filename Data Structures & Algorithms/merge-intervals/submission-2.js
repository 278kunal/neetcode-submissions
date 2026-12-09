class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0]);

        let i = 1,
            result = [[intervals[0][0], intervals[0][1]]],
            n = intervals.length;
        let lastAppendedIndex = 0;

        while (i < n) {
            if (intervals[i][0] <= result[lastAppendedIndex][1]) {
                result[lastAppendedIndex][0] = Math.min(
                    intervals[i][0],
                    result[lastAppendedIndex][0],
                );
                result[lastAppendedIndex][1] = Math.max(
                    intervals[i][1],
                    result[lastAppendedIndex][1],
                );
                i++;
            } else {
                result.push(intervals[i]);
                i++;
                lastAppendedIndex++;
            }
        }

        return result;
    }
}
