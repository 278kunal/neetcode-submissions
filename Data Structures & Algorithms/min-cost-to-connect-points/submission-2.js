class Solution {
    /**
     * @param {number[][]} points
     * @return {number}
     */
    minCostConnectPoints(points) {
        const n = points.length;
        const edges = [];

        for (let i = 0; i < n; i++) {
            for (let j = i + 1; j < n; j++) {
                const [x1, y1] = points[i];
                const [x2, y2] = points[j];

                const cost =
                    Math.abs(x1 - x2) +
                    Math.abs(y1 - y2);

                edges.push([cost, i, j]);
            }
        }

        edges.sort((a, b) => a[0] - b[0]);

        const parent = Array.from(
            { length: n },
            (_, i) => i
        );

        const size = new Array(n).fill(1);

        function find(x) {
            if (parent[x] !== x) {
                parent[x] = find(parent[x]);
            }

            return parent[x];
        }

        function union(a, b) {
            let rootA = find(a);
            let rootB = find(b);

            if (rootA === rootB)
                return false;

            if (size[rootA] < size[rootB]) {
                [rootA, rootB] = [rootB, rootA];
            }

            parent[rootB] = rootA;
            size[rootA] += size[rootB];

            return true;
        }

        let totalCost = 0;
        let edgesUsed = 0;

        for (const [cost, u, v] of edges) {
            if (!union(u, v))
                continue;

            totalCost += cost;
            edgesUsed++;

            if (edgesUsed === n - 1)
                break;
        }

        return totalCost;
    }
}