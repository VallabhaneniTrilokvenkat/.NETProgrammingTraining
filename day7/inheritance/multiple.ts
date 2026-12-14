// Multiple Inheritance: A class implements multiple interfaces
// (TypeScript doesn't support multiple class inheritance, but supports multiple interfaces)

interface Flyable {
    fly(): void;
}

interface Swimmable {
    swim(): void;
}

class Duck implements Flyable, Swimmable {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    fly(): void {
        console.log(`${this.name} is flying.`);
    }

    swim(): void {
        console.log(`${this.name} is swimming.`);
    }
}

const duck = new Duck("Donald");
duck.fly();
duck.swim();
