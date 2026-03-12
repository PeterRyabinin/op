function quickSortDesc(arr) {
    // Базовый случай: массив из 0 или 1 элемента уже отсортирован
    if (arr.length <= 1) {
        return arr;
    }

    // Выбираем опорный элемент (в данном случае - средний)
    const pivotIndex = Math.floor(arr.length / 2);
    const pivot = arr[pivotIndex];
    
    const left = [];
    const right = [];
    
    // Разделяем элементы относительно опорного
    for (let i = 0; i < arr.length; i++) {
        if (i === pivotIndex) continue; // Пропускаем опорный элемент
        
        if (arr[i] > pivot) {
            left.push(arr[i]); // Большие элементы - влево (для убывания)
        } else {
            right.push(arr[i]); // Меньшие или равные - вправо
        }
    }
    
    // Рекурсивно сортируем левую и правую части и объединяем
    return [...quickSortDesc(left), pivot, ...quickSortDesc(right)];
}

// Пример использования
const array = [64, 34, 25, 12, 22, 11, 90, 5];
const sortedArray = quickSortDesc(array);
console.log(sortedArray); // [90, 64, 34, 25, 22, 12, 11, 5]