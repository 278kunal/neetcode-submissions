class PrefixTree {
    constructor() {
        this.children = new Array(26).fill(null);
        this.isEndOfWord = false;
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let curr = this;

        for (let c of word) {
            let index = c.charCodeAt(0) - "a".charCodeAt(0);
            if (curr.children[index] === null) {
                let newNode = new PrefixTree();
                curr.children[index] = newNode;
            }
            curr = curr.children[index];
        }
        curr.isEndOfWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let curr = this;

        for (let c of word) {
            let index = c.charCodeAt(0) - "a".charCodeAt(0);
            if (curr.children[index] === null) {
                return false;
            }
            curr = curr.children[index];
        }

        return curr.isEndOfWord;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let curr = this;

        for (const c of prefix) {
            const index = c.charCodeAt(0) - "a".charCodeAt(0);

            if (curr.children[index] === null) {
                return false;
            }

            curr = curr.children[index];
        }

        return true;
    }
}
