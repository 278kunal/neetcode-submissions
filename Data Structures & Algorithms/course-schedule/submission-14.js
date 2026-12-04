class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {boolean}
     */
    canFinish(numCourses, prerequisites) {
        const visited = new Set();
        const visiting = new Set();
        const graph = this.buildGraph(numCourses, prerequisites);
        for (let node = 0; node < numCourses; node++) {
            if (this.cycleDetect(graph, node, visited, visiting)) {
                return false;
            }
        }
        return true;
    }

    cycleDetect(graph, source, visited, visiting) {
        if (visited.has(source)) return false;

        if (visiting.has(source)) return true;

        visiting.add(source);

        for (const neigh of graph[source]) {
            if(this.cycleDetect(graph, neigh, visited, visiting)) {
                return true;
            }
        }

        visiting.delete(source);
        visited.add(source);

        return false;
    }

    buildGraph(nodes, edgeList) {
        const graph = {};
        for (let i = 0; i < nodes; i++) {
            graph[i] = [];
        }

        for (const [a, b] of edgeList) {
            graph[a].push(b);
        }
        return graph;
    }
}
