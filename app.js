function reverseString(string){
 if (string.length === 0){
    return "";
 }else if (string.length === 1){
    return string;
 } else {
    let charArray = string.split("");
    let reversedArray = charArray.reverse();
    let reversedString = reversedArray.join("");
    return reversedString;
 }
}
console.log(reverseString("hello")); 
console.log(reverseString("recursion")); 
console.log(reverseString("a")); 
console.log(reverseString("")); 