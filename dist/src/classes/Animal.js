export class Animal {
    constructor(name, voice, description) {
        this.name = "";
        this.voice = "";
        this.description = "";
        this.name = name;
        this.voice = voice;
        this.description = description;
    }
    sound() {
        return this.voice;
    }
    describe() {
        return this.description;
    }
}
