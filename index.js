let bank = [];
let odds = [];
let evens = [];

function render() {
   let app = document.getElementById("app");
   app.innerHTML="";

   let bankHeading = document.createElement("h2");
   bankHeading.textContent = "bank";
   app.appendChild(bankHeading);

   let bankDisplay = document.createElement("b");
   bankDisplay.textContent = bank.join(" ");
   bankDisplay.style.fontSize = "20px";
   bankDisplay.classList.add("numberBox");
   app.appendChild(bankDisplay);

   let oddsHeading = document.createElement("h2");
   oddsHeading.textContent = "odds";
   app.appendChild(oddsHeading);

   let oddsDisplay = document.createElement("b");
   oddsDisplay.textContent = odds.join(" ");
   oddsDisplay.style.fontSize = "20px";
   oddsDisplay.classList.add("numberBox");
   app.appendChild(oddsDisplay);

   let evensHeading = document.createElement("h2");
   evensHeading.textContent = "evens";
   app.appendChild(evensHeading);

   let evensDisplay = document.createElement("b");
   evensDisplay.textContent = evens.join(" "); 
   evensDisplay.style.fontSize = "20px";
   evensDisplay.classList.add("numberBox");
   app.appendChild(evensDisplay);
}

document.getElementById("addNumber").addEventListener("click", function(event) {
   event.preventDefault();

   let input = document.getElementById("number");
   let value = Number(input.value)

   if (input.value === "") return;

   bank.push(value)
   input.value = ""

   render();
});


function sortOne() {
let num = bank.shift();

if (num % 2 === 0) {
   evens.push(num);
} else {
   odds.push(num);
}
}

document.getElementById("sort1").addEventListener("click", function(event) {
   event.preventDefault();
   sortOne();
   render();
});

function sortAll() {
   while (bank.length > 0) {
      sortOne();
   }
}

document.getElementById("sortAll").addEventListener("click", function(event) {
   event.preventDefault();
   sortAll();
   render();
})

render();