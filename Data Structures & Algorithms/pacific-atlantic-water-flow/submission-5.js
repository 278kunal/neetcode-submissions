class Solution {
    /**
     * @param {number[][]} heights
     * @return {number[][]}
     */
    pacificAtlantic(heights) {
        const pacificVisited = new Set();
        const atlanticVisited = new Set();
        const result = [];

        for (let r = 0; r < heights.length; r++) {
            for (let c = 0; c < heights[0].length; c++) {
                if (c === 0 || r === 0) {
                    this.dfs(heights, r, c, pacificVisited);
                }
                if (c === heights[0].length - 1 || r === heights.length - 1) {
                    this.dfs(heights, r, c, atlanticVisited);
                }
            }
        }

        console.log(pacificVisited, atlanticVisited);

        for (let r = 0; r < heights.length; r++) {
            for (let c = 0; c < heights[0].length; c++) {
                const pos = `${r},${c}`;
                if (pacificVisited.has(pos) && atlanticVisited.has(pos)) {
                    result.push([r, c]);
                }
            }
        }

        return result;
    }

    dfs(grid, row, col, visited) {
        const pos = `${row},${col}`;

        if (visited.has(pos)) return;

        const stack = [[row, col]];
        visited.add(pos);

        while(stack.length) {
            const [r, c] = stack.pop();
            const neighbours = [
                [r + 1, c],
                [r - 1, c],
                [r, c + 1],
                [r, c - 1],
            ];

            for (const [nr, nc] of neighbours) {
                const nrInBounds = 0 <= nr && nr < grid.length;
                const ncInBounds = 0 <= nc && nc < grid[0].length;
                const nPos = `${nr},${nc}`;

                if (!nrInBounds || !ncInBounds) continue;

                if (grid[nr][nc] < grid[r][c]) continue;

                if (!visited.has(nPos)) {
                    visited.add(nPos);
                    stack.push([nr, nc]);
                }
            }
        }
    }
}
