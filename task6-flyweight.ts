
abstract class LightNode {
    abstract get outerHTML(): string;
    abstract get innerHTML(): string;
}

class LightTextNode extends LightNode {
    private text: string;

    constructor(text: string) {
        super();
        this.text = text;
    }

    get outerHTML(): string { return this.text; }
    get innerHTML(): string { return this.text; }
}

class ElementState {
    tagName: string;
    displayType: string;
    closingType: string;

    constructor(tagName: string, displayType: string, closingType: string) {
        this.tagName = tagName;
        this.displayType = displayType;
        this.closingType = closingType;
    }
}

class NodeStateFactory {
    private states: Record<string, ElementState> = {};

    getState(tagName: string, displayType: string, closingType: string): ElementState {
        const key = `${tagName}_${displayType}_${closingType}`;
        if (!this.states[key]) {
            this.states[key] = new ElementState(tagName, displayType, closingType);
        }
        return this.states[key];
    }
}

class FlyweightLightElementNode extends LightNode {
    private sharedState: ElementState;
    private children: LightNode[] = [];

    constructor(sharedState: ElementState) {
        super();
        this.sharedState = sharedState;
    }

    addChild(node: LightNode): void {
        this.children.push(node);
    }

    get innerHTML(): string {
        return this.children.map(child => child.outerHTML).join('');
    }

    get outerHTML(): string {
        return `<${this.sharedState.tagName}>${this.innerHTML}</${this.sharedState.tagName}>`;
    }
}

const bookLines: string[] = new Array(10000);
bookLines[0] = "Romeo and Juliet";
for (let i = 1; i < bookLines.length; i++) {
    if (i % 5 === 0) bookLines[i] = "Short string";
    else if (i % 3 === 0) bookLines[i] = " Starts with space";
    else bookLines[i] = "This is a regular long line of text representing a paragraph in a book.";
}

const factory = new NodeStateFactory();
const documentNode = new FlyweightLightElementNode(factory.getState("div", "block", "paired"));

for (let i = 0; i < bookLines.length; i++) {
    const line = bookLines[i];
    let state: ElementState;

    if (i === 0) {
        state = factory.getState("h1", "block", "paired");
    } else if (line.length < 20) {
        state = factory.getState("h2", "block", "paired");
    } else if (line.startsWith(" ")) {
        state = factory.getState("blockquote", "block", "paired");
    } else {
        state = factory.getState("p", "block", "paired");
    }

    const node = new FlyweightLightElementNode(state);
    node.addChild(new LightTextNode(line));
    documentNode.addChild(node);
}

const usedMemory = process.memoryUsage().heapUsed / 1024 / 1024;
console.log(`Memory used: ${Math.round(usedMemory * 100) / 100} MB`);
