function binarySearchLastIndex(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            // Нашли целевой элемент, запоминаем индекс
            result = mid;
            // Продолжаем поиск в правой половине, чтобы найти последнее вхождение
            left = mid + 1;
        }
        else if (arr[mid] > target) {
            right = mid - 1;
        }
        else {
            left = mid + 1;
        }
    }
    
    return result;
}

const arr = [1, 2, 4, 4, 4, 5, 6];
const target = 4;
const lastIndex = binarySearchLastIndex(arr, target);

console.log('Массив:', arr);
console.log('Искомый элемент:', target);
console.log('Последний индекс элемента:', lastIndex);