// Call a public joke API
fetch('https://official-joke-api.appspot.com/random_joke')
  .then(response => response.json()) // Convert response to JSON
  .then(data => {
    // Display the joke
    console.log("Here's a joke:");
    console.log(data.setup);
    console.log(data.punchline);
  })
  .catch(error => {
    console.error('Error fetching the joke:', error);
  });