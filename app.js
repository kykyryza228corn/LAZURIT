const searchInput = document.getElementById("searchInput");

const products = document.querySelectorAll(".product");

const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    let count = 0;

    products.forEach(function(product) {

        
        const productText = product.textContent.toLowerCase();

        
        if (productText.includes(searchText)) {

            product.style.display = "";

            count++;

        } else {

            product.style.display = "none";

        }

    });


    noResults.hidden = count > 0;

});


function selectProduct(productName) {

    const select = document.getElementById("productSelect");

    select.value = productName;

    document.getElementById("request").scrollIntoView({
        behavior: "smooth"
    });

}


const form = document.getElementById("requestForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = form.elements["name"].value.trim();

    const phone = form.elements["phone"].value.trim();

    const product = form.elements["product"].value;

    const message = document.getElementById("message");

    if (!name || !phone || !product) {

        message.textContent = "Заполните все обязательные поля!";

        return;

    }

    message.textContent =
        "Спасибо, " + name +
        "! Ваша заявка на товар «" + product +
        "» успешно подготовлена.";

    form.reset();

});