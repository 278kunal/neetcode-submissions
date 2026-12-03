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
     * @param {TreeNode} subRoot
     * @return {boolean}
     */
    isSubtree(root, subRoot) {
        //if (!subRoot) return true;
        if (!root) return false;

        if (this.isSameTree(root, subRoot)) {
            return true;
        } else {
            return this.isSubtree(root.left, subRoot) || this.isSubtree(root.right, subRoot);
        }
    }

    isSameTree(p, q) {
        if ((!p && q) || (p && !q)) return false;

        if (!p && !q) return true;

        if (
            p.val === q.val &&
            this.isSameTree(p.left, q.left) &&
            this.isSameTree(p.right, q.right)
        ) {
            return true;
        } else {
            return false;
        }
    }
}
