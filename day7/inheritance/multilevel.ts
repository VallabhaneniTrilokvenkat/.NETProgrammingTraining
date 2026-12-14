// Multilevel Inheritance: A class inherits from a class that also inherits from another class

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

class Puppy extends Dog {
    weep(): void {
        console.log(`${this.name} is weeping.`);
    }
}

const puppy = new Puppy("Buddy");
puppy.eat();
puppy.bark();
puppy.weep();
