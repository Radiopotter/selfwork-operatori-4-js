let numerodigatti = 44;
let numerodifile = 6;

let numerofile = Math.floor(numerodigatti / numerodifile);
let gattirimastifuori = numerodigatti % numerodifile;
let mancanti = numerodifile - gattirimastifuori;

console.log("Numero totale di gatti: " + numerodigatti);
console.log("Numero di gatti per fila: " + numerodifile);
console.log("Numero file: " + numerofile);
console.log("Gatti fuori: " + gattirimastifuori);
console.log("Gatti mancanti per nuova fila: " + mancanti);