class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        const n = s.length;
        const dp = Array(n + 2).fill(0);
        dp[n] = 1;

        return this.noOfWays(s, n, dp);
    }

    noOfWays(s, n, dp) {
        for (let i = n - 1; i >= 0; i--) {
            if (s[i] === "0") continue;
            
            dp[i] = dp[i + 1];
            const num = Number(s.substring(i, i + 2));
            if (num >= 10 && num <= 26) {
                dp[i] = dp[i] + dp[i + 2];
            }
        }
        return dp[0];
    }
}
