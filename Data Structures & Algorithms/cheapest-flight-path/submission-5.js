class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    //SPFA
    findCheapestPrice(n, flights, src, dst, k) {
        const graph = Array.from({ length: n }, () => []);

        for (const [from, to, price] of flights) {
            graph[from].push([to, price]);
        }

        const prices = new Array(n).fill(Infinity);
        prices[src] = 0;

        let queue = [[src, 0]];
        let flightsUsed = 0;

        while (queue.length && flightsUsed < k + 1) {
            const nextQueue = [];

            for (const [node, cost] of queue) {
                for (const [next, price] of graph[node]) {
                    const newCost = cost + price;

                    if (newCost < prices[next]) {
                        prices[next] = newCost;
                        nextQueue.push([next, newCost]);
                    }
                }
            }

            queue = nextQueue;
            flightsUsed++;
        }

        return prices[dst] === Infinity ? -1 : prices[dst];
    }
}
