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

const arr = [1, 3, 5, 7, 9, 11];
const target = 7;
const index = binarySearch(arr, target);

console.log('Массив:', arr);
console.log('Искомый элемент:', target);
console.log('Индекс элемента:', index);

// Проверка для несуществующего элемента
const targetNotFound = 8;
const indexNotFound = binarySearch(arr, targetNotFound);
console.log('Искомый элемент (не существует):', targetNotFound);
console.log('Результат поиска:', indexNotFound);