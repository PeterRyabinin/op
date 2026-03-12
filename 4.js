function quickSortDescending(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    
    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];
    
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > pivot) { // Изменено условие: теперь больше элементы идут влево
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }
    
    return [...quickSortDescending(left), pivot, ...quickSortDescending(right)];
}

const arr = [50, 20, 60, 10, 40, 30];
const sortedArr = quickSortDescending(arr);

console.log('Исходный массив:', arr);
console.log('Отсортированный по убыванию:', sortedArr);