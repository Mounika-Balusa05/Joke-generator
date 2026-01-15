async function getJoke() {
  const jokeElement = document.getElementById("joke");
  jokeElement.innerText = "Loading...";

  try {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
    const data = await response.json();
    jokeElement.innerText = data.joke;
  } catch (error) {
    jokeElement.innerText = "Error getting joke";
  }
}
