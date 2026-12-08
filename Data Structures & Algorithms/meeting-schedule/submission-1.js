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
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
        if (!intervals.length) return true;
        if (intervals.length === 1) return true;

        intervals.sort((a, b) => a.start - b.start);

        let start = 0;
        let end = 1;

        while (end <= intervals.length - 1) {
            const aEnd = intervals[start].end;
            const bStart = intervals[end].start;
            if (aEnd > bStart) {
                return false;
            }
            start++;
            end++;
        }
        return true;
    }
}
