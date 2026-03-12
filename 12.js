function mergeSortDescending(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const mid = Math.floor(arr.length / 2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    return merge(mergeSortDescending(left), mergeSortDescending(right));
}

function merge(left, right) {
    const result = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] > right[j]) {
            result.push(left[i]);
            i++;
        } else {
            result.push(right[j]);
            j++;
        }
    }

    return result.concat(left.slice(i)).concat(right.slice(j));
}

const array = [3, 6, 8, 10, 1, 2, 1, 4, 5, 9, 7];
console.log("Исходный массив:", array);

const sortedArray = mergeSortDescending(array);
console.log("Отсортированный массив по убыванию (Merge Sort):", sortedArray);