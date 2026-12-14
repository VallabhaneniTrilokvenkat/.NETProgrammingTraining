// Hierarchical Inheritance: Multiple classes inherit from one parent class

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

class Cat extends Animal {
    meow(): void {
        console.log(`${this.name} is meowing.`);
    }
}

class Bird extends Animal {
    fly(): void {
        console.log(`${this.name} is flying.`);
    }
}

const dog = new Dog("Rex");
const cat = new Cat("Whiskers");
const bird = new Bird("Tweety");

dog.eat();   dog.bark();
cat.eat();   cat.meow();
bird.eat();  bird.fly();
