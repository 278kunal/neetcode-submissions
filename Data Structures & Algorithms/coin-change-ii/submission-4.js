class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {
        const n = coins.length;
        const dp = Array.from({ length: n + 1 }, (_, r) =>
            Array.from({ length: amount + 1 }, (_, c) => {
                if (c === 0) {
                    return 1;
                } else {
                    return 0;
                }
            }),
        );
        return this.combinations(amount, coins, n, dp);
    }

    combinations(amount, coins, n, dp) {
        for (let i = n - 1; i >= 0; i--) {
            for (let a = 1; a <= amount; a++) {
                let pick = 0;

                if (coins[i] <= a) {
                    pick = dp[i][a - coins[i]];
                }

                let notPick = dp[i + 1][a];

                dp[i][a] = pick + notPick;
            }
        }

        return dp[0][amount];
    }
}
