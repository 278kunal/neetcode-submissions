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
    maxDepth(root) {
        if (!root) return 0;

        const leftHeight = this.maxDepth(root.left);
        const rightHeight = this.maxDepth(root.right);

        return 1 + Math.max(leftHeight, rightHeight);
    }
}
