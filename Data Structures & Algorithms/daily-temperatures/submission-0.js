class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        const n = temperatures.length;
        let index = n - 1;
        const result = Array(n).fill(0);
        const stack = [];

        while (index >= 0) {
            while (stack.length && temperatures[index] >= temperatures[stack.at(-1)]) {
                stack.pop();
            }

            if (stack.length) {
                result[index] = stack.at(-1) - index;
            }

            stack.push(index);
            index--;
        }

        return result;
    }
}
