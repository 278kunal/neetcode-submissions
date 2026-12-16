class Solution {
    /**
     * @param {character[]} tasks
     * @param {number} n
     * @return {number}
     */
    leastInterval(tasks, n) {
        const counts = new Array(26).fill(0);
        const queue = [];
        const maxHeap = new MaxPriorityQueue();
        let head = 0;

        for (let i = 0; i < tasks.length; i++) {
            const index =  tasks[i].charCodeAt(0) - 'A'.charCodeAt(0);
            counts[index]++;
        }

        for (let i = 0; i < 26; i++) {
            if (counts[i] > 0)
                maxHeap.enqueue(counts[i]);
        }

        let time = 0;

        while(maxHeap.size() > 0 || head < queue.length) {
            time++;

            if (maxHeap.size() > 0) {
                let count = maxHeap.dequeue() - 1;
                if (count !== 0) {
                    queue.push([count, time + n]);
                }
            }

            if (head < queue.length && queue[head][1] === time) {
                maxHeap.enqueue(queue[head++][0]);
            }
        }
        return time;
    }
}
