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

function findThreeSmallest(arr) {
    const sortedArr = quickSort(arr);
    return sortedArr.slice(0, 3);
}

const arr = [7, 2, 1, 8, 6, 3, 5, 4];
const sortedArr = quickSort(arr);
const threeSmallest = findThreeSmallest(arr);

console.log('Исходный массив:', arr);
console.log('Отсортированный массив:', sortedArr);
console.log('Три наименьших элемента:', threeSmallest);