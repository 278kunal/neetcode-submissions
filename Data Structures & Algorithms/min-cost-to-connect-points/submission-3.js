class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        const n = points.length;

        const visited = new Array(n).fill(false);
        const minCost = new Array(n).fill(Infinity);

        minCost[0] = 0;

        let totalCost = 0;

        for (let count = 0; count < n; count++) {
            // 1. Find cheapest unvisited node
            let node = -1;

            for (let i = 0; i < n; i++) {
                if (!visited[i] && (node === -1 || minCost[i] < minCost[node])) {
                    node = i;
                }
            }

            // 2. Add it to our network
            visited[node] = true;
            totalCost += minCost[node];

            const [x1, y1] = points[node];

            // 3. Update costs for remaining nodes
            for (let i = 0; i < n; i++) {
                if (visited[i]) continue;

                const [x2, y2] = points[i];

                const distance = Math.abs(x1 - x2) + Math.abs(y1 - y2);

                minCost[i] = Math.min(minCost[i], distance);
            }
        }

        return totalCost;
    }
}
