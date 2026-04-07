// Accordion
const acc = document.querySelectorAll(".accordion");
acc.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    const panel = btn.nextElementSibling;
    panel.style.display = panel.style.display === "block" ? "none" : "block";
  });
});

// Before/After Slider
document.querySelectorAll(".slider-wrapper").forEach(wrapper => {
  const before = wrapper.querySelector(".slider-before");
  const handle = wrapper.querySelector(".slider-handle");

  wrapper.addEventListener("mousemove", e => {
    let rect = wrapper.getBoundingClientRect();
    let x = e.clientX - rect.left;

    if (x < 0) x = 0;
    if (x > rect.width) x = rect.width;

    before.style.width = x + "px";
    handle.style.left = x + "px";
  });
});

// Dark Mode Toggle (optional)
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
