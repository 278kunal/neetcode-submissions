class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let n = height.length;

        if (n < 3) return 0;

        let result = 0;
        const prefixMax = Array(n).fill(0);
        const suffixMax = Array(n).fill(0);
        prefixMax[0] = height[0]; 
        suffixMax[n - 1] = height[n - 1];

        for (let i = 1 ; i < n; i++) {
            prefixMax[i] = Math.max(height[i], prefixMax[i - 1]);
        } 

        for (let i = n - 2; i >= 0; i--) {
            suffixMax[i] = Math.max(height[i], suffixMax[i + 1]);
        }

        for (let i = 0; i < n; i++) {
            result = result + (Math.min(prefixMax[i], suffixMax[i]) - height[i]);
        }

        return result;
    }
}
