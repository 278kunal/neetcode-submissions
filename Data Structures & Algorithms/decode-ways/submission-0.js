class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        return this.decode(s, 0); 
    }

    decode(s, i, dp = new Map()) {
        if (i === s.length)
            return 1;
        
        if (s[i] === "0")
            return 0;

        if (dp.has(i))
            return dp.get(i);

        //Take one digit
        let ways = this.decode(s, i + 1, dp);

        if (i + 1 < s.length) {
            const twoDigits = Number(s.slice(i, i + 2));

            if (twoDigits >= 10 && twoDigits <= 26) {
                ways = ways + this.decode(s, i + 2, dp);
            }
        }

        dp.set(i, ways);
        return ways;
    }
}
