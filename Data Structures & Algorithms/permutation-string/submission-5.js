class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const s1Map = new Map();
        let l = 0;
        let r = s1.length - 1;
        let matches = 0;

        for (const c of s1) {
            s1Map.set(c, (s1Map.get(c) || 0) + 1);
        }

        for (let i = 0; i < s1.length; i++) {
            const c = s2[i];

            if (s1Map.has(c)) {
                s1Map.set(c, s1Map.get(c) - 1);
            }
        }

        for (const value of s1Map.values()) {
            if (value === 0) matches++;
        }

        while (r < s2.length) {
            if (matches === s1Map.size) return true;

            if (r === s2.length - 1) break;

            if (s1Map.has(s2[l])) {
                if (s1Map.get(s2[l]) === 0) {
                    matches--;
                }

                s1Map.set(s2[l], s1Map.get(s2[l]) + 1);

                if (s1Map.get(s2[l]) === 0) {
                    matches++;
                }
            }

            l++;
            r++;

            if (s1Map.has(s2[r])) {
                if (s1Map.get(s2[r]) === 0) {
                    matches--;
                }

                s1Map.set(s2[r], s1Map.get(s2[r]) - 1);

                if (s1Map.get(s2[r]) === 0) {
                    matches++;
                }
            }
        }

        return false;
    }
}
