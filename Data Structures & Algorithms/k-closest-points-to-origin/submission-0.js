class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        const minHeap = new MinPriorityQueue(entry => entry[0]);
        const result = [];

        for (const [x, y] of points) {
            const distance = Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
            minHeap.enqueue([distance, [x, y]]);
        }

        while(result.length !== k) {
            result.push(minHeap.dequeue()[1]);
        }

        return result;
    }
}
