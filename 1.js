function quickSort(arr) {
    // Базовый случай: массив из 0 или 1 элемента уже отсортирован
    if (arr.length <= 1) {
        return arr;
    }

    // Выбираем опорный элемент (в данном случае берем последний)
    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];

    // Разделяем элементы на меньшие и большие опорного
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    // Рекурсивно сортируем левую и правую части и объединяем с опорным элементом
    return [...quickSort(left), pivot, ...quickSort(right)];
}

// Исходные данные
const arr = [34, 7, 23, 32, 5, 62];

// Сортируем массив
const sortedArr = quickSort(arr);

console.log('Исходный массив:', arr);
console.log('Отсортированный массив:', sortedArr);