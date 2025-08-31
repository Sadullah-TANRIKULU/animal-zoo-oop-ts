import { IAnimal } from "../interfaces/IAnimal.js";

export const introduceAnimal = (animal: IAnimal): string => {
  return animal.name + ", " + animal.describe() + ", and sounds like " + animal.sound();
};
