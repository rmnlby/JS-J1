console.log("Fiche profil prête !");

const firstName = "Romain";

const lastName = "Lauby";

let city = "Lyon";

let age = 27;

let followersCount = 109;
followersCount = 110;

let isVerified = true;

console.log(typeof firstName);
console.log(typeof lastName);
console.log(typeof city);
console.log(typeof age);
console.log(typeof followersCount);
console.log(typeof isVerified);


const profile = {
    firstName: "Romain",
    lastName: "Lauby",
    city: "Lyon",
    age: 27,
    followers: 110,
    isVerified: true,
};

console.log(profile.city);
console.log(profile["age"]);

profile.job = "Data Analyst";

const interests = ["Excel","Jeux","Data"];

console.log(interests[0]);
console.log(interests[2].length);
console.log(interests.length);
console.log(interests[interests.length-1]);

interests.unshift("Musique");
interests.push("Informatique");

console.log(interests);

profile.interests = interests;

console.log(profile);

function sayWelcome() {
    console.log("Bienvenue sur ton profil");
};

sayWelcome();

function sayHello(name) {
    console.log("Bonjour",name);
};

sayHello("Romain");
sayHello("Alexandre");


function presentProfile(profile) {
    return `Je suis ${profile.firstName} ${profile.lastName},j'habite à ${profile.city} et j'ai ${profile.followers} abonnés.`;
};

let presentation = presentProfile(profile);
console.log(presentation);

function logProfile(profile) {
    console.log(`Je suis ${profile.firstName} ${profile.lastName},j'habite à ${profile.city} et j'ai ${profile.followers} abonnés.`);
}

let newPresent = logProfile(profile);

// l'un me retourne la valeur, l'autre me l'affiche simplement dans la console.

let temperature = 21;
let isEmanciped = true;

if(age >= 18) {
    console.log("tu es majeur");
} else {
    console.log("tu es mineur");
}

if (temperature < 0) {
    console.log("il gèle");
} else if (temperature < 15) {
    console.log("il fait frais");
} else if (temperature < 25) {
    console.log("il fait bon");
} else {
    console.log("il fait chaud")
}

if (age >= 18 || !isEmanciped) {
    console.log("j'ai l'appart")
} else {
    console.log("j'ai pas l'appart")
}


// Atelier conditions

let price = 12.5;

let quantity = 3;

let total = price*quantity;

console.log("Total : " + total + " €");

console.log(quantity % 2 === 0);

if (total >= 30) {
    console.log("Livraison offerte");
} else {
    console.log("Livraison 4,99€");
}

let isMember = true;

if (isMember && total >= 20) {
    console.log((1-10/100)*total);
}

let orderType = quantity > 5 ? "Commande en gros":"Commande classique"

console.log(orderType);

