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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        const inorderIndex = new Map();
        for (let i = 0; i < inorder.length; i++) {
            inorderIndex.set(inorder[i], i);
        }

        let nextRoot = 0;

        function build(left, right) {
            if (left > right) return null;

            const value = preorder[nextRoot];
            nextRoot++;

            const root = new TreeNode(value) ;
            const mid = inorderIndex.get(value);

            root.left = build(left, mid - 1);
            root.right = build(mid + 1, right);

            return root;
        }

        return build(0, inorder.length - 1);
    }
}
