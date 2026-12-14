class TimeMap {
    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key, value, timestamp) {
        this.keyStore.set(`${key}-${timestamp}`, value);
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key, timestamp) {
        const path = `${key}-${timestamp}`;
        if (this.keyStore.has(path)) {
            return this.keyStore.get(path);
        } else {
            let k = timestamp;
            let kPath = `${key}-${k}`;

            while(k >= 0 && !this.keyStore.has(kPath)) {
                k--;
                kPath = `${key}-${k}`;
            } 

            return this.keyStore.get(kPath) || "";
        }
    }
}
