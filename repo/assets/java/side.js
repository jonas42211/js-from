

const myinput=document.getElementById("input")
const myinput2=document.getElementById("email")
const button=document.getElementById("button")

button.addEventListener("click",(event)=> {
 event.preventDefault();

     let myValue=myinput.value
     let myValue2=myinput2.value
console.log(myValue, myValue2);
 
if (myValue=="") {
    alert("")}

// /^[^\s@]+@[^\s@]+\.[^\s@]+$/ er en regex (mønster)
// ^            = start af tekst
// [^\s@]+      = mindst ét tegn, som ikke er mellemrum eller @
// @            = skal indeholde @
// [^\s@]+      = mindst ét tegn efter @
// \.           = et punktum (.)
// – [^\s@]+    = mindst ét tegn efter punktum (fx com)
// $            = slut af tekst

// .test(myValue2) returnerer true hvis mønstret passer
// ! betyder "ikke", så vi tjekker om den IKKE passer

if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,63}$/.test(myValue2)) {
    alert("Please enter a valid email"); // vis fejl
} else {
    alert("Email is valid"); // vis succes
}

})

// vi har brugt ai til og lave en email validering, da det er en smule mere kompliceret end det vi har lært indtil videre, og det er ikke noget vi har haft tid til at lære endnu. og til at skive det her

// Vi har brugt chatgpt og copilot som er i vsc, til at lave vores kode

// Det er et værktøj som kan hjælpe os med at skrive kode, samt også at forstå koden. Derudover kan AI også hjælpe med at finde fejl i ens kode, og bruge den som et fejlfinder hjælpemiddel. AI kan også bruges til at tæste en ide.

// vi kan lære af ai da den kan hjælpe med at lave kommentare til kode den har lavet, så man kan forstå det selv når det ikke er skrevet af en selv. AI er et godt hjælpemiddel, men man bør stadig tænke selvstændigt og ikke bare stole blidt på koden AI har skrevet for en, da det stadig er vigtigt at forstå hvad koden gør, og hvordan den virker. 

// Men AI er et godt værktøj at brgue hvis man sidder fast, men det er vigtigt at vise hvad af ens kode er lavet med AI og hvad der er lavet af en selv.