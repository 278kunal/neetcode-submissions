class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const result = [];

        this.generateParenthesisStrings(n, n, result, "");

        return result;
    }

    generateParenthesisStrings(open, close, result, str) {
        if (open === 0 && close === 0) {
            result.push(str);
            return;
        }

        if (open === close) {
            this.generateParenthesisStrings(open - 1, close, result, str + "(");
        } else if (open === 0 && close !== 0) {
            this.generateParenthesisStrings(open, close - 1, result, str + ")");
        } else if (open !== 0 && close === 0) {
            this.generateParenthesisStrings(open - 1, close, result, str + "(");
        } else {
            this.generateParenthesisStrings(open, close - 1, result, str + ")");
            this.generateParenthesisStrings(open - 1, close, result, str + "(");
        }
    }
}
