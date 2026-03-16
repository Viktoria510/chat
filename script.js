function wyslij(){
let pole = document.getElementById("poleTekstowe");
let tekst = pole.value;
let chat = document.getElementById("chat");
let blok = document.createElement("div");
blok.className = "jolanta";
let obraz = document.createElement("img");
obraz.src = "Jolka.jpg";
obraz.alt = "Jolanta Nowak";
let paragraf = document.createElement("p");
paragraf.innerHTML = tekst;
blok.appendChild(obraz);
blok.appendChild(paragraf);
chat.appendChild(blok);
chat.scrollTop = chat.scrollHeight;
pole.value="";
}
function losuj(){

let odpowiedzi = [
"Super pomysł!",
"Nie wiem jeszcze.",
"Może później.",
"Brzmi świetnie!",
"Zgadzam się.",
"Nie jestem pewien.",
"Może jutro.",
"Ok!",
"Do zobaczenia!"
];

let los = Math.floor(Math.random()*9);
let chat = document.getElementById("chat");
let blok = document.createElement("div");
blok.className = "krzysztof";
let obraz = document.createElement("img");
obraz.src = "Krzysiek.jpg";
obraz.alt = "Krzysztof Łukasiński";
let paragraf = document.createElement("p");
paragraf.innerHTML = odpowiedzi[los];
blok.appendChild(obraz);
blok.appendChild(paragraf);
chat.appendChild(blok);
chat.scrollTop = chat.scrollHeight;
}