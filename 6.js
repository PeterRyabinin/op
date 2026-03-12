function mergeSort(arr) {
    // Базовый случай: массив из 0 или 1 элемента уже отсортирован
    if (arr.length <= 1) {
        return arr;
    }
    
    // Находим середину массива
    const mid = Math.floor(arr.length / 2);
    
    // Рекурсивно сортируем левую и правую половины
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    // Объединяем отсортированные половины
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    // Сравниваем элементы и добавляем меньший в результат
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] < right[rightIndex]) {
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

const arr = [12, 11, 13, 5, 6, 7];
const sortedArr = mergeSort(arr);

console.log('Исходный массив:', arr);
console.log('Отсортированный массив (Merge Sort):', sortedArr);