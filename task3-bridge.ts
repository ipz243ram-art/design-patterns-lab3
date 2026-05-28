interface IRenderer {
    renderShape(shapeName: string): void;
}

class VectorRenderer implements IRenderer {
    renderShape(shapeName: string): void {
        console.log(`Drawing ${shapeName} as lines`);
    }
}

class RasterRenderer implements IRenderer {
    renderShape(shapeName: string): void {
        console.log(`Drawing ${shapeName} as pixels`);
    }
}

abstract class Shape {
    protected renderer: IRenderer;

    constructor(renderer: IRenderer) {
        this.renderer = renderer;
    }

    abstract draw(): void;
}

class Circle extends Shape {
    draw(): void {
        this.renderer.renderShape("Circle");
    }
}

class Square extends Shape {
    draw(): void {
        this.renderer.renderShape("Square");
    }
}

class Triangle extends Shape {
    draw(): void {
        this.renderer.renderShape("Triangle");
    }
}

const raster = new RasterRenderer();
const vector = new VectorRenderer();

const triangleRaster = new Triangle(raster);
const circleVector = new Circle(vector);

triangleRaster.draw();
circleVector.draw();