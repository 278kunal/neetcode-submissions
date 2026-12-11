class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {
        let maxArea = 0;
        let visited = new Set();

        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[0].length; c++) {
                if (!visited.has(`${r},${c}`) && grid[r][c] !== 0) {
                    maxArea = Math.max(maxArea, this.findArea(grid, r, c, visited));
                }
            }
        }

        return maxArea;
    }

    findArea(grid, row, col, visited) {
        const rowInBounds = 0 <= row && row < grid.length;
        const colInBounds = 0 <= col && col < grid[0].length;

        if (!rowInBounds || !colInBounds) return 0;

        if (visited.has(`${row},${col}`)) return 0;

        if (grid[row][col] === 0) return 0;

        visited.add(`${row},${col}`);

        return (
            1 +
            this.findArea(grid, row + 1, col, visited) +
            this.findArea(grid, row - 1, col, visited) +
            this.findArea(grid, row, col - 1, visited) +
            this.findArea(grid, row, col + 1, visited)
        );
    }
}
