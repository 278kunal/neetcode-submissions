class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const visited = new Set();
        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board[0].length; c++) {
                if (this.explore(board, word, r, c, 0, visited)) {
                    return true;
                }
            }
        }
        return false;
    }

    explore(board, word, r, c, wordIndex, visited) {
        if (wordIndex === word.length) {
            return true;
        }
        const rowInBounds = 0 <= r && r < board.length;
        const colInBounds = 0 <= c && c < board[0].length;

        if (
            !rowInBounds ||
            !colInBounds ||
            board[r][c] !== word[wordIndex] ||
            visited.has(`${r},${c}`)
        ) {
            return false;
        }

        visited.add(`${r},${c}`);

        const result =
            this.explore(board, word, r + 1, c, wordIndex + 1, visited) ||
            this.explore(board, word, r - 1, c, wordIndex + 1, visited) ||
            this.explore(board, word, r, c - 1, wordIndex + 1, visited) ||
            this.explore(board, word, r, c + 1, wordIndex + 1, visited);

        visited.delete(`${r},${c}`);

        return result;
    }
}
