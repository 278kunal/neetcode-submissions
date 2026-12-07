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
        if (!preorder.length || !inorder.length) return null;

        const inorderMap = new Map();
        for (let i = 0; i < inorder.length; i++) {
            inorderMap.set(inorder[i], i);
        }

        return this._buildTree(
            preorder,
            inorder,
            0,
            preorder.length - 1,
            0,
            inorder.length - 1,
            inorderMap,
        );
    }

    _buildTree(preorder, inorder, preStart, preEnd, inStart, inEnd, inorderMap) {
        if (preStart > preEnd || inStart > inEnd) return null;

        let root = new TreeNode(preorder[preStart]);
        let inRoot = inorderMap.get(preorder[preStart]);
        let numsLeft = inRoot - inStart;

        root.left = this._buildTree(
            preorder,
            inorder,
            preStart + 1,
            preStart + numsLeft,
            inStart,
            inRoot - 1,
            inorderMap,
        );

        root.right = this._buildTree(
            preorder,
            inorder,
            preStart + numsLeft + 1,
            preEnd,
            inRoot + 1,
            inEnd,
            inorderMap,
        );
        return root;
    }
}
