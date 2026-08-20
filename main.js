const cardContainer = document.getElementById("card-container");

function createCard(price, title, imageUrl, imageAlt) {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
        <img src="${imageUrl}" alt="${imageAlt}">
        <div class="product-info">
            <div>
                <p>${price}</p>
                <p>${title}</p>
            </div>
            <figure>
                <img src="../icons/bt_add_to_cart.svg" alt="añadir al carrito">
            </figure>
        </div>
    `;
    cardContainer.appendChild(card);
}

const products = [
    {
        price: "$20.000",
        title: "Mesa de centro",
        imageUrl: "https://www.amoblando.co/uploads/amoblando/product_images/1162/medium/mesa-multifuncional_ZPOPC.jpg",
        imageAlt: "Mesa"
    },
    {
        price: "$150.000",
        title: "Sillón Reclinable",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYm2IMEzSYE44xo_8aPTQTiJ12Og-19OaIKHDj4z_dFQ&s=10",
        imageAlt: "Sillón"
    },
    {
        price: "$85.000",
        title: "Lámpara de Pie",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTWVrNJiOL_sEmUYojtzFXdezKVt5aNfiHX1uvQM66kw&s=10",
        imageAlt: "Lámpara"
    },
    {
        price: "$310.000",
        title: "Sofá Cama 3 Puestos",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4xC0STTz1fr6kzdAJ8wNMjSGnR2PcyQs8Uj_hePjJ6A&s=10",
        imageAlt: "Sofá Cama"
    },
    {
        price: "$45.000",
        title: "Estantería de Madera",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2zr88a2jWAYv1mAP4P-RjMczx2feATReg0vnW-sZE2g&s=10",
        imageAlt: "Estantería"
    },
    {
        price: "$120.000",
        title: "Silla de Escritorio Ergonómica",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLIPwpgNHsEUnl4T2-1vGvWWx5hegklkprTVX-hqHqUA&s=10",
        imageAlt: "Silla"
    },
    {
        price: "$230.000",
        title: "Escritorio Minimalista",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjie7zHB5bg8KyYO5Rgk4-3sH3_6u6HUupFbzdCVOFZw&s=10",
        imageAlt: "Escritorio"
    },
    {
        price: "$450.000",
        title: "Juego de Comedor 4 Puestos",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-LsKcHS2Th8NEowojxZFMWzEOrjzJSdHMtpK0iVAVXw&s=10",
        imageAlt: "Comedor"
    },
    {
        price: "$18.000",
        title: "Cojín Decorativo Pattern",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuDqYOFuk8FcLBl5I7-MIASm4VF92UzB0l6rG85GCaBw&s=10",
        imageAlt: "Cojín"
    },
    {
        price: "$65.000",
        title: "Mesa Auxiliar de Noche",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzOWdfthJ_ceFyVVZKu5wCLL3Me6rPRMcixWKWSXZjDQ&s=10",
        imageAlt: "Mesa Auxiliar"
    },
    {
        price: "$280.000",
        title: "Cama Queen Size Madera",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzRc2Tsw04X2eEzOQavBoIKbihJk6tR8JXEP2PwT0vww&s=10",
        imageAlt: "Cama Queen"
    },
    {
        price: "$95.000",
        title: "Espejo de Pared Marco Dorado",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3qR5TfqVV0dsuBso55lOtnWnhtwauEXsrlrLWsSXNrA&s=10",
        imageAlt: "Espejo"
    },
    {
        price: "$110.000",
        title: "Alfombra Tejida a Mano",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3lcjteqXNrix19E32Q8D3OfFLS7mdc-qihdsAU0meRw&s=10",
        imageAlt: "Alfombra"
    },
    {
        price: "$175.000",
        title: "Credenza Organizadora TV",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmg-m0nk7-Wr9GTB7TrR93ZS0ar2iOa5nSrmOyF9m8_Q&s",
        imageAlt: "Mueble TV"
    },
    {
        price: "$35.000",
        title: "Perchero de Pie Moderno",
        imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfVHknTv4XO-t_fs1YzrkmH8CBFZInjWeOcoihUYWKFQ&s=10",
        imageAlt: "Perchero"
    }
];

products.forEach(product => {
    createCard(product.price, product.title, product.imageUrl, product.imageAlt);
});