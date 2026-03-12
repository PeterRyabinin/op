function binarySearchInsertPosition(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    let insertPosition = arr.length; // По умолчанию вставляем в конец
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            // Если элемент уже существует, возвращаем его индекс
            return mid;
        }
        else if (arr[mid] > target) {
            // Текущий элемент больше target, значит target должен быть слева
            insertPosition = mid;
            right = mid - 1;
        }
        else {
            // Текущий элемент меньше target, ищем справа
            left = mid + 1;
        }
    }
    
    return insertPosition;
}

const arr = [1, 3, 5, 7, 9, 11, 13];
const target = 6;
const position = binarySearchInsertPosition(arr, target);

console.log('Массив:', arr);
console.log('Искомый элемент:', target);
console.log('Позиция для вставки:', position);
console.log('Массив с вставленным элементом:', 
    [...arr.slice(0, position), target, ...arr.slice(position)]);