// finding duplicates

function findDuplicates(arr:number[]){
    const seen = new Set<number>();
    const duplicates = new Set<number>();

    for (const num of arr) {
        if (seen.has(num)) {
            duplicates.add(num);
        } else {
            seen.add(num);
        }
    }
    return {
        uniqueValues: [...seen],
        duplicateValues: [...duplicates]
    };
}
console.log(findDuplicates([1, 2, 2, 3, 3, 4]));


//word frequency

function wordFrequency(words: string[]): Map<string, number> {
   const result = new Map<string, number>();
   for (const word of words) {

        if (result.has(word)) {
            result.set(word, result.get(word)! + 1);
        } 
        else {
            result.set(word, 1);
        }
    }
    return result;
}
console.log([...wordFrequency(["carrot", "beans", "cabbage", "beans", "cabbage"])]);
