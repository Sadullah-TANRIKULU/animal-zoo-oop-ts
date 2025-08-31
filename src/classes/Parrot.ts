import { Animal } from "../classes/Animal.js";

export class Parrot extends Animal {
  constructor(name: string, voice: string, description: string) {
    super(name, voice, description);
  }
  sound(): string {
    return this.voice;
  }
  describe(): string {
    return this.description;
  }
}