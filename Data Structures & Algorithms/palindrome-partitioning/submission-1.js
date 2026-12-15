class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s) {
        const result = [];

        this.generatePalindromePartitions(s, 0, result, []);

        return result;
    }

    generatePalindromePartitions(str, start, result, partition) {
        if (start === str.length) {
            result.push([...partition]);
            return;
        }

        for (let i = start; i < str.length; i++) {
            const substring = str.slice(start, i + 1);
            if (this.isPalindrome(substring, 0, substring.length - 1)) {
                partition.push(substring);
                this.generatePalindromePartitions(str, i + 1, result, partition);
                partition.pop();
            }
        }
    }

    isPalindrome(str, left, right) {
        while (left < right) {
            if (str[left] !== str[right]) return false;

            left++;
            right--;
        }

        return true;
    }
}
