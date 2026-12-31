// fibanacci series (recursion)

function fibonacci(n:number):number {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n-1)+fibonacci(n-2);
}
console.log(fibonacci(6));




// factorial (recursion)
function factorial(n:number):number{
    if(n===0 || n===1){
        return 1;
    }
    return n*factorial(n-1);
}
console.log(factorial(5));



//sum of numbers
function sumofNumbers(n:number):number{
    if(n==0){
        return 0;
    }
    else if(n==1){
        return 1;
    }
    return n+sumofNumbers(n-1);
}
console.log(sumofNumbers(3));



//palindrome
function isPalindrome(s: string): boolean {
    let reverse:string= "";
    for (let i = s.length - 1; i >= 0; i--) {
        reverse = reverse + s[i];
    }
    if (s === reverse) {
        return true;
    }
    else {
        return false;
    }
}
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));


