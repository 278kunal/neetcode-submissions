class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const n = edges.length;

        const parent = Array.from({ length: n + 1 }, (_, i) => i);
        const size = new Array(n + 1).fill(1);

        function find(node) {
            if (parent[node] === node) {
                return node;
            }

            parent[node] = find(parent[node]);

            return parent[node];
        }

        function union(a, b) {
            const rootA = find(a);
            const rootB = find(b);

            if (rootA === rootB) {
                return false;
            }

            if (size[rootA] < size[rootB]) {
                parent[rootA] = rootB;
                size[rootB] = size[rootB] + size[rootA];
            } else {
                parent[rootB] = rootA;
                size[rootA] = size[rootA] + size[rootA];
            }

            return true;
        }

        for (const [u, v] of edges) {
            if (!union(u, v)) {
                return [u, v];
            }
        }

        return [];
    }
}
