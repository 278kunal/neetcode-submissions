class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        const n = points.length;
        const visited = new Set();

        const minHeap = new MinPriorityQueue((entry) => entry[0]);

        minHeap.enqueue([0, 0]);

        let totalCost = 0;

        while (visited.size < n) {
            const [cost, node] = minHeap.dequeue();

            if (visited.has(node)) continue;

            visited.add(node);
            totalCost += cost;

            const [x1, y1] = points[node];

            for (let next = 0; next < n; next++) {
                if (visited.has(next)) continue;

                const [x2, y2] = points[next];

                const distance = Math.abs(x1 - x2) + Math.abs(y1 - y2);

                minHeap.enqueue([distance, next]);
            }
        }

        return totalCost;
    }
}
