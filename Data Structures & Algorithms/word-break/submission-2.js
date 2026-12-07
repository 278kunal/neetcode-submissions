class Solution {
    wordBreak(s, wordDict) {
        const dict = new Set(wordDict);
        const n = s.length;
        const dp = Array.from({ length: n + 1 }, () => Array(n + 1).fill(null));
        return this.pick(s, n, dict, "", dp);
    }

    pick(source, len, dict, current, dp) {
        if (len === 0) {
            return current === "" || dict.has(current);
        }

        let k = current.length;

        if (dp[len][k] !== null)
            return dp[len][k];

        let result = false;

        // Choice 1: Accept this word and start a fresh word on its left.
        if (current !== "" && dict.has(current)) {
            result = this.pick(source, len, dict, "", dp);
        }

        // Choice 2: Extend the current word by one character.
        if (!result) {
            result = this.pick(source, len - 1, dict, source[len - 1] + current, dp);
        }
        dp[len][k] = result;
        return result;
    }
}
