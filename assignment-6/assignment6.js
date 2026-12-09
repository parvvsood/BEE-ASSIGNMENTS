// Product Management API (GET, POST, PUT, PATCH, DELETE)

const BASE_URL = "https://fakestoreapi.com/products";

const productIdInput = document.getElementById("productId");
const productTitleInput = document.getElementById("productTitle");
const productPriceInput = document.getElementById("productPrice");
const productCategorySelect = document.getElementById("productCategory");
const productDescriptionInput = document.getElementById("productDescription");

const actionButtons = document.querySelectorAll(".btn-action");
const responseTitle = document.getElementById("responseTitle");
const statusPill = document.getElementById("statusPill");
const responseViewer = document.getElementById("responseViewer");

function setButtonsDisabled(disabled) {
    actionButtons.forEach((btn) => {
        btn.disabled = disabled;
    });
}

function setStatus(state, label) {
    statusPill.className = `status-pill ${state}`;
    statusPill.textContent = label;
}

function getValidatedId() {
    const id = Number(productIdInput.value);
    if (!Number.isInteger(id) || id < 1) {
        throw new Error("Product ID must be a positive whole number.");
    }
    return id;
}

function getValidatedPrice() {
    const price = Number(productPriceInput.value);
    if (!Number.isFinite(price) || price <= 0) {
        throw new Error("Price must be a valid positive number.");
    }
    return price;
}

/**
 * Shared fetch wrapper for all REST operations so headers, error checks,
 * console logging, and UI rendering remain consistent.
 */
async function sendApiRequest(endpoint, options, methodLabel) {
    setButtonsDisabled(true);
    setStatus("pending", `${methodLabel} Pending...`);
    responseTitle.textContent = `${methodLabel} ${endpoint}`;
    responseViewer.textContent = "Waiting for server response...";

    try {
        const response = await fetch(endpoint, options);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} (${response.statusText})`);
        }

        const data = await response.json();
        console.log(`${methodLabel} Response:`);
        console.log(data);

        setStatus("success", `${response.status} OK`);
        responseViewer.textContent = JSON.stringify(data, null, 2);
        return data;
    } catch (error) {
        console.error(`${methodLabel} Error:`, error.message);
        setStatus("error", "Request Failed");
        responseViewer.textContent = `Error: ${error.message}`;
        return null;
    } finally {
        setButtonsDisabled(false);
    }
}

// ---------------- GET: Read All Products ----------------
async function getProducts() {
    await sendApiRequest(BASE_URL, { method: "GET" }, "GET");
}

// ---------------- POST: Add a New Product ----------------
async function addProduct() {
    const title = productTitleInput.value.trim() || "Wireless Headphones";
    const product = {
        title,
        price: getValidatedPrice(),
        description: productDescriptionInput.value.trim() || "High-fidelity wireless audio device",
        image: "https://i.pravatar.cc",
        category: productCategorySelect.value
    };

    await sendApiRequest(
        BASE_URL,
        {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        },
        "POST"
    );
}

// ---------------- PUT: Completely Update Product ----------------
async function updateProduct() {
    const id = getValidatedId();
    const product = {
        title: productTitleInput.value.trim() || "Updated Product",
        price: getValidatedPrice(),
        description: productDescriptionInput.value.trim() || "This is an updated product",
        image: "https://i.pravatar.cc",
        category: productCategorySelect.value
    };

    await sendApiRequest(
        `${BASE_URL}/${id}`,
        {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        },
        "PUT"
    );
}

// ---------------- PATCH: Update Only Product Price ----------------
async function updatePrice() {
    const id = getValidatedId();
    const partialUpdate = {
        price: getValidatedPrice()
    };

    await sendApiRequest(
        `${BASE_URL}/${id}`,
        {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(partialUpdate)
        },
        "PATCH"
    );
}

// ---------------- DELETE: Delete Product ----------------
async function deleteProduct() {
    const id = getValidatedId();
    await sendApiRequest(`${BASE_URL}/${id}`, { method: "DELETE" }, "DELETE");
}

function handleAction(actionFn) {
    Promise.resolve()
        .then(actionFn)
        .catch((validationError) => {
            setStatus("error", "Invalid Input");
            responseViewer.textContent = `Validation Error: ${validationError.message}`;
            console.error(validationError.message);
        });
}

document.getElementById("getBtn").addEventListener("click", () => handleAction(getProducts));
document.getElementById("postBtn").addEventListener("click", () => handleAction(addProduct));
document.getElementById("putBtn").addEventListener("click", () => handleAction(updateProduct));
document.getElementById("patchBtn").addEventListener("click", () => handleAction(updatePrice));
document.getElementById("deleteBtn").addEventListener("click", () => handleAction(deleteProduct));
