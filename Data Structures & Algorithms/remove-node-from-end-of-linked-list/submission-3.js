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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        if (!head) return null;

        const length = this.getLength(head);
        
        const k = length - n + 1;

        if (k === 1) return head.next;
        
        let startCount = 1;
        let prev = null;
        let curr = head;

        while (curr && startCount !== k) {
            prev = curr;
            curr = curr.next;
            startCount++;
        }

        prev.next = curr.next;
        curr.next = null;

        return head;
    }

    getLength(head) {
        let count = 0;
        let curr = head;

        while (curr) {
            curr = curr.next;
            count++;
        }

        return count;
    }
}
