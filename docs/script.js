
const demo = document.querySelector(".demo");

let processing = false;

demo.addEventListener("click", () => {

  if (processing) return;

  processing = true;

  // Start animation
  demo.classList.add("s--processing");

  // Prevent another click during animation
  demo.disabled = true;

  // Wait until the confirmation animation finishes
  setTimeout(() => {

    demo.classList.remove("s--processing");

    demo.disabled = false;

    processing = false;

  }, 10000);

});
