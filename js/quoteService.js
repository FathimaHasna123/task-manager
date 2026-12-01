export async function fetchDailyQuote() {
  const quoteTextEl = document.getElementById("quoteText");
  const quoteAuthorEl = document.getElementById("quoteAuthor");

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error("Could not fetch quote from API");
    }

    const data = await response.json();
    quoteTextEl.textContent = "${data.quote}";
    quoteAuthorEl.textContent = - "${data.author}";
  } catch (error) {
    quoteTextEl.textContent = "Stay consistent and keep learning every day.";
    quoteAuthorEl.textContent = "- Daily Reminder";
  }
}