// Connect to the APIs and make it happen :)

//First define all the const's
const dogOutput = document.getElementById('dog-output');
const catOutput = document.getElementById('cat-output');
const weatherOutput = document.getElementById('weather-output');
const currencyOutput = document.getElementById('currency-output');
const jokeOutput = document.getElementById('joke-output');
const movieOutput = document.getElementById('movie-output');
const githubOutput = document.getElementById('github-output');
const meatOutput = document.getElementById('meat-output');

// DOGS - https://dog.ceo/api/breeds/image/random
// CATS - https://api.thecatapi.com/v1/images/search
// WEATHER - GET https://dataservice.accuweather.com/currentconditions/v1/{locationKey}
// FOREX - https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json
// JOKE - https://geek-jokes.sameerkumar.website/api?format=json
// GITHUB USER - https://api.github.com/users/carlo89p
// MOVIE - https://api.themoviedb.org/3/trending/movie/day?api_key=4cbea7e9bc578c806afbb1861f1b1bd8
// CURRENCY - https://apilayer.net/api/live?access_key=eeec97befbeb8811567c7cc59892a51a&currencies=EUR&source=USD&format=1
// MEAT - https://baconipsum.com/api/?type=meat-and-filler

//STANDARD RECIPE

// async function getXXXXXX() {
//   const response = await fetch('XXXXXXXXX');
//   const data = await response.json();
//   XXXXXXXOutput.innerHTML = `<h3>XXXXXXXXX</h3>`;
//   XXXXXXXOutput.innerHTML += `<p>XXXXXXXXX</p>`;
//   console.log(data);
// }

// Dog API
async function getDogImage() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random');
  const data = await response.json();
  dogOutput.innerHTML = `<img src="${data.message}" alt="Random Dog">`;
  console.log(data);
}

//Cat API
async function getCatImage() {
  const response = await fetch('https://api.thecatapi.com/v1/images/search');
  const data = await response.json();
  catOutput.innerHTML = `<img src="${data[0].url}" alt="Random Cat">`;
  console.log(data);
}

//Joke
async function getJoke() {
  const response = await fetch(
    'https://geek-jokes.sameerkumar.website/api?format=json'
  );
  const data = await response.json();
  jokeOutput.innerHTML = `<p>${data.joke}</p>`;
  console.log(data);
}

//Weather API
async function getWeather() {
  const response = await fetch(
    'https://api.open-meteo.com/v1/forecast?latitude=36.8506&longitude=-76.2859&current_weather=true'
  );
  const data = await response.json();
  weatherOutput.innerHTML = `<h3>Norfolk, VA</h3>`;
  weatherOutput.innerHTML += `<p>Temp:${data.current_weather.temperature}°C</p>`;
  weatherOutput.innerHTML += `<p>Wind:${data.current_weather.windspeed}km/h</p>`;
  weatherOutput.innerHTML += `<p>Wind direction:${data.current_weather.winddirection}°</p>`;
  console.log(data);
}

//Github
async function getGitHubUser() {
  const response = await fetch('https://api.github.com/users/carlo89p');
  const data = await response.json();
  githubOutput.innerHTML = `<h3>${data.name}</h3>`;
  githubOutput.innerHTML += `<p>${data.public_repos} public repos</p>`;

  console.log(data);
}

//Movies
async function getMovie() {
  const response = await fetch(
    'https://api.themoviedb.org/3/trending/movie/day?api_key=4cbea7e9bc578c806afbb1861f1b1bd8'
  );
  const data = await response.json();

  //loop it and show a total of 5 movies
  movieOutput.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const movie = data.results[i];
    movieOutput.innerHTML += `<p>${movie.title}</p>`;
  }
  console.log(data);
}

//Currency
async function getExchangeRates() {
  const response = await fetch(
    'https://apilayer.net/api/live?access_key=eeec97befbeb8811567c7cc59892a51a&currencies=EUR&source=USD&format=1'
  );
  const data = await response.json();
  currencyOutput.innerHTML = `<p>USD to EUR: ${data.quotes.USDEUR}</p>`;
  console.log(data);
}

//Meat
async function getMeat() {
  const response = await fetch(
    'https://baconipsum.com/api/?type=meat-and-filler'
  );
  const data = await response.json();
  meatOutput.innerHTML = `<p>${data[0]}</p>`;
  console.log(data);
}
