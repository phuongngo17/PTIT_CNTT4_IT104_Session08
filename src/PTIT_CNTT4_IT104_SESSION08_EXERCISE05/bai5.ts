function genericType<T>(arr: T[],predicate:(value:T)=>boolean): T | undefined{
    for (const item of arr) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}
console.log(genericType([1, 3, 4, 7],n => n % 2 ===0));
console.log(genericType(["a","b","c"], s=>s.length ===2));

