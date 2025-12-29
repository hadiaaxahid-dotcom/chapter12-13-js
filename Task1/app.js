var char=prompt("Enter an alphabet: ");
let asciiValue = char.charCodeAt();
document.write("The ASCII value of " + char + " is: " + asciiValue);
if(asciiValue >= 65 && asciiValue <= 90){
    document.write("<br>" + char + " is an Uppercase letter.");
}
else if(asciiValue >= 97 && asciiValue <= 122){
    document.write("<br>" + char + " is a Lowercase letter.");
}
else {
    document.write("<br> Enter a valid alphabet.");
}