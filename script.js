    const productList = document.getElementById("product-list");
    const cartDiv = document.getElementById("cart");
    const totalDisplay = document.getElementById("total");

    const products = [
        { id: 1, name: "Bag", price: 5000 },
        { id: 2, name: "Shoe", price: 12000 },
        { id: 3, name: "Watch", price: 8000 }
    ];
    
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    function saveCart() {
        localStorage.setItem("cart", JSON.stringify(cart));
    }
    
    function displayProducts() {
        productList.innerHTML = "";
        products.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
    
        div.innerHTML = `
            <h3>${product.name}</h3>
            <p>₦${product.price}</p>
            <button onclick="addToCart(${product.id})">Add</button>
        `;
        productList.appendChild(div);
        });
    }

        function addToCart(id) {

            const item = cart.find(p => p.id === id);

            if (item) {
            item.quantity += 1;
            } else {
            const product = products.find(p => p.id === id);
        
            // Add it to cart with quantity = 1
            cart.push({ ...product, quantity: 1 });
            }
        
            // Save
            saveCart();
        
            // Refresh cart display
            displayCart();
        }
    
        function displayCart() {
            
            cartDiv.innerHTML = "";
        
            cart.forEach(item => {
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <h4>${item.name}</h4>
                <p>₦${item.price}</p>
                <p>Quantity: ${item.quantity}</p>

                <button onclick="increase(${item.id})">Add</button>
                <button onclick="decrease(${item.id})">Reduce</button>
                <button onclick="removeItem(${item.id})">Remove</button>
            `;
            cartDiv.appendChild(div);
            });
            updateTotal();
        }
        
        function increase(id) {
            const item = cart.find(p => p.id === id);
            item.quantity += 1;
            saveCart();
            displayCart();
        }
        
        function decrease(id) {
            const item = cart.find(p => p.id === id);
            if (item.quantity > 1) {
            item.quantity -= 1;
            } else {
            removeItem(id);
              return; // stop the function 
            }

            saveCart();
            displayCart();
        }

        function removeItem(id) {
            cart = cart.filter(p => p.id !== id);
            saveCart();
            displayCart();
        }

            function updateTotal() {

                let total = 0;
            
                cart.forEach(item => {
                total += item.price * item.quantity;
                });
            
                totalDisplay.textContent = `Total: ₦${total}`;
            }
            displayProducts();
            displayCart(); 