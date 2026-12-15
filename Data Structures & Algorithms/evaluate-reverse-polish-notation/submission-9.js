class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        const stack = [];
        const operators = ["+", "-", "*", "/"];

        for (let i = 0; i < tokens.length; i++) {
            const c = tokens[i];
            if (operators.includes(c)) {
                let result = null;
                const op1 = stack.pop();
                const op2 = stack.pop();
                switch (c) {
                    case "+": {
                        result = op2 + op1;
                        break;
                    }
                    case "-": {
                        result = op2 - op1;
                        break;
                    }
                    case "*": {
                        result = op2 * op1;
                        break;
                    }
                    case "/": {
                        result = Math.trunc(op2 / op1);
                        break;
                    }
                }
                stack.push(result);
            } else {
                stack.push(Number(c));
            }
        }

        return stack.pop();
    }
}
