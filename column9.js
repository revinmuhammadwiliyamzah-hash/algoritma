const prompt = require("prompt-sync")({ sigint: true });

let meter = Number(prompt("Masukkan panjangna cs (meter): "));

let inci = meter / 0.0254;
let kaki = meter / 0.3048;
let yard = meter / 0.9144;

console.log("Inci =", inci);
console.log("Kaki =", kaki);
console.log("Yard =", yard);