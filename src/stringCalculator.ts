export class StringCalculator {
  add(numbers: string): number {
    // Handle empty string
    if (!numbers) {
      return 0;
    }

    const numberArray = numbers.split(',').map((num) => parseInt(num, 10));


    return numberArray.reduce((sum, num) => sum + num, 0);
  }

  private escapeRegExp(string: string): string {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
}
