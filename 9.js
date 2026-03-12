function binarySearchLastIndex(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            result = mid;
            left = mid + 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return result;
}

const sortedArray = [1, 2, 4, 4, 4, 5, 6, 7, 8, 9];
console.log("Отсортированный массив:", sortedArray);

const target = 4;
const lastIndex = binarySearchLastIndex(sortedArray, target);

if (lastIndex !== -1) {
    console.log(`Последний индекс элемента ${target}:`, lastIndex);
} else {
    console.log(`Элемент ${target} не найден в массиве`);
}