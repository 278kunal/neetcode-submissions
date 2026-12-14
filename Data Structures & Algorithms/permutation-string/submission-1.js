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

        for (const c of s1) {
            s1Map.set(c, (s1Map.get(c) || 0) + 1);
        }

        for (let i = 0; i < s1.length; i++) {
            const c = s2[i];
            if (s1Map.has(c)) {
                s1Map.set(c, (s1Map.get(c) || 0) - 1);
            }
        }

        while (r < s2.length) {
            if (this.isAllZero(s1Map)) {
                return true;
            }

            if (r === s2.length - 1) break;

            if (s1Map.has(s2[l])) {
                s1Map.set(s2[l], s1Map.get(s2[l]) + 1);
            }
            
            l++;
            r++;

            if (s1Map.has(s2[r])) {
                s1Map.set(s2[r], s1Map.get(s2[r]) - 1);
            }
        }

        return false;
    }

    isAllZero(map) {
        let isZero = true;

        for (const [_, value] of map) {
            if (value !== 0) {
                isZero = false;
                break;
            }
        }

        return isZero;
    }
}
