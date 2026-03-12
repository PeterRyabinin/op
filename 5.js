function quickSortDescending(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const pivot = arr[0];
    const left = [];
    const right = [];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }

    return [...quickSortDescending(left), pivot, ...quickSortDescending(right)];
}

function findThreeSmallestWithQuickSort(arr) {
    if (arr.length === 0) return [];
    
    const sortedDescending = quickSortDescending(arr);
    const sortedAscending = sortedDescending.reverse();
    
    return sortedAscending.slice(0, 3);
}

const array = [3, 6, 8, 10, 1, 2, 1, 4, 5, 9, 7, -5, 0, 12];
console.log("Исходный массив:", array);

const threeSmallest = findThreeSmallestWithQuickSort(array);
console.log("Три наименьших элемента:", threeSmallest);