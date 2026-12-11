class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        const dp = Array.from({ length: m }, () => Array(n).fill(-1));
        return this.explore(0, 0, m, n, dp);
    }

    explore(r, c, m, n, dp) {
        if (r >= m || c >= n) return 0;

        if (r === m - 1 && c === n - 1) return 1;

        if (dp[r][c] !== -1) return dp[r][c];

        dp[r][c] = this.explore(r + 1, c, m, n, dp) + this.explore(r, c + 1, m, n, dp);
        return dp[r][c];
    }
}
