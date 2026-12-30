// IMPORT REQUEST
const importForm = document.getElementById("importForm");

if (importForm) {
    importForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const request = {
            id: Date.now(),
            product: document.getElementById("importProduct").value.trim(),
            category: document.getElementById("importCategory").value,
            quantity: Number(document.getElementById("importQuantity").value),
            country: document.getElementById("importCountry").value.trim(),
            price: Number(document.getElementById("importPrice").value || 0),
            description: document.getElementById("importDescription").value.trim(),
            type: "Import",
            status: "Pending"
        };

        if (!request.product || !request.category ||
            !request.country || request.quantity <= 0) {
            document.getElementById("importMessage").textContent =
                "Please enter valid details.";
            return;
        }

        const requests = JSON.parse(
            localStorage.getItem("globalTradeRequests") || "[]"
        );

        requests.push(request);

        localStorage.setItem("globalTradeRequests", JSON.stringify(requests));

        importForm.reset();

        document.getElementById("importMessage").textContent =
            "Import request saved successfully!";
    });
}

// EXPORT REQUEST
const exportForm = document.getElementById("exportForm");

if (exportForm) {
    exportForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const request = {
            id: Date.now(),
            product: document.getElementById("exportProduct").value.trim(),
            category: document.getElementById("exportCategory").value,
            quantity: Number(document.getElementById("exportQuantity").value),
            price: Number(document.getElementById("exportPrice").value),
            country: document.getElementById("exportCountry").value.trim(),
            destination: document.getElementById("destinationCountry").value.trim(),
            description: document.getElementById("exportDescription").value.trim(),
            type: "Export",
            status: "Pending"
        };

        if (!request.product || !request.category ||
            !request.country || !request.destination ||
            !Number.isFinite(request.quantity) || request.quantity <= 0 ||
            !Number.isFinite(request.price) || request.price <= 0) {
            document.getElementById("exportMessage").textContent =
                "Please enter valid details.";
            return;
        }

        const requests = JSON.parse(
            localStorage.getItem("globalTradeRequests") || "[]"
        );

        requests.push(request);

        localStorage.setItem("globalTradeRequests", JSON.stringify(requests));

        exportForm.reset();

        document.getElementById("exportMessage").textContent =
            "Export offer saved successfully!";
    });
}

// ENQUIRY INBOX
const enquiryTable = document.getElementById("enquiryTable");

function displayEnquiries(search = "") {
    if (!enquiryTable) return;

    const requests = JSON.parse(
        localStorage.getItem("globalTradeRequests") || "[]"
    );

    enquiryTable.innerHTML = "";

    const filtered = requests.filter(request =>
        request.product.toLowerCase().includes(search.toLowerCase())
    );

    if (filtered.length === 0) {
        enquiryTable.innerHTML =
            `<tr><td colspan="6">No enquiries found.</td></tr>`;
        return;
    }

    filtered.forEach(request => {
        const row = document.createElement("tr");

        const values = [
            request.type,
            request.product,
            request.description || "No message",
            new Date(request.id).toLocaleDateString(),
            request.status
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const button = document.createElement("button");

        button.textContent = "Mark Responded";

        button.addEventListener("click", function() {
            const allRequests = JSON.parse(
                localStorage.getItem("globalTradeRequests") || "[]"
            );

            const updated = allRequests.map(item =>
                item.id === request.id
                    ? {...item, status: "Responded"}
                    : item
            );

            localStorage.setItem(
                "globalTradeRequests",
                JSON.stringify(updated)
            );

            displayEnquiries(
                document.getElementById("enquirySearch")?.value || ""
            );
        });

        actionCell.appendChild(button);
        row.appendChild(actionCell);
        enquiryTable.appendChild(row);
    });
}

if (enquiryTable) {
    displayEnquiries();
}

const enquirySearch = document.getElementById("enquirySearch");

if (enquirySearch) {
    enquirySearch.addEventListener("input", function() {
        displayEnquiries(this.value);
    });
}

// REPLY FORM
const replyForm = document.getElementById("replyForm");

if (replyForm) {
    replyForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const id = Number(document.getElementById("replyId").value);
        const message = document.getElementById("replyMessage").value.trim();

        const requests = JSON.parse(
            localStorage.getItem("globalTradeRequests") || "[]"
        );

        const exists = requests.some(request => request.id === id);

        document.getElementById("replyStatus").textContent = exists
            ? "Reply recorded in this demo. Messaging API is not connected yet."
            : "Enquiry ID not found.";

        if (exists) replyForm.reset();
    });
}

// ORDER MANAGEMENT
const orderTable = document.getElementById("orderTable");

if (orderTable) {
    const orders = [
        {id: "GT1001", product: "Organic Spices", buyer: "ABC Traders", amount: 1200, status: "Processing"},
        {id: "GT1002", product: "Cotton Fabric", buyer: "Global Stores", amount: 2500, status: "Shipped"},
        {id: "GT1003", product: "Computer Parts", buyer: "Tech Solutions", amount: 1800, status: "Delivered"}
    ];

    function displayOrders() {
        orderTable.innerHTML = "";

        orders.forEach(order => {
            const row = document.createElement("tr");

            [order.id, order.product, order.buyer,
             "$" + order.amount].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const statusCell = document.createElement("td");
            const select = document.createElement("select");

            ["Processing", "Shipped", "Delivered"].forEach(status => {
                const option = document.createElement("option");
                option.value = status;
                option.textContent = status;
                select.appendChild(option);
            });

            select.value = order.status;

            select.addEventListener("change", function() {
                order.status = this.value;
            });

            statusCell.appendChild(select);
            row.appendChild(statusCell);

            const actionCell = document.createElement("td");
            const button = document.createElement("button");

            button.textContent = "Update";
            button.addEventListener("click", function() {
                order.status = select.value;
                alert("Order " + order.id + " status updated to " + order.status);
            });

            actionCell.appendChild(button);
            row.appendChild(actionCell);

            orderTable.appendChild(row);
        });
    }

    displayOrders();
}
