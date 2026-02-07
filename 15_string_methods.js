// STRING METHODS - Important string manipulation methods

console.log("===== LENGTH =====");

const str = "Hello World";
console.log("Length:", str.length);  // 11


console.log("\n===== CHARAT - Get character at index =====");

console.log("Character at 0:", str.charAt(0));    // H
console.log("Character at 6:", str.charAt(6));    // W


console.log("\n===== CHARCODEAT - Get ASCII value =====");

console.log("ASCII of 'H':", str.charCodeAt(0));  // 72


console.log("\n===== INDEXOF - Find first occurrence =====");

console.log("Index of 'o':", str.indexOf('o'));         // 4
console.log("Index of 'World':", str.indexOf('World')); // 6
console.log("Index of 'xyz':", str.indexOf('xyz'));     // -1 (not found)


console.log("\n===== LASTINDEXOF - Find last occurrence =====");

const text = "hello hello hello";
console.log("Last index of 'hello':", text.lastIndexOf('hello'));  // 12


console.log("\n===== INCLUDES - Check if contains substring =====");

console.log("Includes 'World'?", str.includes('World'));  // true
console.log("Includes 'xyz'?", str.includes('xyz'));      // false


console.log("\n===== STARTSWITH - Check start of string =====");

console.log("Starts with 'Hello'?", str.startsWith('Hello'));  // true
console.log("Starts with 'World'?", str.startsWith('World'));  // false


console.log("\n===== ENDSWITH - Check end of string =====");

console.log("Ends with 'World'?", str.endsWith('World'));  // true
console.log("Ends with 'Hello'?", str.endsWith('Hello'));  // false


console.log("\n===== SLICE - Extract portion =====");

console.log("Slice 0-5:", str.slice(0, 5));    // Hello
console.log("Slice 6:", str.slice(6));        // World
console.log("Slice -5:", str.slice(-5));      // World


console.log("\n===== SUBSTRING - Similar to slice =====");

console.log("Substring 0-5:", str.substring(0, 5));  // Hello
console.log("Substring 6-11:", str.substring(6, 11));  // World


console.log("\n===== SUBSTR - Extract substring (deprecated) =====");

console.log("Substr 6-5:", str.substr(6, 5));  // World


console.log("\n===== UPPERCASE and LOWERCASE =====");

console.log("Uppercase:", str.toUpperCase());  // HELLO WORLD
console.log("Lowercase:", str.toLowerCase());  // hello world


console.log("\n===== TRIM - Remove whitespace =====");

const padded = "  Hello World  ";
console.log("Trimmed:", padded.trim());  // Hello World


console.log("\n===== SPLIT - Convert to array =====");

console.log("Split by space:", str.split(' '));       // ["Hello", "World"]
console.log("Split by empty:", str.split(''));        // ["H","e","l","l","o"," ","W","o","r","l","d"]
console.log("Split by 'o':", str.split('o'));         // ["Hell", " W", "rld"]


console.log("\n===== REPLACE - Replace first occurrence =====");

const replaced = str.replace('World', 'Universe');
console.log("Replaced:", replaced);  // Hello Universe


console.log("\n===== REPLACEALL - Replace all occurrences =====");

const text2 = "cat cat cat";
const replacedAll = text2.replaceAll('cat', 'dog');
console.log("Replaced all:", replacedAll);  // dog dog dog


console.log("\n===== REPEAT - Repeat string =====");

console.log("Repeat 'ab' 3 times:", "ab".repeat(3));  // ababab


console.log("\n===== CONCAT - Combine strings =====");

const combined = "Hello".concat(" ", "World");
console.log("Concatenated:", combined);  // Hello World


console.log("\n===== PADSTART and PADEND =====");

const numStr = "5";
console.log("Padstart:", numStr.padStart(3, '0'));  // 005
console.log("Padend:", numStr.padEnd(3, '0'));      // 500


console.log("\n===== MATCH - Find matching pattern =====");

const pattern = /o/g;
console.log("Matches:", str.match(pattern));  // ["o", "o"]


console.log("\n===== SEARCH - Find index of pattern =====");

console.log("Search 'o':", str.search('o'));  // 4


console.log("\n===== TEMPLATE LITERALS =====");

const name = "John";
const age = 30;
const message = `${name} is ${age} years old`;
console.log("Template literal:", message);  // John is 30 years old

// Multiline
const multiline = `
Line 1
Line 2
Line 3
`;
console.log("Multiline:", multiline);
