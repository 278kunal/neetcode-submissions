class TrieNode {
    constructor() {
        this.children = new Array(26).fill(null);
        this.endOfWord = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let curr = this.root;

        for (let c of word) {
            const index = c.charCodeAt(0) - "a".charCodeAt(0);

            if (curr.children[index] === null) {
                curr.children[index] = new TrieNode();
            }
            curr = curr.children[index];
        }
        curr.endOfWord = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word, j = 0, root = this.root) {
        let curr = root;

        for (let i = j; i < word.length; i++) {
            const c = word[i];
            if (c === ".") {
                for (let child of curr.children) {
                    if (child && this.search(word, i + 1, child)) {
                        return true;
                    }
                }
                return false;
            } else {
                const index = c.charCodeAt(0) - "a".charCodeAt(0);

                if (curr.children[index] === null) {
                    return false;
                }
                curr = curr.children[index];
            }
        }
        return curr.endOfWord;
    }
}
