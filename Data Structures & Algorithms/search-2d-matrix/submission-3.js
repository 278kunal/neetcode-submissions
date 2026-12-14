class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let rowToSearchIndex = -1;
        let r = matrix.length;
        let c = matrix[0].length;
        let left = 0;
        let right = r;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);

            if (matrix[mid] && target < matrix[mid][0] && target < matrix[mid][c - 1]) {
                right = mid - 1;
            } else if (matrix[mid] && target > matrix[mid][0] && target > matrix[mid][c - 1]) {
                left = mid + 1;
            } else {
                rowToSearchIndex = mid;
                break;
            }
        }

        if (!matrix[rowToSearchIndex])
            return false;

        const row = matrix[rowToSearchIndex];
        left = 0;
        right = row.length;

        while (left <= right) {
            const mid = Math.floor((left + right) / 2);

            if (target < row[mid]) {
                right = mid - 1;
            } else if (target > row[mid]) {
                left = mid + 1;
            } else if (target === row[mid]) {
                return true;
            }
        }

        return false;
    }
}
