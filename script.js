let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];  //Verilmis arrayin icindeki cut ededlerin cemi
let sumOfEvenNumbers = 0;
for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
        sumOfEvenNumbers += array[i];
    }
}
console.log("Cut ededlerin cemi: " + sumOfEvenNumbers);

// Her hansisa number elementleri olan arayin icindeki cut ededlerin kvadratlarinin cemini hesablayan bir function yazin.
function sumOfSquaresOfEvenNumbers(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            sum += arr[i] * arr[i];
        }
    }
    return sum;
}
let numbersArray = [1, 2, 3, 4, 5, 6];
let result = sumOfSquaresOfEvenNumbers(numbersArray);
console.log("Cut ededlerin kvadratlarinin cemi: " + result);

// ["Yanvar","Fevral","Mart","Aprel"]  - bu arrayi parametr kimi qebul eden bir function yazirsiz.Hemin function geriye yeni bir array qaytarir. Yeni yaranan arrayda hemin aylarin necenci ay oldugu yazilmalidir. Cavab bele olmlalidir: ["Yanvar -1","Fevral-2","Mart-3","Aprel-4"]. 
function getmonthwithnumbers(months) {
    let resultArray = [];
    for (let i = 0; i < months.length; i++) {
        resultArray.push(months[i] + " - " + (i + 1));
    }
    return resultArray;
}
let monthsArray = ["Yanvar", "Fevral", "Mart", "Aprel"];
let monthsWithNumbers = getmonthwithnumbers(monthsArray);
console.log(monthsWithNumbers);

//.String qebul eden bir function yaziriq. Hemin function yeni bir array qaytaracaq, hemin arrayin elementleri functiona gelen stringin sozlerinin herflerinin cemine beraber olmalidir.
function getWordsLengthArray(inputString) {
    let words = inputString.split(" ");
    let lengthsArray = [];
    for (let i = 0; i < words.length; i++) {
        lengthsArray.push(words[i].length);
    }
    return lengthsArray;
}
    let inputString = "Salam necesen necesen";
    let lengthsArray = getWordsLengthArray(inputString);
    console.log(lengthsArray);
    




