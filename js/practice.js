// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}


// Task 1: Variables
// Saves my name and city, adds one visit, and shows a greeting
const myName = "Mei";
const city = "Mississauga";
let visits = 0;
visits = visits + 1;
show(`Hello, ${myName} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if (ticketLabel)
// Gives back Child, Adult or Senior depending on the input age
function ticketLabel(age){
  if (age < 12){
    return "Child";
  } else if (age < 65){
    return "Adult";
  }else{
    return "Senior";
  }
}
show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of places
// Shows the number of places, the last place and then each place using a for loop
const places =["Toronto", "Mississauga", "Oakville", "Vancouver", "Chicago"];
show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);
for (const place of places){
  show(`City: ${place}`);
}


// Task 4: Array of objects
// Shows each product's name and price
const products = [
  {title: "Apple", category: "Fruits", price: 2},
  {title: "Pepsi", category: "Drinks", price: 3},
  {title: "Fork", category: "Utensils", price: 5},
  {title: "T-shirt", category: "Clothing", price: 15},
];
for (const item of products){
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop (totalPrice)
// Calculates the prices of all of the products and returns the total
function totalPrice(items){
  let total = 0;
  for (const item of items){
    total = total + item.price;
}
return total;
}
show(`Total of all four items: $${totalPrice(products)}`);
