function binarySearchFirstIndex(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let result = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            // Нашли целевой элемент, запоминаем индекс
            result = mid;
            // Продолжаем поиск в левой половине, чтобы найти первое вхождение
            right = mid - 1;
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

const arr = [1, 3, 3, 3, 5, 7];
const target = 3;
const firstIndex = binarySearchFirstIndex(arr, target);

console.log('Массив:', arr);
console.log('Искомый элемент:', target);
console.log('Первый индекс элемента:', firstIndex);