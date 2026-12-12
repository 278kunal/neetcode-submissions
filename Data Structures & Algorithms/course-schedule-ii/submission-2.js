class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const graph = Array.from({ length: numCourses }, () => []);

        const indegree = new Array(numCourses).fill(0);

        for (const [course, prerequisite] of prerequisites) {
            graph[prerequisite].push(course);
            indegree[course]++;
        }

        const queue = [];
        let head = 0;
        const result = [];

        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }

        while (head < queue.length) {
            const node = queue[head++];

            result.push(node);

            for (const neigh of graph[node]) {
                indegree[neigh]--;

                if (indegree[neigh] === 0) {
                    queue.push(neigh);
                }
            }
        }

        return result.length === numCourses ? result : [];
    }
}
