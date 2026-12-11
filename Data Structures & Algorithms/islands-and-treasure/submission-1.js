class Solution {
    /**
     * @param {number[][]} grid
     */
    islandsAndTreasure(grid) {
        const INF = 2147483647;
        const rows = grid.length;
        const cols = grid[0].length;
        const queue = [];
        let head = 0;

        for (let r = 0; r < rows; r++) {
            for(let c = 0; c < cols; c++) {
                if (grid[r][c] === 0) {
                    queue.push([r,c]);
                }
            }
        }

        while(head < queue.length) {
            const [r, c] = queue[head++];

            const neighbours = [
                [r + 1, c],
                [r - 1, c],
                [r, c + 1],
                [r, c - 1],
            ]

            for (let [nr, nc] of neighbours) {
                const nrInBounds = 0 <= nr && nr < rows;
                const ncInBounds = 0 <= nc && nc < cols;

                if (!nrInBounds || !ncInBounds) continue;

                if (grid[nr][nc] !== INF) continue;

                grid[nr][nc] = grid[r][c] + 1;
                queue.push([nr, nc]);
            }
        }
    }
}
