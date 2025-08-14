function flatten<T>(arr: T[][]): T[] {
    const result: T[] = [];
    for (const subArr of arr) {
        for (const item of subArr) {
            result.push(item);
        }
    }
    return result;
}

console.log(flatten([[1, 2], [3, 4], [5, 6]]));

console.log(flatten([['apple', 'banana'], ['cherry'], ['date', 'elderberry']]));
