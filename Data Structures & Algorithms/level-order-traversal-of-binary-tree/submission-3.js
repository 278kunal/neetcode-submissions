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
     * @return {number[][]}
     */
    levelOrder(root) {
        if (!root) return [];

        if (!root.left && !root.right) return [[root.val]];

        const result = [];

        const queue = [{ node: root, level: 0 }];
        let head = 0;

        while (head < queue.length) {
            const { node, level } = queue[head++];

            if (Array.isArray(result[level])) {
                result[level].push(node.val);
            } else {
                result[level] = [node.val];
            }

            if (node.left) {
                queue.push({ node: node.left, level: level + 1 });
            }

            if (node.right) {
                queue.push({ node: node.right, level: level + 1 });
            }
        }

        return result;
    }
}
