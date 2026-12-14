class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let result = Infinity;
        let n = piles.length
        let maxSpeed = 0;

        for (let i = 0; i < n; i++) {
            maxSpeed = Math.max(piles[i], maxSpeed);
        }

        let left = 1;
        let right = maxSpeed;

        while (left <= right) {
            const k = Math.floor((left + right) / 2);

            const canEat = this.canEatAtRate(piles, k, h);

            if (canEat) {
                right = k - 1;
                result = Math.min(result, k);
            } else {
                left = k + 1;
            }
        }

        return result;
    }

    canEatAtRate(piles, rate, maxTime) {
        let start = 0;
        let totalTime = 0;

        while (start < piles.length) {
            totalTime = totalTime + Math.ceil(piles[start] / rate);

            if(totalTime > maxTime)
                break;

            start++;
        }

        return totalTime <= maxTime;
    }
}
