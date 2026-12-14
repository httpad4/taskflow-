const button = document.getElementById("hello-btn");
const output = document.getElementById("output");

button.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/hello");
    const data = await response.json();
    output.textContent = `${data.message} (${data.time})`;
  } catch (error) {
    output.textContent = "Could not reach the server.";
  }
});

