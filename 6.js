function quickSortAscending(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[0];
    const left = [];
    const right = [];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickSortAscending(left), pivot, ...quickSortAscending(right)];
}

function findMedian(sortedArr) {
    const length = sortedArr.length;
    const mid = Math.floor(length / 2);
    
    if (length % 2 === 0) {
        return (sortedArr[mid - 1] + sortedArr[mid]) / 2;
    } else {
        return sortedArr[mid];
    }
}

const array = [3, 6, 8, 10, 1, 2, 1, 4, 5, 9, 7, -5, 0, 12];
console.log("Исходный массив:", array);

const sortedArray = quickSortAscending(array);
console.log("Отсортированный массив (по возрастанию):", sortedArray);

const median = findMedian(sortedArray);
console.log("Медиана:", median);