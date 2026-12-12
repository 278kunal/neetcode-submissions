class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const visited = new Set();
        const visiting = new Set();
        const graph = this.buildGraph(numCourses, prerequisites);
        const result = [];

        for (let node = 0; node < numCourses; node++) {
            if (this.hasCycle(node, graph, visited, visiting, result)) {
                return [];
            }
        }
        return result;
    }

    hasCycle(source, graph, visited, visiting, result) {
        if (visited.has(source)) return false;

        if (visiting.has(source)) return true;

        visiting.add(source);

        for (let neigh of graph[source]) {
            if (this.hasCycle(neigh, graph, visited, visiting, result)) {
                return true;
            }
        }

        visiting.delete(source);
        visited.add(source);
        result.push(source);
    }



    buildGraph(n, edges) {
        const graph = {};
        
        for (let i = 0; i < n; i++) {
            graph[i] = [];
        }

        for (let [a, b] of edges) {
            graph[a].push(b);
        }

        return graph;
    }
}
