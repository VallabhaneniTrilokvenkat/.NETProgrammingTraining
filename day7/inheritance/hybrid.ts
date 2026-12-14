// Hybrid Inheritance: Combination of multilevel and hierarchical inheritance

class Animal {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    eat(): void {
        console.log(`${this.name} is eating.`);
    }
}

// Hierarchical: Dog and Cat both extend Animal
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

// Multilevel: GuideDog extends Dog (which extends Animal)
class GuideDog extends Dog {
    guide(): void {
        console.log(`${this.name} is guiding.`);
    }
}

const guideDog = new GuideDog("Max");
guideDog.eat();
guideDog.bark();
guideDog.guide();
