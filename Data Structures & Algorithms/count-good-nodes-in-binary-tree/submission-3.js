/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    goodNodes(root) {
        let result = 0;
        let maxValueSoFar = root.val;

        function dfs(node, maxValueInPath) {
            if (!node) return;

            if (node.val >= maxValueInPath) {
                result++;
            }

            const maxValue = Math.max(maxValueInPath, node.val);

            dfs(node.left, maxValue);
            dfs(node.right, maxValue);
        }

        dfs(root, maxValueSoFar);

        return result;
    }
}
