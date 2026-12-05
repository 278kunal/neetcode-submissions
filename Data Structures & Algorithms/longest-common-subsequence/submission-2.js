class Solution {
    /**
     * @param {string} text1
     * @param {string} text2
     * @return {number}
     */
    longestCommonSubsequence(text1, text2) {
        let m = text1.length,
            n = text2.length;
        const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(-1));
        return this.LCS(text1, text2, m, n, dp);
    }

    LCS(x, y, m, n, dp) {
        if (m === 0 || n === 0) return 0;

        if (dp[m][n] !== -1) return dp[m][n];

        if (x[m - 1] === y[n - 1]) {
            const result =  1 + this.LCS(x, y, m - 1, n - 1, dp);
            dp[m][n] = result;
            return result;
        }

        const result = Math.max(this.LCS(x, y, m - 1, n, dp), this.LCS(x, y, m, n - 1, dp));
        dp[m][n] = result;
        return result;
    }
}
