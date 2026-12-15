class MinStack {
    constructor() {
        this.stack = new Array(30000);
        this.minStack = new Array(3000);
        this.topIndex = -1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.topIndex++;
        this.stack[this.topIndex] = val;
        
        if (this.topIndex === 0) {
            this.minStack[this.topIndex] = val;
        } else {
            if (val < this.minStack[this.topIndex - 1]) {
                this.minStack[this.topIndex] = val;
            } else {
                this.minStack[this.topIndex] = this.minStack[this.topIndex - 1];
            }
        }
    }

    /**
     * @return {void}
     */
    pop() {
        this.topIndex--;
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack[this.topIndex];
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.minStack[this.topIndex];
    }
}
