import { Dog } from "./src/classes/Dog.js";
import { Parrot } from "./src/classes/Parrot.js";
import { introduceAnimal } from "./src/utils/introduceAnimal.js";

const inputNameOfAnimal = document.getElementById(
  "input-name"
) as HTMLInputElement;
const inputSoundOfAnimal = document.getElementById(
  "input-sound"
) as HTMLInputElement;
const inputDescriptionOfAnimal = document.getElementById(
  "input-description"
) as HTMLInputElement;
const btn = document.getElementById("btn") as HTMLButtonElement;

const submitForm = () => {
  btn.addEventListener("click", () => {
    const selectedAnimal = document.querySelector(
      'input[name="radio-btn"]:checked'
    ) as HTMLButtonElement | null;

    if (
      !selectedAnimal ||
      !inputNameOfAnimal.value.trim() ||
      !inputSoundOfAnimal.value.trim() ||
      !inputDescriptionOfAnimal.value.trim()
    ) {
      alert("please make sure all the fields are filled!!!");
      return;
    }

    let animal;

    if (selectedAnimal.value === "Parrot") {
      animal = new Parrot(
        inputNameOfAnimal.value,
        inputSoundOfAnimal.value,
        inputDescriptionOfAnimal.value
      );
    } else if (selectedAnimal.value === "Dog") {
      animal = new Dog(
        inputNameOfAnimal.value,
        inputSoundOfAnimal.value,
        inputDescriptionOfAnimal.value
      );
    }

    if (animal) {
      const display = document.getElementById("display") as HTMLDivElement;
      display.textContent = introduceAnimal(animal);
    }
  });
};

submitForm();
