//1.squaring of numbers using map
function squareofNumbers(arr:number[]):number[]{
    return arr.map(n=>n*n);
}
console.log(squareofNumbers([1,2,3,4]));



//2.finding even numbers using filter
function evenNumbers(arr:number[]):number[]{
    return arr.filter(n=>n%2==0);
}
console.log(evenNumbers([1,2,3,4,5,6,7,8,9,10]));



// 3.product of numbers using reduce
function productofNumbers(arr:number[]):number[]{
    return arr.reduce((prod,n)=> prod*n,1);
}
console.log(productofNumbers([10,20,30]));




// 4.character frequency of string using Map()
function characterFrequency(name:string): Map<string, number>{
const result = new Map<string, number>();
   for (const char of name) {

        if (result.has(char)) {
            result.set(char, result.get(char)! + 1);
        } 
        else {
            result.set(char, 1);
        }
    }
    return result;
}
console.log([...characterFrequency("hello")]);



// 5.removing duplicates of array
function removeDuplicates(arr:number[]):number[]{
    return [...new Set(arr)];
}
console.log(removeDuplicates([1,2,2,2,3,3,3,3,3,4,4,4,4,4,5,5,5]));



// 6.power of a number
function power(base: number, exp: number): number {
    if (exp === 0) return 1;

    return base * power(base, exp - 1);
}
console.log(power(2, 4));


// 7.largest number in array
function largestElement(arr: number[]): number|null {
    if (arr.length === 0) {
        return null;
    }
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
   return max;
}
console.log(largestElement([41,15,3,88,43,2]));



// 8.finding common elements using SET
function commonElements(a:number[],b:number[]):number[]{
    const set=new Set(a);
    return [...new Set(b.filter(n=>set.has(n)))];
}
console.log(commonElements([1,2,3,4],[3,4,5,6]));



// 9.searching of element
function search(arr: number[],target: number): boolean {
    for (const num of arr) {
        if (num === target) {
            return true;
        }
    }
   return false;
}
console.log(search([10, 20, 30], 20));


// 10.two sum
function twoSum(arr: number[], target: number): number[] {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}
console.log(twoSum([2, 7, 11, 15], 9));