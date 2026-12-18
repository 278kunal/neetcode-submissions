class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        const n = s.length;

        return this.noOfWays(s, n);
    }

    noOfWays(s, n) {
        let next1 = 1,
            next2 = 0,
            curr = 0;

        for (let i = n - 1; i >= 0; i--) {
            curr = 0;
            if (s[i] !== "0") {
                curr = next1;
                const num = Number(s.substring(i, i + 2));
                if (num >= 10 && num <= 26) {
                    curr = curr + next2;
                }
            }
            next2 = next1;
            next1 = curr;
        }
        return next1;
    }
}
