class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rowMap = new Map();
        const colMap = new Map();
        const boardMap = new Map();
        const ROWS = board.length;
        const COLS = board[0].length;

        for (let r = 0; r < ROWS; r++) {
            const rowKey = r;
            for (let c = 0; c < COLS; c++) {
                const value = board[r][c];

                if (value === ".") continue;

                const colKey = c;
                const boardKey = Math.floor(r / 3) * 3 + Math.floor(c / 3);
                if (boardMap.has(boardKey)) {
                    if (boardMap.get(boardKey).has(value)) {
                        return false;
                    } else {
                        boardMap.get(boardKey).add(value);
                    }
                } else {
                    boardMap.set(boardKey, new Set(value));
                }
                if (colMap.has(colKey)) {
                    if (colMap.get(colKey).has(value)) {
                        return false;
                    } else {
                        colMap.get(colKey).add(value);
                    }
                } else {
                    colMap.set(colKey, new Set(value));
                }
                if (rowMap.has(rowKey)) {
                    if (rowMap.get(rowKey).has(value)) {
                        return false;
                    } else {
                        rowMap.get(rowKey).add(value);
                    }
                } else {
                    rowMap.set(rowKey, new Set(value));
                }
            }
        }
        return true;
    }
}
