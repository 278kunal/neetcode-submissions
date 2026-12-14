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
     * @return {number[]}
     */
    rightSideView(root) {
        if (!root) return [];
        const result = [];
        const queue = [[0, root]];
        let head = 0;

        while (head < queue.length) {
            const [level, node] = queue[head++];
            if (node.right) {
                queue.push([level + 1, node.right]);
            }
            if (node.left) {
                queue.push([level + 1, node.left]);
            }
            if (result.length === level) {
                result.push(node.val);
            }
        }

        return result;
    }
}
