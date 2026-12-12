class Solution {
    /**
     * @param {character[][]} board
     * @return {void} Do not return anything, modify board in-place instead.
     */
    solve(board) {
        const edgeRegionSet = new Set();
        const queue = [];
        let head = 0;
        let rowCount = board.length;
        let colCount = board[0].length;

        for (let r = 0; r < rowCount; r++) {
            for (let c = 0; c < colCount; c++) {
                if (r > 0 && r < rowCount - 1) {
                    if (board[r][c] === "O" && (c === 0 || c === colCount - 1)) {
                        queue.push([r, c]);
                    }
                } else {
                    if (board[r][c] === "O") {
                        queue.push([r, c]);
                    }
                }
            }
        }

        while(head < queue.length) {
            const [r, c] = queue[head++];
            edgeRegionSet.add(`${r},${c}`);

            const neighbours = [
                [r + 1, c],
                [r - 1, c],
                [r, c + 1],
                [r, c - 1],
            ]

            for (let [nr, nc] of neighbours) {
                const nrInBounds = 0 <= nr && nr < rowCount;
                const ncInBounds = 0 <= nc && nc < colCount;

                if (!nrInBounds || !ncInBounds) continue;

                if (edgeRegionSet.has(`${nr},${nc}`)) continue;

                if (board[nr][nc] === "X") continue;

                edgeRegionSet.add(`${nr},${nc}`);
                queue.push([nr, nc]);
            }
        }

        for (let r = 0; r < rowCount; r++) {
            for (let c = 0; c < colCount;c++) {
                if (board[r][c] === "O" && !edgeRegionSet.has(`${r},${c}`)) {
                    board[r][c] = "X"
                }
            }
        }
    }
}
