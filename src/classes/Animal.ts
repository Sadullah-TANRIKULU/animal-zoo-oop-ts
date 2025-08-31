import { IAnimal } from "../interfaces/IAnimal.js";

export class Animal implements IAnimal {
  name: string = "";
  voice: string = "";
  description: string = "";
  constructor(name: string, voice: string, description: string) {
    this.name = name;
    this.voice = voice;
    this.description = description;
  }
  sound(): string {
    return this.voice;
  }
  describe(): string {
    return this.description;
  }
}