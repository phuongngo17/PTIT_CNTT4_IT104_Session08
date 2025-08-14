function element<T>(arr: T[], value: T): T | undefined{
    for(let item of arr) {
        if (item === value) {
            return item;
      }
    }
    return undefined;
}
console.log(element([1,2,3,4],3));
console.log(element(["apple","banana","cherry"],"banana"));
console.log(element([true, false], true));
console.log(element([true,false],null));

