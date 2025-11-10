const carArr = [
  {
    id: 1,
    name: "Toyota Corolla",
    tagline: "Reliable family sedan",
    category: "Sedan",
    fuel: "Petrol Car",
    price: "60–70 Lakh",
  },
  {
    id: 2,
    name: "Suzuki Swift",
    tagline: "Compact and sporty",
    category: "Hatchback",
    fuel: "Petrol Car",
    price: "45–55 Lakh",
  },
  {
    id: 3,
    name: "Honda Civic",
    tagline: "Premium daily car",
    category: "Sedan",
    fuel: "Petrol Car",
    price: "80–90 Lakh",
  },
  {
    id: 4,
    name: "Kia Picanto",
    tagline: "Small city car",
    category: "Hatchback",
    fuel: "Petrol Car",
    price: "35–40 Lakh",
  },
  {
    id: 5,
    name: "Toyota Yaris",
    tagline: "Efficient mid-size car",
    category: "Sedan",
    fuel: "Petrol Car",
    price: "55–65 Lakh",
  },

  {
    id: 6,
    name: "Toyota Hilux Revo",
    tagline: "Tough off-road pickup",
    category: "Pickup",
    fuel: "Diesel Car",
    price: "1.0–1.3 Crore",
  },
  {
    id: 7,
    name: "Isuzu D-Max",
    tagline: "Strong utility truck",
    category: "Pickup",
    fuel: "Diesel Car",
    price: "90 Lakh–1.1 Crore",
  },
  {
    id: 8,
    name: "Hyundai Tucson Diesel",
    tagline: "Comfortable SUV",
    category: "SUV",
    fuel: "Diesel Car",
    price: "95 Lakh–1.1 Crore",
  },
  {
    id: 9,
    name: "Kia Sorento Diesel",
    tagline: "Premium 7-seater",
    category: "SUV",
    fuel: "Diesel Car",
    price: "1.1–1.3 Crore",
  },
  {
    id: 10,
    name: "Toyota Fortuner Diesel",
    tagline: "Luxury off-roader",
    category: "SUV",
    fuel: "Diesel Car",
    price: "1.5–2 Crore",
  },

  {
    id: 11,
    name: "Toyota Prius",
    tagline: "Iconic hybrid sedan",
    category: "Sedan",
    fuel: "Hybrid Car",
    price: "80 Lakh–1.0 Crore",
  },
  {
    id: 12,
    name: "Honda Vezel Hybrid",
    tagline: "Stylish crossover",
    category: "Crossover",
    fuel: "Hybrid Car",
    price: "85 Lakh–1.1 Crore",
  },
  {
    id: 13,
    name: "Toyota Aqua",
    tagline: "Compact hybrid car",
    category: "Hatchback",
    fuel: "Hybrid Car",
    price: "50–60 Lakh",
  },
  {
    id: 14,
    name: "Suzuki Wagon R Hybrid",
    tagline: "Small fuel saver",
    category: "Hatchback",
    fuel: "Hybrid Car",
    price: "40–45 Lakh",
  },
  {
    id: 15,
    name: "Toyota Corolla Cross",
    tagline: "Hybrid family SUV",
    category: "SUV",
    fuel: "Hybrid Car",
    price: "1.2–1.4 Crore",
  },

  {
    id: 16,
    name: "MG4 EV",
    tagline: "Stylish modern EV",
    category: "Hatchback",
    fuel: "Electric Car",
    price: "90 Lakh–1.0 Crore",
  },
  {
    id: 17,
    name: "Audi e-Tron",
    tagline: "Luxury electric SUV",
    category: "SUV",
    fuel: "Electric Car",
    price: "2.5–3 Crore",
  },
  {
    id: 18,
    name: "BYD Dolphin",
    tagline: "Compact efficient EV",
    category: "Hatchback",
    fuel: "Electric Car",
    price: "70–80 Lakh",
  },
  {
    id: 19,
    name: "Tesla Model 3",
    tagline: "Sleek electric sedan",
    category: "Sedan",
    fuel: "Electric Car",
    price: "1.5–1.8 Crore",
  },
  {
    id: 20,
    name: "Nissan Leaf",
    tagline: "Reliable electric car",
    category: "Hatchback",
    fuel: "Electric Car",
    price: "70–80 Lakh",
  },

  {
    id: 21,
    name: "Suzuki Alto VX CNG",
    tagline: "Small budget car",
    category: "Hatchback",
    fuel: "CNG Car",
    price: "30–35 Lakh",
  },
  {
    id: 22,
    name: "Suzuki Cultus CNG",
    tagline: "Compact and light",
    category: "Hatchback",
    fuel: "CNG Car",
    price: "40–45 Lakh",
  },
  {
    id: 23,
    name: "Suzuki Mehran CNG",
    tagline: "Old economy model",
    category: "Hatchback",
    fuel: "CNG Car",
    price: "20–25 Lakh",
  },
  {
    id: 24,
    name: "Suzuki Bolan CNG",
    tagline: "Family van",
    category: "Van",
    fuel: "CNG Car",
    price: "28–32 Lakh",
  },
  {
    id: 25,
    name: "Suzuki Ravi CNG",
    tagline: "Light commercial pickup",
    category: "Pickup",
    fuel: "CNG Car",
    price: "25–30 Lakh",
  },
];

// Render cars in html
let showCarsCardEl = document.getElementById("show-cars-card");
function render() {
  showCarsCardEl.innerHTML = "";
  for (let car of carArr) {
    let carCardEl = document.createElement("div");
    carCardEl.classList.add("col-md-4", "mb-4");
    carCardEl.innerHTML = `<div class="card">
        <div class="card-header mt-2">${car.name}</div>
        <div class="card-body">
          <h5 class="card-title">${car.tagline} | ${car.category}</h5>
          <p class="card-text">${car.fuel}</p>
          <a href="#" class="btn btn-primary">${car.price}</a>
        </div>
      </div>`;
    showCarsCardEl.appendChild(carCardEl);
  }
}

render();

// Serching and filtering cards rendaring
function filteringCardsShowing(filteringArr) {
  showCarsCardEl.innerHTML = "";
  for (let car of filteringArr) {
    let carCardEl = document.createElement("div");
    carCardEl.classList.add("col-md-4", "mb-4");
    carCardEl.innerHTML = `<div class="card">
        <div class="card-header mt-2">${car.name}</div>
        <div class="card-body">
          <h5 class="card-title">${car.tagline} | ${car.category}</h5>
          <p class="card-text">${car.fuel}</p>
          <a href="#" class="btn btn-primary">${car.price}</a>
        </div>
      </div>`;
    showCarsCardEl.appendChild(carCardEl);
  }
}

// serching
let selectCategoryEl = document.getElementById("selectCategory");
let serchingValEl = document.getElementById("serchingVal");

function searching() {
  let serchingVal = serchingValEl.value.trim().toLowerCase();
  let selectedCategory = selectCategoryEl.value;
  serchingVal = serchingVal.replace(/[^a-zA-Z0-9]/g, "");
  let filteredCars = carArr.filter((car) => {
    return (
      car.name.toLowerCase().includes(serchingVal) &&
      (selectedCategory === "" || car.category === selectedCategory)
    );
  });
  render(filteredCars);
  filteringCardsShowing(filteredCars);
}

selectCategoryEl.addEventListener("change", searching);
serchingValEl.addEventListener("input", searching);
