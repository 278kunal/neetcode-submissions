class Solution {
    /**
     * @param {number[][]} times
     * @param {number} n
     * @param {number} k
     * @return {number}
     */
    networkDelayTime(times, n, k) {
        const graph = Array.from({length: n + 1}, () => []);
        const dist = Array(n + 1).fill(Infinity);
        dist[k] = 0;

        for (const [u, v, weight] of times) {
            graph[u].push([v, weight]);
        }

        const minHeap = new MinPriorityQueue(
            entry => entry[0]
        );

        minHeap.enqueue([0, k]);

        while(!minHeap.isEmpty()) {
            const [time, node] = minHeap.dequeue();

            if (time > dist[node])
                continue;
            
            for (const [neigh, weight] of graph[node]) {
                const newTime = time + weight;

                if (newTime < dist[neigh]) {
                    dist[neigh] = newTime;

                    minHeap.enqueue([
                        newTime,
                        neigh
                    ])
                }
            }
        }

        let result = 0;

        for (let i = 1; i <= n; i++) {
            if (dist[i] === Infinity)
                return -1;

            result = Math.max(result, dist[i]);
        }

        return result;
    }
}
