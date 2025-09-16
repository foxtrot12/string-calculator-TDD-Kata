export class StringCalculator {
  add(numbers: string): number {
    // Handle empty string
    if (!numbers) {
      return 0;
    }

    let delimiters: string[] = [","];
    let numbersToProcess = numbers;

    // Check for custom delimiter(s)
    if (numbers.startsWith("//")) {
      const delimiterLineEndIndex = numbers.indexOf("\n");
      if (delimiterLineEndIndex === -1) {
        throw new Error("Invalid delimiter format");
      }

      const delimiterLine = numbers.substring(0, delimiterLineEndIndex);
      numbersToProcess = numbers.substring(delimiterLineEndIndex + 1);

      // Parse delimiters - handle multiple delimiters with brackets
      if (delimiterLine.includes("[")) {
        // Multiple delimiters: //[delim1][delim2][delim3]
        const delimiterMatches = delimiterLine.match(/\[([^\]]+)\]/g);
        if (delimiterMatches) {
          delimiters = delimiterMatches.map((match) => match.slice(1, -1)); // Remove brackets
        }
      } else {
        // Single delimiter: //;
        delimiters = [delimiterLine.substring(2)];
      }
    }

    // Replace newlines with the first delimiter for uniform processing
    numbersToProcess = numbersToProcess.replace(/\n/g, delimiters[0]);

    // Replace all custom delimiters with the first delimiter for uniform splitting
    for (let i = 1; i < delimiters.length; i++) {
      const escapedDelimiter = this.escapeRegExp(delimiters[i]);
      numbersToProcess = numbersToProcess.replace(
        new RegExp(escapedDelimiter, "g"),
        delimiters[0]
      );
    }

    // Split by the first delimiter and convert to numbers
    const numberArray = numbersToProcess
      .split(delimiters[0])
      .filter((n) => n.trim() !== "")
      .map((n) => parseInt(n.trim(), 10))
      .filter((n) => !isNaN(n));

    // Check for negative numbers
    const negativeNumbers = numberArray.filter((n) => n < 0);
    if (negativeNumbers.length > 0) {
      throw new Error(`negatives not allowed ${negativeNumbers.join(",")}`);
    }

    // Filter out numbers bigger than 1000 and return sum
    return numberArray
      .filter((n) => n <= 1000)
      .reduce((sum, num) => sum + num, 0);
  }

  private escapeRegExp(string: string): string {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
