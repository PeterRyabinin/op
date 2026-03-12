function mergeSortDescending(arr) {
    // Базовый случай: массив из 0 или 1 элемента уже отсортирован
    if (arr.length <= 1) {
        return arr;
    }
    
    // Находим середину массива
    const mid = Math.floor(arr.length / 2);
    
    // Рекурсивно сортируем левую и правую половины
    const left = mergeSortDescending(arr.slice(0, mid));
    const right = mergeSortDescending(arr.slice(mid));
    
    // Объединяем отсортированные половины по убыванию
    return mergeDescending(left, right);
}

function mergeDescending(left, right) {
    const result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    // Сравниваем элементы и добавляем больший в результат (для сортировки по убыванию)
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] > right[rightIndex]) { // Изменено условие на ">"
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    // Добавляем оставшиеся элементы из левой половины
    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }
    
    // Добавляем оставшиеся элементы из правой половины
    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }
    
    return result;
}

const arr = [20, 10, 30, 5, 15, 25];
const sortedArr = mergeSortDescending(arr);

console.log('Исходный массив:', arr);
console.log('Отсортированный по убыванию (Merge Sort):', sortedArr);