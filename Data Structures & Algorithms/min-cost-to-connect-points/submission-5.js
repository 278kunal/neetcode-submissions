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
        let nodesConnected = 0;

        while (nodesConnected < n) {

            let node = -1;
            let cheapestCost = Infinity;

            for (let i = 0; i < n; i++) {
                if (visited[i])
                    continue;

                if (minCost[i] < cheapestCost) {
                    cheapestCost = minCost[i];
                    node = i;
                }
            }

            visited[node] = true;
            totalCost += cheapestCost;
            nodesConnected++;

            const [x1, y1] = points[node];

            for (let i = 0; i < n; i++) {
                if (visited[i])
                    continue;

                const [x2, y2] = points[i];

                const distance =
                    Math.abs(x1 - x2) +
                    Math.abs(y1 - y2);

                minCost[i] = Math.min(minCost[i], distance);
            }
        }

        return totalCost;
    }
}