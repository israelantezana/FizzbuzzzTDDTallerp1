import sumar from "./sumador.js";

describe("Sumar", () => {
  it("deberia sumar dos numeros", () => {
    expect(sumar(3, 2)).toEqual(5);
  });

  it("fizzbuzz deberia devolver Fizz si es el numero 3", () => {
    expect(fizzbuzz(3)).toEqual("Fizz");
  });
});

function fizzbuzz(n) {
  return "Fizz";
}
