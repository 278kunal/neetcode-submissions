class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let len = 0;
        let index = 0;

        for (let i = 0; i < s.length; i++) {
            let l = i;
            let r = i;
            while (l >= 0 && r < s.length && s[l] === s[r]) {
                if (r - l + 1 > len) {
                    len = r - l + 1;
                    index = l;
                }
                l--;
                r++;
            }
            l = i;
            r = i + 1;
            while(l >= 0 && r < s.length && s[l] === s[r]) {
                if (r - l + 1 > len) {
                    index = l;
                    len = r - l + 1;
                }
                l--;
                r++;
            }
        }

        return s.substring(index, index + len);
    }
}
