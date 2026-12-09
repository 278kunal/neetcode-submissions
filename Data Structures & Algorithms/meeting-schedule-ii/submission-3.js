/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals) {
        const startIntervals = [];
        const endIntervals = [];
        let result = 0,
            count = 0,
            i = 0,
            j = 0,
            n = intervals.length;

        for (let i = 0; i < n; i++) {
            startIntervals.push(intervals[i].start);
            endIntervals.push(intervals[i].end);
        }

        startIntervals.sort((a, b) => a - b);
        endIntervals.sort((a, b) => a - b);

        while (i < n) {
            if (startIntervals[i] < endIntervals[j]) {
                count++;
                i++;
            } else {
                count--;
                j++;
            }
            result = Math.max(result, count);
        }

        return result;
    }
}
