import { Animal } from "../classes/Animal.js";
export class Dog extends Animal {
    constructor(name, voice, description) {
        super(name, voice, description);
    }
    sound() {
        return this.voice;
    }
    describe() {
        return this.description;
    }
}
