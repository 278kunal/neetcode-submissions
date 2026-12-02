class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n, dp = new Map()) {
        if (n === 0 || n === 1)
            return 1;
        
        if (dp.has(n))
            return dp.get(n);
        
        const result =  this.climbStairs(n - 1, dp) + this.climbStairs(n - 2, dp);
        dp.set(n, result);
        return result;
    }
}
