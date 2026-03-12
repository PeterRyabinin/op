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

function removeDuplicates(sortedArr) {
    return sortedArr.filter((item, index) => item !== sortedArr[index + 1]);
}

const arr = [3, 3, 2, 1, 2, 4, 4, 5];
const sortedArr = quickSort(arr);
const uniqueArr = removeDuplicates(sortedArr);

console.log('Исходный массив:', arr);
console.log('Отсортированный массив:', sortedArr);
console.log('Массив без дубликатов:', uniqueArr);