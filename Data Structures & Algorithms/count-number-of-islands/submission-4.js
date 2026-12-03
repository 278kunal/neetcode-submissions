class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {
        let visited = new Set();
        let count = 0;

        for (let r = 0; r < grid.length; r++) {
            for (let c = 0; c < grid[0].length; c++) {
                if (this.explore(grid, r, c, visited)) {
                    count++;
                }
            }
        }
        return count;
    }

    explore(grid, row, col, visited) {
        const rowInBounds = 0 <= row  && row < grid.length;
        const colInBounds = 0 <= col && col < grid[0].length;
        const pos = `${row},${col}`;

        if (!rowInBounds || !colInBounds)
            return false;
        
        if (grid[row][col] === "0")
            return false;
        
        if (visited.has(pos))
            return false;
        
        visited.add(pos);

        this.explore(grid, row - 1, col, visited);
        this.explore(grid, row + 1, col, visited);
        this.explore(grid, row, col - 1, visited);
        this.explore(grid, row, col + 1, visited);

        return true;
    }
}
