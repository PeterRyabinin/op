function quickSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    
    const pivot = arr[arr.length - 1];
    const left = [];
    const right = [];
    
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }
    
    return [...quickSort(left), pivot, ...quickSort(right)];
}

function findMedian(sortedArr) {
    const mid = Math.floor(sortedArr.length / 2);
    
    if (sortedArr.length % 2 === 0) {
        // Для четного количества элементов - среднее арифметическое двух центральных
        return (sortedArr[mid - 1] + sortedArr[mid]) / 2;
    } else {
        // Для нечетного количества элементов - центральный элемент
        return sortedArr[mid];
    }
}

const arr = [10, -1, 2, 5, 0, 6, 4, -5];
const sortedArr = quickSort(arr);
const median = findMedian(sortedArr);

console.log('Исходный массив:', arr);
console.log('Отсортированный массив:', sortedArr);
console.log('Медиана:', median);