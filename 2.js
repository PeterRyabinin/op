function binarySearchPosition(arr, target) {
    let left = 0;
    let right = arr.length; // Обратите внимание: используем arr.length, а не arr.length - 1
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}

// Примеры использования:
const sortedArray = [1, 3, 5, 7, 9, 11, 13];

console.log(binarySearchPosition(sortedArray, 4));  // 2 (между 3 и 5)
console.log(binarySearchPosition(sortedArray, 5));  // 2 (на место элемента 5)
console.log(binarySearchPosition(sortedArray, 0));  // 0 (в начало)
console.log(binarySearchPosition(sortedArray, 14)); // 7 (в конец)
console.log(binarySearchPosition(sortedArray, 8));  // 4 (между 7 и 9)