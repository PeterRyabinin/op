function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        // Находим средний индекс
        const mid = Math.floor((left + right) / 2);
        
        // Если нашли целевой элемент
        if (arr[mid] === target) {
            return mid;
        }
        
        // Если целевой элемент меньше среднего, ищем в левой половине
        if (arr[mid] > target) {
            right = mid - 1;
        } 
        // Если целевой элемент больше среднего, ищем в правой половине
        else {
            left = mid + 1;
        }
    }
    
    // Если элемент не найден
    return -1;
}

const arr = [2, 4, 6, 8, 10, 12];
const target = 5;
const result = binarySearch(arr, target);

console.log('Массив:', arr);
console.log('Искомый элемент:', target);
console.log('Результат поиска:', result);