/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    let freq = {};

    for (let ch of s) {
        freq[ch] = (freq[ch] || 0) + 1;
    }

    let arr = Object.values(freq);

    if (arr.length <= k) {
        return 0;
    }

    arr.sort((a, b) => a - b);

    let count = 0;

    for (let i = 0; i < arr.length - k; i++) {
        count += arr[i];
    }

    return count;
};