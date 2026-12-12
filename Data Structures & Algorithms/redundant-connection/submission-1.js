class Solution {
    /**
     * @param {number[][]} edges
     * @return {number[]}
     */
    findRedundantConnection(edges) {
        const n = edges.length;

        const graph = Array.from({length: n + 1}, () => []);
        const degree = new Array(n + 1).fill(0);

        for (const [u, v] of edges) {
            graph[u].push(v);
            graph[v].push(u);
            degree[u]++;
            degree[v]++;
        }

        const queue = [];
        let head = 0;

        for (let i = 1; i <= n; i++) {
            if (degree[i] === 1) {
                queue.push(i);
            }
        }

        while(head < queue.length) {
            const node = queue[head++];

            degree[node] = 0;

            for (const neigh of graph[node]) {
                if (degree[neigh] === 0) continue

                degree[neigh]--;

                if (degree[neigh] === 1) {
                    queue.push(neigh);
                }
            }
        }

        for (let i = edges.length - 1; i >= 0; i--) {
            const [u, v] = edges[i];

            if (degree[u] > 0 && degree[v] > 0) {
                return [u, v];
            }
        }

        return [];
    }
}
