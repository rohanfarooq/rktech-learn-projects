const quoteText = document.querySelector("#quote");
const authorText = document.querySelector("#author");
const newQuoteButton = document.querySelector("#new-quote");

const API_URL = "https://dummyjson.com/quotes/random";

async function getQuote() {
  newQuoteButton.disabled = true;
  quoteText.textContent = "Loading...";
  authorText.textContent = "";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    const data = await response.json();
    quoteText.textContent = "\u201C" + data.quote + "\u201D";
    authorText.textContent = "- " + data.author;
  } catch (error) {
    quoteText.textContent = "Couldn't load a quote. Check your connection and try again.";
    console.log(error);
  } finally {
    newQuoteButton.disabled = false;
  }
}

newQuoteButton.addEventListener("click", getQuote);
getQuote();
