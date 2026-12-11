class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        // Create a 2D array (m rows, n columns)
        const dp = Array.from({ length: m }, () => Array(n).fill(0));

        // Base Case: There is 1 way to reach any cell in the first row
        // (by keep moving right)
        for (let c = 0; c < n; c++) {
            dp[0][c] = 1;
        }

        // Base Case: There is 1 way to reach any cell in the first column
        // (by keep moving down)
        for (let r = 0; r < m; r++) {
            dp[r][0] = 1;
        }

        // Fill the rest of the table
        for (let r = 1; r < m; r++) {
            for (let c = 1; c < n; c++) {
                // The ways to reach this cell = ways from top + ways from left
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1];
            }
        }

        // The answer is in the bottom-right cell
        return dp[m - 1][n - 1];
    }
}