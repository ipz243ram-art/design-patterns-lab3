import * as fs from 'fs';

interface ILogger {
    Log(message: string): void;
    Error(message: string): void;
    Warn(message: string): void;
}

class ConsoleLogger implements ILogger {
    Log(message: string): void {
        console.log(`\x1b[32m[LOG]: ${message}\x1b[0m`);
    }
    Error(message: string): void {
        console.log(`\x1b[31m[ERROR]: ${message}\x1b[0m`);
    }
    Warn(message: string): void {
        console.log(`\x1b[33m[WARN]: ${message}\x1b[0m`);
    }
}

class FileWriter {
    private filePath: string;

    constructor(filePath: string) {
        this.filePath = filePath;
    }

    Write(text: string): void {
        fs.appendFileSync(this.filePath, text);
    }

    WriteLine(text: string): void {
        fs.appendFileSync(this.filePath, text + '\n');
    }
}

class FileLoggerAdapter implements ILogger {
    private fileWriter: FileWriter;

    constructor(fileWriter: FileWriter) {
        this.fileWriter = fileWriter;
    }

    Log(message: string): void {
        this.fileWriter.WriteLine(`[LOG]: ${message}`);
    }

    Error(message: string): void {
        this.fileWriter.WriteLine(`[ERROR]: ${message}`);
    }

    Warn(message: string): void {
        this.fileWriter.WriteLine(`[WARN]: ${message}`);
    }
}

const consoleLogger = new ConsoleLogger();
consoleLogger.Log("System works");
consoleLogger.Error("System failure");

const writer = new FileWriter("log.txt");
const fileLogger = new FileLoggerAdapter(writer);
fileLogger.Warn("Warning saved to file");