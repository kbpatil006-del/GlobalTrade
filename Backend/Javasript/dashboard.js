// Get saved products
function getProducts() {
    return JSON.parse(localStorage.getItem("globalTradeProducts")) || [];
}

// Save products
function saveProducts(products) {
    localStorage.setItem("globalTradeProducts", JSON.stringify(products));
}

// ADD PRODUCT FORM
const productForm = document.getElementById("productForm");

if (productForm) {
    productForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const product = {
            id: Date.now(),
            name: document.getElementById("productName").value.trim(),
            category: document.getElementById("productCategory").value,
            price: Number(document.getElementById("productPrice").value),
            quantity: Number(document.getElementById("productQuantity").value),
            country: document.getElementById("productCountry").value.trim(),
            description: document.getElementById("productDescription").value.trim()
        };

        if (!product.name || !product.category || !product.country ||
            !Number.isFinite(product.price) || product.price <= 0 ||
            !Number.isFinite(product.quantity) || product.quantity <= 0) {
            document.getElementById("productMessage").textContent =
                "Please enter valid product details.";
            return;
        }

        const products = getProducts();
        products.push(product);
        saveProducts(products);

        productForm.reset();

        document.getElementById("productMessage").textContent =
            "Product added successfully!";

    });
}

// DISPLAY PRODUCTS
const productTable = document.getElementById("productTable");

function displayProducts(searchText = "") {
    if (!productTable) return;

    const products = getProducts();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    productTable.innerHTML = "";

    if (filteredProducts.length === 0) {
        productTable.innerHTML =
            `<tr><td colspan="6">No products found. Add a product first.</td></tr>`;
        return;
    }

    filteredProducts.forEach(product => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = product.name;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = product.category;

        const priceCell = document.createElement("td");
        priceCell.textContent = "$" + product.price;

        const quantityCell = document.createElement("td");
        quantityCell.textContent = product.quantity;

        const countryCell = document.createElement("td");
        countryCell.textContent = product.country;

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function () {
            const updatedProducts = getProducts().filter(
                item => item.id !== product.id
            );

            saveProducts(updatedProducts);
            displayProducts(
                document.getElementById("productSearch")?.value || ""
            );
        });

        actionCell.appendChild(deleteButton);

        row.append(
            nameCell,
            categoryCell,
            priceCell,
            quantityCell,
            countryCell,
            actionCell
        );

        productTable.appendChild(row);
    });
}

if (productTable) {
    displayProducts();
}

// SEARCH PRODUCTS
const productSearch = document.getElementById("productSearch");

if (productSearch) {
    productSearch.addEventListener("input", function () {
        displayProducts(this.value);
    });
}
