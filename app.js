// LOADER

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {
        loader.style.display = "none";
    }

});

// MENU SCROLL

function scrollToMenu() {

    const menu = document.querySelector("#menu");

    if (menu) {

        menu.scrollIntoView({

            behavior: "smooth"

        });

    }

}

// CLOCK

function updateClock() {

    const clock = document.getElementById("clock");

    if (clock) {

        const now = new Date();

        clock.innerHTML =
            now.toLocaleTimeString();

    }

}

updateClock();

setInterval(updateClock, 1000);

// NAVBAR

const menuBtn =
    document.querySelector(".menu-btn");

const navbar =
    document.querySelector(".navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

    });

}

// SEARCH FUNCTIONALITY

const searchInput =
    document.getElementById("searchInput");

const foodCards =
    document.querySelectorAll(".food-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        let searchValue =
            searchInput.value.toLowerCase();

        foodCards.forEach((card) => {

            let titleElement =
                card.querySelector("h3");

            let descriptionElement =
                card.querySelector("p");

            let foodName =
                titleElement
                    ? titleElement.innerText.toLowerCase()
                    : "";

            let foodDescription =
                descriptionElement
                    ? descriptionElement.innerText.toLowerCase()
                    : "";

            if (
                foodName.includes(searchValue) ||
                foodDescription.includes(searchValue)
            ) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

}

// FILTER

const filterBtns =
    document.querySelectorAll(".filter-btn");

filterBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        const activeBtn =
            document.querySelector(".filter-btn.active");

        if (activeBtn) {

            activeBtn.classList.remove("active");

        }

        btn.classList.add("active");

        const filter =
            btn.dataset.filter;

        foodCards.forEach((card) => {

            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});

// DARK MODE

const themeToggle =
    document.querySelector(".theme-toggle");

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

    });

}

// CART

const cartSidebar =
    document.getElementById("cartSidebar");

const cartIcon =
    document.querySelector(".cart-icon");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartTotal =
    document.getElementById("cartTotal");

const cartCount =
    document.getElementById("cart-count");

let total = 0;

let count = 0;

if (cartIcon && cartSidebar) {

    cartIcon.addEventListener("click", () => {

        cartSidebar.classList.add("active");

    });

}

if (closeCart && cartSidebar) {

    closeCart.addEventListener("click", () => {

        cartSidebar.classList.remove("active");

    });

}

document.querySelectorAll(".add-cart")
    .forEach((button) => {

        button.addEventListener("click", () => {

            const card =
                button.closest(".food-card");

            if (!card) return;

            const titleElement =
                card.querySelector("h3");

            const priceElement =
    card.querySelector(".price");

            const title =
                titleElement
                    ? titleElement.textContent
                    : "Item";

            const price =
                priceElement
                    ? priceElement.textContent
                    : "Rs 0";

            const numericPrice =
                parseFloat(
                    price.replace("Rs ", "")
                );

            total += numericPrice;

            count++;

            if (cartTotal) {

                cartTotal.innerHTML =
                    `Rs ${total.toFixed(2)}`;

            }

            if (cartCount) {

                cartCount.innerHTML =
                    count;

            }

            const item =
                document.createElement("div");

            item.classList.add("cart-item");

            item.innerHTML = `

                <div>

                    <h4>${title}</h4>

                    <p>${price}</p>

                </div>

                <button class="remove-item">

                    X

                </button>

            `;

            if (cartItems) {

                cartItems.appendChild(item);

            }

            const removeBtn =
                item.querySelector(".remove-item");

            if (removeBtn) {

                removeBtn.addEventListener("click", () => {

                    item.remove();

                    total -= numericPrice;

                    count--;

                    if (cartTotal) {

                        cartTotal.innerHTML =
                            `$${total.toFixed(2)}`;

                    }

                    if (cartCount) {

                        cartCount.innerHTML =
                            count;

                    }

                });

            }

            showToast();

        });

    });

// CHECKOUT

const checkoutBtn =
    document.querySelector(".checkout-btn");

const checkoutModal =
    document.getElementById("checkoutModal");

const closeCheckout =
    document.getElementById("closeCheckout");

if (checkoutBtn && checkoutModal) {

    checkoutBtn.addEventListener("click", () => {

        if (count === 0) {

            alert("Your cart is empty!");

            return;

        }

        checkoutModal.classList.add("active");

    });

}

if (closeCheckout && checkoutModal) {

    closeCheckout.addEventListener("click", () => {

        checkoutModal.classList.remove("active");

    });

}

// TOAST

function showToast() {

    const toast =
        document.getElementById("toast");

    if (!toast) return;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}

// CONTACT FORM

const contactForm =
    document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}
const watchBtn =
document.querySelector(".secondary-btn");

if(watchBtn){

    watchBtn.addEventListener("click",()=>{

        window.open(
            "https://youtube.com",
            "_blank"
        );

    });

}