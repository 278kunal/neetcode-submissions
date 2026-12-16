class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        const maxHeap = new MaxPriorityQueue();

        for (const s of stones) {
            maxHeap.enqueue(s);
        }

        while (maxHeap.size() > 1) {
            const s1 = maxHeap.dequeue();
            const s2 = maxHeap.dequeue();

            if (s1 > s2) {
                maxHeap.enqueue(s1 - s2);
            }
        }

        return maxHeap.size() === 1 ? maxHeap.front() : 0
    }
}
