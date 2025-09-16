# Incubyte String Calculator (TDD Kata)

A TypeScript implementation of the String Calculator kata, supporting custom delimiters, error handling, and CLI usage.

## Features

- Add numbers in a string separated by commas, newlines, or custom delimiters
- Support for multiple and multi-character delimiters (e.g., `//[***][%%]\n1***2%%3`)
- Handles any number of numbers in the input
- Ignores numbers greater than 1000
- Throws errors for negative numbers, listing all negatives found
- Supports custom single-character delimiters (e.g., `//;\n1;2`)
- Supports custom delimiters of any length (e.g., `//[***]\n1***2***3`)
- Supports multiple custom delimiters (e.g., `//[*][%]\n1*2%3`)
- Handles input with mixed delimiters and newlines
- CLI: (`npm run dev `) runs all requirements;

## Development

- Source: `src/index.ts`
- Build: `npm run build`
- Run: `npm run dev`
