class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let rows = matrix.length;
        let cols = matrix[0].length;
        let left = 0;
        let right = rows * cols - 1;

        while (left <= right) {
            const mid = Math.floor((left + right) /2);

            let r = Math.floor(mid / cols);
            let c = mid % cols;

            if (target > matrix[r][c]) {
                left = mid + 1;
            } else if (target < matrix[r][c]) {
                right = mid - 1;
            } else {
                return true;
            }
        }
        return false;
    }
}
