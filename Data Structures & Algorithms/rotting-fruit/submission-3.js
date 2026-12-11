class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    orangesRotting(grid) {
        let minElapsed = 0;
        let rCount = grid.length;
        let cCount = grid[0].length;
        const countMap = new Map();
        const queue = [];
        let head = 0;

        for (let r = 0; r < rCount; r++) {
            for (let c = 0; c < cCount; c++) {
                if (grid[r][c] === 2) {
                    queue.push([r, c, 0]);
                }
                countMap.set(grid[r][c], (countMap.get(grid[r][c]) || 0) + 1)
            }
        }

        if (!countMap.get(1)) return 0;

        while (head < queue.length && countMap.get(1)) {
            const [r, c, m] = queue[head++];

            const neighbours = [
                [r + 1, c],
                [r - 1, c],
                [r, c + 1],
                [r, c - 1],
            ];

            for (let [nr, nc] of neighbours) {
                const nrInbounds = 0 <= nr && nr < rCount;
                const ncInbounds = 0 <= nc && nc < cCount;

                if (!nrInbounds || !ncInbounds) continue;

                if (grid[nr][nc] === 0 || grid[nr][nc] === 2) continue;

                countMap.set(grid[nr][nc], countMap.get(grid[nr][nc]) - 1);
                grid[nr][nc] = grid[nr][nc] + 1;
                queue.push([nr, nc, m + 1]);
                minElapsed = Math.max(minElapsed, m + 1);
            }
        }

        for (let r = 0; r < rCount; r++) {
            for (let c = 0; c < cCount; c++) {
                if (grid[r][c] === 1) {
                    minElapsed = 0;
                }
            }
        }
        console.log(countMap);
        return minElapsed === 0 ? - 1 : minElapsed;
    }
}
