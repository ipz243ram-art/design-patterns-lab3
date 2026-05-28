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

class LightElementNode extends LightNode {
    tagName: string;
    displayType: string;
    closingType: string;
    cssClasses: string[] = [];
    private children: LightNode[] = [];

    constructor(tagName: string, displayType: string, closingType: string) {
        super();
        this.tagName = tagName;
        this.displayType = displayType;
        this.closingType = closingType;
    }

    add(node: LightNode): void {
        this.children.push(node);
    }

    get childrenCount(): number {
        return this.children.length;
    }

    get innerHTML(): string {
        return this.children.map(child => child.outerHTML).join('');
    }

    get outerHTML(): string {
        const classes = this.cssClasses.length > 0 ? ` class="${this.cssClasses.join(" ")}"` : "";

        if (this.closingType === "single") {
            return `<${this.tagName}${classes}/>`;
        } else {
            return `<${this.tagName}${classes}>${this.innerHTML}</${this.tagName}>`;
        }
    }
}

const table = new LightElementNode("table", "block", "paired");
table.cssClasses.push("my-table");

const tr = new LightElementNode("tr", "block", "paired");
const td = new LightElementNode("td", "inline", "paired");

td.add(new LightTextNode("Hello Composite Pattern!"));
tr.add(td);
table.add(tr);

console.log(table.outerHTML);