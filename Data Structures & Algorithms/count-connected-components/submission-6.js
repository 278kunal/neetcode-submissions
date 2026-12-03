class Solution {
    /**
     * @param {number} n
     * @param {number[][]} edges
     * @returns {number}
     */
    countComponents(n, edges) {
        let visited = new Set();
        let count = 0;

        const adjacencyList = this.buildGraph(n, edges);
        console.log(adjacencyList);

        for (const n of Object.keys(adjacencyList)) {
            const node = Number(n);
            if (!visited.has(node)) {
                this.dfs(node, adjacencyList, visited)
                count++;
            }
        }
        return count;
    }

    dfs(source, adjacencyList, visited) {
        visited.add(source);
        const stack = [source];

        while(stack.length) {
            const curr = stack.pop();

            for(let neigh of adjacencyList[curr]) {
                if (!visited.has(neigh)) {
                    visited.add(neigh);
                    stack.push(neigh);
                }
            }
        }
    }

    buildGraph(n, edges) {
        const graph = {};

        for (let node = 0; node < n; node++) {
            graph[node] = [];
        }

        for (const [a, b] of edges) {
            graph[a].push(b);
            graph[b].push(a);
        }

        return graph;
    }
}
