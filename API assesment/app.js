const bodyEl = document.body;
const countryCont = document.querySelector(".container")
const randomBtn = document.querySelector("#randomBtn");
const form = document.querySelector("form");
const searchInput = document.querySelector("#anyCountry")
const toggleMode = document.querySelector("#toggleMode")

let countries = [];
let currentCountryDiv = null;

async function all() {
    const res = await axios.get(`https://restcountries.com/v3.1/all`);

    console.log(res);
    
}

async function fetchCountries() {
    countryCont.innerHTML = ""
    const res = await axios.get(`https://restcountries.com/v3.1/independent?status=true&fields=languages,capital,region,currencies,name,flags,population,maps,timezones,latlng`)

    countries = res.data;

    console.log(countries);
    


    for (const country of countries) {
         let countryDet = document.createElement("div");
    countryDet.classList.add("box")

    const [lat, lng] = country.latlng; 
    let mapImgUrl = `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=4&size=300x200&maptype=mapnik&markers=${lat},${lng},red-pushpin`;


countryDet.innerHTML += `
  <h3>COUNTRY : ${country.name.common}</h3><br>
  <h4><span>${country.timezones}</span></h4>
  <h3>REGION : ${country.region}</h3><br>
  <h3><img height="150px" src="${country.flags.png}"></h3><br>
  <h3>TOTAL POPULATION : <span>${country.population}</span></h3>
  <a href="${country.maps.googleMaps}" target="_blank">View on OpenStreetMap</a>

  <!-- Hidden hover details -->
  <div class="details">
    <p><b>Capital:</b> ${country.capital ? country.capital[0] : "N/A"}</p>
    <p><b>Currency:</b> ${country.currencies ? Object.values(country.currencies)[0].name : "N/A"}</p>
    <p><b>Language(s):</b> ${country.languages ? Object.values(country.languages).join(", ") : "N/A"}</p>
  </div>
`;


    countryCont.appendChild(countryDet);
    currentCountryDiv = countryDet;
    }
    

}


function searchCount() {
    countryCont.innerHTML = ""
    let userInput = searchInput.value.trim().toLowerCase();

    if (!userInput) return;

    // Find a country by name
    let found = countries.find(country => country.name.common.toLowerCase() === userInput);

    if (found) {
        // remove previous country div if exists
        if (currentCountryDiv) {
            currentCountryDiv.remove();
        }

        let countryDet = document.createElement("div");
        countryDet.classList.add("box");



countryDet.innerHTML += `
  <h3>COUNTRY : ${found.name.common}</h3><br>
  <h4><span>${found.timezones}</span></h4>
  <h3>REGION : ${found.region}</h3><br>
  <h3><img height="150px" src="${found.flags.png}"></h3><br>
  <h3>TOTAL POPULATION : <span>${found.population}</span></h3>
  <a href="${found.maps.googleMaps}" target="_blank">View on OpenStreetMap</a>

  <!-- Hidden hover details -->
  <div class="details">
    <p><b>Capital:</b> ${found.capital ? found.capital[0] : "N/A"}</p>
    <p><b>Currency:</b> ${found.currencies ? Object.values(found.currencies)[0].name : "N/A"}</p>
    <p><b>Language(s):</b> ${found.languages ? Object.values(found.languages).join(", ") : "N/A"}</p>
  </div>
`;
        countryCont.appendChild(countryDet);
        currentCountryDiv = countryDet;

        // show back button after a search
        addBackButton();

    } else {
        alert("No country found with that name.");
    }
}

// const toggleMode = document.getElementById("toggleMode");

toggleMode.addEventListener("click", () => {
    bodyEl.classList.toggle("dark-mode");

    if (bodyEl.classList.contains("dark-mode")) {
        toggleMode.innerHTML = "Switch to Light Mode";
        const mainH = document.querySelector("#mainH");
        mainH.style.color = "white"
    } else {
        toggleMode.innerHTML = "Switch to Dark Mode";
        const mainH = document.querySelector("#mainH");
        mainH.style.color = "Black"
    }
});

// I USED CHATGPT TO ADD THIS BACKBUTTON 5MIN TO SUBMISSON TIME PLEASE

function addBackButton() {
    // check if button already exists
    if (document.querySelector("#backBtn")) return;

    const backBtn = document.createElement("button");
    backBtn.id = "backBtn";
    backBtn.innerText = "⬅ Back";
    backBtn.style.marginTop = "20px";
    backBtn.style.padding = "10px 18px";
    backBtn.style.border = "none";
    backBtn.style.borderRadius = "8px";
    backBtn.style.backgroundColor = "#223504";
    backBtn.style.color = "white";
    backBtn.style.fontFamily = "Rubik";
    backBtn.style.cursor = "pointer";
    backBtn.style.transition = "background-color 0.3s ease";

    backBtn.addEventListener("mouseenter", () => {
        backBtn.style.backgroundColor = "#162b17";
    });
    backBtn.addEventListener("mouseleave", () => {
        backBtn.style.backgroundColor = "#223504";
    });

    // when clicked, reload the full country list
    backBtn.addEventListener("click", () => {
        fetchCountries();          // reload countries
        backBtn.remove();          // remove the button after going back
    });

    countryCont.appendChild(backBtn);
}




form.addEventListener("submit", (e) => {
    e.preventDefault();

    searchCount()
})


fetchCountries();



