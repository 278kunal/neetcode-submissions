class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {boolean}
     */
    validTree(n, edges) {
        const visited = new Set();
        const graph = this.buildGraph(n, edges);

        if (this.hasCycle(graph, 0, -1, visited)) {
            return false;
        }

        return visited.size === n;
    }

    hasCycle(graph, src, parent, visited) {
        visited.add(src);
        for (const neigh of graph[src]) {
            if (neigh === parent) continue;

            if (visited.has(neigh)) return true;

            if (this.hasCycle(graph, neigh, src, visited)) {
                return true;
            }
        }
        return false;
    }

    buildGraph(n, edges) {
        const graph = {};

        for (let i = 0; i < n; i++) {
            graph[i] = [];
        }

        for (const [a, b] of edges) {
            graph[a].push(b);
            graph[b].push(a);
        }

        return graph;
    }
}
