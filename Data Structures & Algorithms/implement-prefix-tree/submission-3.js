class TreeNode {
    constructor() {
        this.children = new Array(26).fill(null);
        this.endOfWord = false;
    }
}
class PrefixTree {
    constructor() {
        this.root = new TreeNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let curr = this.root;

        for (let c of word) {
            const index = c.charCodeAt(0) - "a".charCodeAt(0);

            if (curr.children[index] === null) {
                curr.children[index] = new TreeNode();
            }
            curr = curr.children[index];
        }
        curr.endOfWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let curr = this.root;

        for (let c of word) {
            const index = c.charCodeAt(0) - "a".charCodeAt(0);

            if (curr.children[index] === null) {
                return false;
            }
            curr = curr.children[index];
        }
        return curr.endOfWord;
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let curr = this.root;

        for(let c of prefix) {
            const index = c.charCodeAt(0) - "a".charCodeAt(0);

            if (curr.children[index] === null) {
                return false;
            }
            curr = curr.children[index];
        }
        return true;
    }
}
