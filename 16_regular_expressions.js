// REGULAR EXPRESSIONS - Pattern matching

console.log("===== CREATING REGEX =====");

// Method 1: Literal
const regex1 = /hello/i;  // i = case insensitive

// Method 2: Constructor
const regex2 = new RegExp('hello', 'i');

console.log("Regex 1:", regex1);
console.log("Regex 2:", regex2);


console.log("\n===== TEST - Check if pattern exists =====");

const pattern = /hello/i;
console.log("test('hello'):", pattern.test('hello'));    // true
console.log("test('HELLO'):", pattern.test('HELLO'));    // true
console.log("test('hi'):", pattern.test('hi'));          // false


console.log("\n===== EXEC - Find match and capture groups =====");

const regex3 = /(\d+)-(\d+)-(\d+)/;
const result = regex3.exec('2024-02-07');

if (result) {
    console.log("Full match:", result[0]);  // 2024-02-07
    console.log("Group 1:", result[1]);     // 2024
    console.log("Group 2:", result[2]);     // 02
    console.log("Group 3:", result[3]);     // 07
}


console.log("\n===== MATCH - Find all matches =====");

const text = "apple, application, apply";
const matches = text.match(/app\w*/g);  // g = global
console.log("Matches:", matches);  // ["apple", "application", "apply"]


console.log("\n===== REPLACE with REGEX =====");

const str = "hello 123 world 456";
const replaced = str.replace(/\d+/g, 'X');
console.log("Replaced numbers:", replaced);  // hello X world X


console.log("\n===== SPLIT with REGEX =====");

const email = "john@example.com";
const parts = email.split(/@|\./);
console.log("Split by @ or .:", parts);  // ["john", "example", "com"]


console.log("\n===== COMMON PATTERNS =====");

// Email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log("Valid email?", emailRegex.test('john@example.com'));       // true
console.log("Valid email?", emailRegex.test('invalid-email'));          // false

// Phone number (US format)
const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
console.log("Valid phone?", phoneRegex.test('123-456-7890'));          // true
console.log("Valid phone?", phoneRegex.test('1234567890'));            // false

// URL
const urlRegex = /^https?:\/\/[\w.-]+\.[\w.-]+/;
console.log("Valid URL?", urlRegex.test('https://example.com'));       // true

// Number only
const numberRegex = /^\d+$/;
console.log("Number only?", numberRegex.test('12345'));                // true
console.log("Number only?", numberRegex.test('123abc'));               // false

// Alphanumeric only
const alphanumericRegex = /^[a-zA-Z0-9]+$/;
console.log("Alphanumeric?", alphanumericRegex.test('abc123'));        // true
console.log("Alphanumeric?", alphanumericRegex.test('abc-123'));       // false


console.log("\n===== REGEX FLAGS =====");

// i - case insensitive
// g - global (find all)
// m - multiline (^ and $ match line boundaries)
// s - dot matches newlines
// u - unicode
// y - sticky

const text2 = "Cat cat CAT";
console.log("Without i:", text2.match(/cat/));        // ["cat"] (first)
console.log("With i:", text2.match(/cat/i));          // ["Cat"] (first)
console.log("With i and g:", text2.match(/cat/gi));   // ["Cat", "cat", "CAT"] (all)


console.log("\n===== SPECIAL CHARACTERS =====");

// \d - digit [0-9]
// \D - not a digit
// \w - word character [a-zA-Z0-9_]
// \W - not a word character
// \s - whitespace
// \S - not whitespace
// . - any character (except newline)
// ^ - start of string
// $ - end of string
// * - 0 or more
// + - 1 or more
// ? - 0 or 1
// {n} - exactly n
// {n,} - n or more
// {n,m} - n to m
// | - or
// [] - character class
// () - group
