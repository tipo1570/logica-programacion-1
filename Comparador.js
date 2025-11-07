let a = Number(prompt("Ingresa el primer número:"));
let b = Number(prompt("Ingresa el segundo número:"));
let c = Number(prompt("Ingresa el tercer número:"));

if (a === b && b === c) {
  console.log("Todos los números son iguales");
} else {
  // Mayor a menor
  if (a >= b && a >= c) {
    if (b >= c) {
      console.log(a, b, c);
      console.log(c, b, a);
    } else {
      console.log(a, c, b);
      console.log(b, c, a);
    }
  } else if (b >= a && b >= c) {
    if (a >= c) {
      console.log(b, a, c);
      console.log(c, a, b);
    } else {
      console.log(b, c, a);
      console.log(a, c, b);
    }
  } else {
    if (a >= b) {
      console.log(c, a, b);
      console.log(b, a, c);
    } else {
      console.log(c, b, a);
      console.log(a, b, c);
    }
  }
}