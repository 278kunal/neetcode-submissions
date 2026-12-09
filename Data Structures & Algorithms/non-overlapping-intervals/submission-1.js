class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals) {
        intervals.sort((a, b) => a[1] - b[1]);
        let result = 0, i = 0, j = 1, n = intervals.length;

        while(j < n) {
            if (intervals[j][0] < intervals[i][1]) {
                j++;
                result++;
            } else {
                i = j;
                j++;
            }
        }
        return result;
    }
}
