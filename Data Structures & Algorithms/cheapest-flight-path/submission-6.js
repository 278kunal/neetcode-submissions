class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    //Modified Dijkstra
    findCheapestPrice(n, flights, src, dst, k) {
        const graph = Array.from(
            { length: n },
            () => []
        );

        for (const [from, to, price] of flights) {
            graph[from].push([to, price]);
        }

        const maxFlights = k + 1;

        const distance = Array.from(
            { length: n },
            () => new Array(maxFlights + 1).fill(Infinity)
        );

        distance[src][0] = 0;

        const minHeap = new MinPriorityQueue(
            (item) => item[0]
        );

        // [cost, node, flightsUsed]
        minHeap.enqueue([0, src, 0]);

        while (!minHeap.isEmpty()) {
            const [cost, node, flightsUsed] =
                minHeap.dequeue();

            // Ignore outdated entries
            if (cost > distance[node][flightsUsed])
                continue;

            // Cheapest valid path found
            if (node === dst)
                return cost;

            // Cannot take any more flights
            if (flightsUsed === maxFlights)
                continue;

            for (const [next, price] of graph[node]) {
                const newCost = cost + price;
                const nextFlights = flightsUsed + 1;

                if (newCost < distance[next][nextFlights]) {
                    distance[next][nextFlights] = newCost;

                    minHeap.enqueue([
                        newCost,
                        next,
                        nextFlights
                    ]);
                }
            }
        }

        return -1;
    }
}
