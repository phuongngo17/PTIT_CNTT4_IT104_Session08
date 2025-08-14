function reverseArray<T>(param: T[]): T[]{
    return param.slice().reverse();
}
console.log(reverseArray([1, 2, 3]));
console.log(reverseArray(['a', 'b', 'c']));
