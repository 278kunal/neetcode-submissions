class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    //Bellman-Ford
    findCheapestPrice(n, flights, src, dst, k) {
        let prices = new Array(n).fill(Infinity);
        prices[src] = 0;

        const maxFlights = k + 1;
        let flightsUsed = 0;

        while (flightsUsed < maxFlights) {
            const tempPrices = [...prices];

            for (const [from, to, price] of flights) {
                // Cannot reach this airport yet
                if (prices[from] === Infinity)
                    continue;

                const newPrice = prices[from] + price;

                if (newPrice < tempPrices[to]) {
                    tempPrices[to] = newPrice;
                }
            }

            prices = tempPrices;
            flightsUsed++;
        }

        return prices[dst] === Infinity ? -1 : prices[dst];
    }
}