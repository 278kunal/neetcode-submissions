class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    //DP
    findCheapestPrice(n, flights, src, dst, k) {
        const maxFlights = k + 1;

        const dp = Array.from(
            { length: maxFlights + 1 },
            () => new Array(n).fill(Infinity)
        );

        dp[0][src] = 0;

        for (let f = 1; f <= maxFlights; f++) {
            // Choice 1: No additional flight
            dp[f] = [...dp[f - 1]];

            for (const [from, to, price] of flights) {
                // Choice 2: Take another flight
                dp[f][to] = Math.min(
                    dp[f][to],
                    dp[f - 1][from] + price
                );
            }
        }

        const result = dp[maxFlights][dst];

        return result === Infinity ? -1 : result;
    }
}
