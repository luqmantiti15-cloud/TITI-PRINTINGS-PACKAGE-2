
// PRODUCT FILTERING

function filterProducts(category) {

    const products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}



// OPEN GALLERY

function openGallery() {

    document.getElementById("galleryOverlay").style.display = "flex";

}



// CLOSE GALLERY

function closeGallery() {

    document.getElementById("galleryOverlay").style.display = "none";

}



// CLOSE GALLERY WHEN CLICKING OUTSIDE

document.getElementById("galleryOverlay").addEventListener("click", function(event) {

    if (event.target === this) {

        closeGallery();

    }

});



// CLOSE GALLERY USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeGallery();

    }

});



// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent = new Date().getFullYear();
