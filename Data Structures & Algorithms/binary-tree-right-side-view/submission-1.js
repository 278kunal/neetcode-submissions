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
        const levelMap = new Map();
        const result = [];
        const queue = [[0, root]];
        levelMap.set(0, [root]);
        let head = 0;

        while (head < queue.length) {
            const [level, node] = queue[head++];
            if (node.right) {
                queue.push([level + 1, node.right]);
                if (levelMap.has(level + 1)) {
                    levelMap.get(level + 1).push(node.right);
                } else {
                    levelMap.set(level + 1, [node.right]);
                }
            }
            if (node.left) {
                queue.push([level + 1, node.left]);
                if (levelMap.has(level + 1)) {
                    levelMap.get(level + 1).push(node.left);
                } else {
                    levelMap.set(level + 1, [node.left]);
                }
            }
        }

        for (const [_, value] of levelMap) {
            result.push(value[0].val);
        }

        return result;
    }
}
