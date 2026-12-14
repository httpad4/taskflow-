const button = document.getElementById("hello-btn");
const output = document.getElementById("output");

const nameButton = document.getElementById("name-btn");
const output2 = document.getElementById("output2");


button.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/hello");
    const data = await response.json();
    output.textContent = `${data.message} (${data.time})`;
  } catch (error) {
    output.textContent = "Could not reach the server.";
  }
});

nameButton.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/about");
    const data = await response.json();
    output2.textContent = `${data.message} (${data.time})`;
  } catch (error) {
    output2.textContent = "Could not reach the server.";
  }
});
