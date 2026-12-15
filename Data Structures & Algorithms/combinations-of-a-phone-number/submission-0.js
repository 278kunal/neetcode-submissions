class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        const digitMap = {
            2: ["a", "b", "c"],
            3: ["d", "e", "f"],
            4: ["g", "h", "i"],
            5: ["j", "k", "l"],
            6: ["m", "n", "o"],
            7: ["p", "q", "r", "s"],
            8: ["t", "u", "v"],
            9: ["w", "x", "y", "z"],
        };

        const result = [];

        this.generateCombinations(digits, digitMap, result, 0, "");

        return result;
    }

    generateCombinations(digits, map, result, start, str) {
        if (digits.length === 0) return [];
        
        if (start === digits.length) {
            result.push(str);
            return;
        }

        const digit = Number(digits[start]);
        
        for (let j = 0; j < map[digit].length; j++) {
            str = str + map[digit][j];
            this.generateCombinations(digits, map, result, start + 1, str);
            str = str.substring(0, str.length - 1);
        }
    }
}
