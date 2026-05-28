import * as fs from 'fs';

interface ITextReader {
    readText(filePath: string): string[][];
}

class SmartTextReader implements ITextReader {
    readText(filePath: string): string[][] {
        const text = fs.readFileSync(filePath, 'utf-8');
        const lines = text.split('\n');

        return lines.map((line: string) => line.split(''));
    }
}

class SmartTextChecker implements ITextReader {
    private reader: ITextReader;

    constructor(reader: ITextReader) {
        this.reader = reader;
    }

    readText(filePath: string): string[][] {
        console.log(`Opening file: ${filePath}`);
        const result = this.reader.readText(filePath);
        console.log(`File read successfully.`);

        const linesCount = result.length;
        const charsCount = result.reduce((acc, val) => acc + val.length, 0);

        console.log(`Lines: ${linesCount}, Characters: ${charsCount}`);
        return result;
    }
}

class SmartTextReaderLocker implements ITextReader {
    private reader: ITextReader;
    private regex: RegExp;

    constructor(reader: ITextReader, regexPattern: string) {
        this.reader = reader;
        this.regex = new RegExp(regexPattern);
    }

    readText(filePath: string): string[][] {
        if (this.regex.test(filePath)) {
            console.log("Access denied!");
            return [];
        }
        return this.reader.readText(filePath);
    }
}

fs.writeFileSync("secret.txt", "Some secret data");
fs.writeFileSync("public.txt", "Hello World\nProxy Pattern");

const reader = new SmartTextReader();
const checker = new SmartTextChecker(reader);
const locker = new SmartTextReaderLocker(checker, "^secret.*");

locker.readText("public.txt");
locker.readText("secret.txt");