abstract class Hero {
    abstract getDescription(): string;
    abstract getStats(): number;
}

class Warrior extends Hero {
    getDescription(): string { return "Warrior"; }
    getStats(): number { return 10; }
}

class Mage extends Hero {
    getDescription(): string { return "Mage"; }
    getStats(): number { return 8; }
}

class Palladin extends Hero {
    getDescription(): string { return "Palladin"; }
    getStats(): number { return 12; }
}

abstract class InventoryDecorator extends Hero {
    protected hero: Hero;

    constructor(hero: Hero) {
        super();
        this.hero = hero;
    }
}

class Clothing extends InventoryDecorator {
    getDescription(): string { return this.hero.getDescription() + " + Leather Armor"; }
    getStats(): number { return this.hero.getStats() + 5; }
}

class Weapon extends InventoryDecorator {
    getDescription(): string { return this.hero.getDescription() + " + Magic Sword"; }
    getStats(): number { return this.hero.getStats() + 15; }
}

class Artifact extends InventoryDecorator {
    getDescription(): string { return this.hero.getDescription() + " + Ring of Health"; }
    getStats(): number { return this.hero.getStats() + 20; }
}

let myHero: Hero = new Warrior();
console.log(`${myHero.getDescription()} | Stats: ${myHero.getStats()}`);

myHero = new Clothing(myHero);
myHero = new Weapon(myHero);
myHero = new Artifact(myHero);
myHero = new Artifact(myHero);

console.log(`${myHero.getDescription()} | Stats: ${myHero.getStats()}`);