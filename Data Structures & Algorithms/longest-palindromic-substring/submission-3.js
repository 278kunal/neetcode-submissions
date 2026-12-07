class Solution {
    longestPalindrome(s) {
        if (s.length <= 1) return s;

        const n = s.length;
        const reversed = s.split("").reverse().join("");
        const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));

        const [bestRow, bestCol] = this.longestCommonSubStr(s, reversed, n, n, dp);
        const maxLen = dp[bestRow][bestCol];

        console.log(dp, bestRow, bestCol);
        // Try the longest possible length first, then shorter lengths.
        for (let len = maxLen; len >= 1; len--) {
            for (let start = 0; start + len <= n; start++) {
                const row = start + len;
                const col = n - start;

                if (dp[row][col] >= len) {
                    return s.slice(start, start + len);
                }
            }
        }

        return "";
    }

    longestCommonSubStr(x, y, m, n, dp) {
        let maxLen = 0;
        let bestRow = 0;
        let bestCol = 0;

        for (let i = 1; i <= m; i++) {
            for (let j = 1; j <= n; j++) {
                if (x[i - 1] === y[j - 1]) {
                    dp[i][j] = 1 + dp[i - 1][j - 1];
                } else {
                    dp[i][j] = 0;
                }

                if (dp[i][j] > maxLen) {
                    maxLen = dp[i][j];
                    bestRow = i;
                    bestCol = j;
                }
            }
        }

        return [bestRow, bestCol];
    }
}