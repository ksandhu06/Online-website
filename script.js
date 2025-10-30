// ================================
// Text-to-Speech
// ================================
const readBtn = document.getElementById("readBtn");
const stopBtn = document.getElementById("stopBtn");
const speech = new SpeechSynthesisUtterance();

readBtn?.addEventListener("click", () => {
  speech.text = document.body.innerText;
  window.speechSynthesis.speak(speech);
});

stopBtn?.addEventListener("click", () => {
  window.speechSynthesis.cancel();
});

// ================================
// Slideshow Functionality
// ================================
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
let slideTimer;

function showSlides() {
  slides.forEach(slide => (slide.style.display = "none"));
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
    slideTimer = setTimeout(showSlides, 3500);
  }
}

if (slides.length > 0) {
  showSlides();
  const slideshow = document.querySelector(".slideshow-container");
  slideshow.addEventListener("mouseenter", () => clearTimeout(slideTimer));
  slideshow.addEventListener("mouseleave", () => showSlides());
}

// ================================
// Checkout Page Cart Functionality
// ================================

// Ensure checkout elements exist
const cartBox = document.querySelector(".cart-box");
const addBtns = document.querySelectorAll(".add-btn");
const checkoutBtn = document.querySelector(".checkout-btn");

// Add product to cart
if (cartBox && addBtns.length > 0) {
  addBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const productDiv = btn.parentElement;
      const name = productDiv.querySelector("h3").innerText;
      const price = productDiv.querySelector("p").innerText;
      const imgSrc = productDiv.querySelector("img")?.src || "";

      // Create new cart item
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
        <img src="${imgSrc}" alt="${name}" class="cart-img" />
        <div class="cart-details">
          <p class="cart-name">${name}</p>
          <p class="cart-price">${price}</p>
          <p>Quantity: <input type="number" value="1" min="1" class="qty-input" /></p>
        </div>
      `;
      cartBox.insertBefore(cartItem, checkoutBtn);
      alert(`${name} added to cart!`);
    });
  });
}

// Checkout button functionality
checkoutBtn?.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent default form submit
  alert("Thank you for your purchase! 🎉");
});
// ================================
// Buy Now Button Functionality
// ================================
const buyBtns = document.querySelectorAll(".buy-btn");

buyBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const productDiv = btn.parentElement;
    const productName = productDiv.querySelector("h3").innerText;
    const productPrice = productDiv.querySelector("p").innerText;

    // Action when user clicks Buy Now
    alert(`You selected "${productName}" for ${productPrice}.\nRedirecting to checkout...`);

    // Optional: redirect to checkout page
    // window.location.href = "checkout.html";
  });
});
