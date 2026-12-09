const houses = document.querySelectorAll(".house");
const litCountOutput = document.querySelector("#lit-count");
let litCount = 0;

for (const house of houses) {
  house.addEventListener("click", () => {
    if (house.getAttribute("aria-pressed") === "true") {
      return;
    }

    house.setAttribute("aria-pressed", "true");
    litCount += 1;
    litCountOutput.textContent = `${litCount} of ${houses.length} houses lit`;
  });
}
