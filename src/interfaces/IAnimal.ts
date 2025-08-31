export interface IAnimal {
  name: string;
  voice: string;
  description?: string; // optional for example
  sound(): string;
  describe(): string;
}