// Single Inheritance: One class inherits from one parent class

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(`${this.name} is eating.`);
    }
}

class Dog extends Animal {
    bark(): void {
        console.log(`${this.name} is barking.`);
    }
}

const dog = new Dog("Rex");
dog.eat();
dog.bark();
