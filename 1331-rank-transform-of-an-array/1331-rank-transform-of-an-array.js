var arrayRankTransform = function(arr) {
    let sorted = [...arr].sort((a, b) => a - b);

    let rankMap = new Map();
    let rank = 1;

    for (let i = 0; i < sorted.length; i++) {
        if (!rankMap.has(sorted[i])) {
            rankMap.set(sorted[i], rank);
            rank++;
        }
    }

    let result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(rankMap.get(arr[i]));
    }

    return result;
};