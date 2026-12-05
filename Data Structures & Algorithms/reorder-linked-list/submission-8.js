/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
        const nodes = [];
        let curr = head;

        while (curr) {
            nodes.push(curr);
            curr = curr.next;
        }

        let start = 0;
        let end = nodes.length - 1;
        let i = 0;
        while (start < end) {
            if (i === 0) {
                nodes[start].next = nodes[end];
                start++;
                i++;
            } else {
                nodes[end].next = nodes[start];
                end--;
                i--;
            }
        }
        nodes[start].next = null;
        return nodes[0];
    }
}
