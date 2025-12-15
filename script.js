const groceries = [
    { name: "Milk", price: 50, image: "milk.jpeg" },
    { name: "Rice", price: 60, image: "rice.jpeg" },
    { name: "Wheat Flour", price: 45, image: "wheat flour.jpeg" },
    { name: "Eggs", price: 7, image: "eggs.jpeg" },
    { name: "Sugar", price: 40, image: "sugar.jpeg" },
    { name: "Salt", price: 20, image: "salt.jpeg" },
    { name: "Tea", price: 80, image: "tea.jpeg" }, 
    { name: "Coffee", price: 90, image: "coffee.jpeg" },
    { name: "Butter", price: 120, image: "butter.jpeg" },
    { name: "Cheese", price: 150, image: "cheese.jpeg" },
    { name: "Yogurt", price: 50, image: "yogurt.jpeg" },
    { name: "Pasta", price: 70, image: "pasta.jpeg" },
    { name: "Noodles", price: 50, image: "noodles.jpeg" },
    { name: "Chocolates", price: 60, image: "chocalates.jpeg" },
    { name: "Biscuits", price: 30, image: "biscuits.jpeg" },
    { name: "Jam", price: 75, image: "jam.jpeg" },
    { name: "Honey", price: 110, image: "honey.jpeg" },
    { name: "Fruits", price: 100, image: "fruits.jpeg" },
    { name: "Vegetables", price: 90, image: "vegetables.jpeg" },
];

const cart = [];
function displayGroceries(filteredGroceries = groceries) {
    const groceryList = document.getElementById("grocery-list");
    groceryList.innerHTML = "";

    filteredGroceries.forEach((item, index) => {
        const groceryItem = document.createElement("div");
        groceryItem.classList.add("grocery-item");
        groceryItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <button onclick="addToCart(${index})">Add to Cart</button>
        `;
        groceryList.appendChild(groceryItem);
    });
}

function addToCart(index) {
    const selectedItem = groceries[index];
    cart.push(selectedItem);
    updateCart();
}

function updateCart() {
    const cartContainer = document.getElementById("cart");
    const totalPriceElement = document.getElementById("total-price");

    cartContainer.innerHTML = "";
    let totalPrice = 0;

    cart.forEach((item, index) => {
        const cartItem = document.createElement("div");
        cartItem.classList.add("grocery-item");
        cartItem.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ₹${item.price}</p>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartContainer.appendChild(cartItem);
        totalPrice += item.price;
    });

    totalPriceElement.innerText = totalPrice;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function viewProfile() {
    alert("User Profile: Manusha");
}

function logout() {
    window.location.href = "register.html"; 
}

function searchItem() {
    const searchValue = document.getElementById("search").value.toLowerCase();
    const filteredGroceries = groceries.filter(item =>
        item.name.toLowerCase().includes(searchValue)
    );

    const message = document.getElementById("search-message");

    if (filteredGroceries.length === 0) {
        message.textContent = "No grocery item found.";
        document.getElementById("grocery-list").innerHTML = ""; // Clear the list if no match
    } else {
        message.textContent = "";
        displayGroceries(filteredGroceries);
    }
}

displayGroceries();