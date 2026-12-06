class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n) {
        const binary = (n >>> 0).toString(2);

        let ones = 0;

        for (let i = 0; i < binary.length; i++) {
            if (binary[i] === '1')
                ones++;
        } 
        return ones;
    }
}
