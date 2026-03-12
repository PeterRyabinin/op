function binarySearchFirstIndex(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);

        if (arr[mid] === target) {
            result = mid;
            right = mid - 1;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return result;
}

const sortedArray = [1, 2, 3, 3, 3, 4, 5, 6, 7, 8, 9];
console.log("Отсортированный массив:", sortedArray);

const target = 3;
const firstIndex = binarySearchFirstIndex(sortedArray, target);

if (firstIndex !== -1) {
    console.log(`Первый индекс элемента ${target}:`, firstIndex);
} else {
    console.log(`Элемент ${target} не найден в массиве`);
}