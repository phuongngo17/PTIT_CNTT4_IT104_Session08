function flatten(arr) {
    return arr.reduce((acc, curr) => acc.concat(curr), []);
}
const numbers = [[1, 2], [3, 4], [5, 6]];
console.log(flatten(numbers));
const fruits = [['apple', 'banana'], ['cherry'], ['date', 'elderberry']];
console.log(flatten(fruits));
