const form = document.getElementById("productForm");
const tableBody = document.getElementById("productTableBody");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const product = document.getElementById("productName").value;
    const price = document.getElementById("price").value;
    const category = document.getElementById("category").value;
    const stock = document.getElementById("stock").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${product}</td>
        <td>₹${price}</td>
        <td>${category}</td>
        <td>${stock}</td>
        <td><button class="deleteBtn">Delete</button></td>
    `;

    tableBody.appendChild(row);

    form.reset();
});

tableBody.addEventListener("click", function (e) {

    if (e.target.classList.contains("deleteBtn")) {
        e.target.parentElement.parentElement.remove();
    }

});