function findLastIndexOfFour(arr) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === 4) {
            result = mid;      // запоминаем найденный индекс
            left = mid + 1;    // ищем справа, есть ли еще 4
        } else if (arr[mid] < 4) {
            left = mid + 1;    // ищем справа
        } else {
            right = mid - 1;   // ищем слева
        }
    }
    
    return result;
}

// Примеры использования:
const array1 = [1, 2, 4, 4, 4, 5, 6, 7];
const array2 = [1, 2, 3, 5, 6, 7];
const array3 = [4, 4, 4, 4, 4];
const array4 = [];

console.log(findLastIndexOfFour(array1)); // 4 (последний индекс 4)
console.log(findLastIndexOfFour(array2)); // -1 (4 нет в массиве)
console.log(findLastIndexOfFour(array3)); // 4 (последний индекс 4)
console.log(findLastIndexOfFour(array4)); // -1 (пустой массив)