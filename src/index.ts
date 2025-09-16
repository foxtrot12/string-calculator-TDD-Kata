import { StringCalculator } from "./stringCalculator";

console.log("=== Complete StringCalculator Demo - All Requirements ===\n");

const calculator = new StringCalculator();

// Basic functionality
console.log("1. Basic functionality:");
console.log("   Empty string:", calculator.add("")); // 0
console.log("   Single number:", calculator.add("1")); // 1
console.log("   Two numbers:", calculator.add("1,5")); // 6
console.log("   Multiple numbers:", calculator.add("1,2,3,4,5")); // 15

// Newline support
console.log("\n2. Newline delimiter support:");
console.log("   With newlines:", calculator.add("1\n2,3")); // 6
console.log("   Only newlines:", calculator.add("1\n2\n3")); // 6

// Custom delimiters
console.log("\n3. Custom delimiter support:");
console.log("   Custom delimiter (;):", calculator.add("//;\n1;2")); // 3
console.log("   Custom delimiter (*):", calculator.add("//*\n1*2*3")); // 6

// Delimiters of any length
console.log("\n4. Delimiters of any length:");
console.log("   Long delimiter:", calculator.add("//[***]\n1***2***3")); // 6
console.log("   Another long delimiter:", calculator.add("//[##]\n5##10##15")); // 30

// Multiple delimiters
console.log("\n5. Multiple delimiters:");
console.log("   Two delimiters:", calculator.add("//[*][%]\n1*2%3")); // 6
console.log("   Multiple with newlines:", calculator.add("//[;][|]\n1;2|3\n4")); // 10

// Multiple delimiters with length > 1
console.log("\n6. Multiple delimiters with length > 1:");
console.log(
  "   Long multiple delimiters:",
  calculator.add("//[***][%%%]\n1***2%%%3")
); // 6
console.log(
  "   Word delimiters:",
  calculator.add("//[abc][xyz]\n10abc20xyz30")
); // 60

// Numbers > 1000 ignored
console.log("\n7. Numbers > 1000 are ignored:");
console.log("   With 1001:", calculator.add("2,1001")); // 2
console.log("   1000 included, 1001 ignored:", calculator.add("1000,1001,2")); // 1002
console.log("   Complex case:", calculator.add("//[*][%]\n1*1001%3")); // 4

// Error handling
console.log("\n8. Error handling examples:");

try {
  calculator.add("-1");
} catch (error: any) {
  console.log("   Single negative:", error.message);
}

try {
  calculator.add("1,-2,3,-4");
} catch (error: any) {
  console.log("   Multiple negatives:", error.message);
}

try {
  calculator.add("//[*][%]\n1*-2%-3");
} catch (error: any) {
  console.log("   Negatives with multiple delimiters:", error.message);
}

// Complex scenario combining multiple features
console.log("\n9. Complex scenario (all features except negatives):");
console.log(
  "   All features combined:",
  calculator.add("//[abc][xyz]\n100abc200xyz1001abc300\n400")
); // 1000 (ignores 1001)

console.log("\n=== All Requirements Successfully Implemented! ===");
