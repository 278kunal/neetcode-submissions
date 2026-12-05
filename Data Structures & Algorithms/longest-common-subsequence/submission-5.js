class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1, text2) {
        let m = text1.length,
            n = text2.length;
        const dp = Array.from({ length: m + 1 }, (_, r) =>
            Array.from({ length: n + 1 }, (_, c) => {
                if (r === 0 || c === 0) {
                    return 0;
                }
                return -1;   
            }),
        );

        return this.LCS(text1, text2, m, n, dp);
    }

    LCS(x, y, m, n, dp) {
        for (let i = 1; i < m + 1; i++) {
            for (let j = 1; j < n + 1; j++) {
                if (x[i - 1] === y[j - 1]) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = Math.max(dp[i][j - 1], dp[i - 1][j])
                }
            }
        }
        return dp[m][n];
    }
}
