class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number}
     */
    findKthLargest(nums, k) {
        const maxHeap = new MaxPriorityQueue();
        let count = 1;

        for(const n of nums) {
            maxHeap.enqueue(n);
        }

        while(count < k) {
            maxHeap.dequeue();
            count++;
        }

        return maxHeap.front();
    }
}
