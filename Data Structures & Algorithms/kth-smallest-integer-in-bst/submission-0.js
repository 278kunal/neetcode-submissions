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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        const values = [];
        this.dfs(root, values);
        return values[k - 1];
    }

    dfs(root, values) {
        if (root.left)
            this.dfs(root.left, values);

        values.push(root.val);

        if (root.right)
            this.dfs(root.right, values);
    }
}
