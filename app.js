// let allDrinks = [];
const drinksContainer = document.getElementById("drinks_container");
const inputValue = document.getElementById("search_input");
const searchBtn = document.getElementById("search_btn");


async function fetchDrinks() {
    for (let i = 11001; i < 11020; i++) {
        const drinkRes = await fetch(
            `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${i}` // eta amr api link jekhane ekta drink ache, er beshi nai jar jonno loop e protibar i er man barbe oi drinks er id er man barar jonno, but at last api ekta korey ashtase and id change hocche just index 0 ee roie jacche
        );
        const drinks = await drinkRes.json();
        console.log(drinks);
        displayDrinks(drinks);
    }
    // console.log(allDrinks);
    // const drinksWithDetails = limitDrinks.forEach(drink => ({
    //     ...drink,
    // }))
}
fetchDrinks();


function displayDrinks(drinks) {
    drinks.drinks.forEach((drink) => {
        const div = document.createElement("div");
        div.className = "col-md-6 col-lg-4 mb-4";
        div.innerHTML = `
    <div class="card shadow-sm h-100">
        <img src="${drink.strDrinkThumb}"
             class="card-img-top"
             alt="${drink.strDrink}">
        <div class="card-body">
            <h4>${drink.strDrink}</h4>
            <p>${drink.strCategory}</p>
            <p>${drink.strInstructions.slice(0, 15)}...</p>
        <div class="add_details">
            <button class="btn btn-primary" onClick = "handleAddToCart('${drink.strDrink}', '${drink.strDrinkThumb}')">
                Add to Group
            </button>
            <button class="btn btn-info" onclick="handleDetails('${drink.idDrink}')">
                Details
            </button>
        </div>
        </div>
    </div>
`;
        drinksContainer.appendChild(div)
    })

}

const handleAddToCart = (name, img) => {
    const drinkCount = document.getElementById("drink_count").innerText;
    let convertCount = parseInt(drinkCount);
    if (convertCount < 7) {
        convertCount = convertCount + 1;
        document.getElementById("drink_count").innerText = convertCount;

        const cartContainer = document.getElementById("cart_container");
        const div = document.createElement("div");
        div.classList.add("cart-info");
        div.innerHTML = `
        <p style="padding-left: 10px;">${convertCount}.</p>
        <img class="circle_img" src="${img}" alt="${name}">
        <p style="padding-left: 20px;">${name}</p>
    `;

        cartContainer.appendChild(div)
    }
    else {
        // it not possible
        alert("Maximum 7 drinks allowed!");
    }

}

const handleDetails = async (id) => {
    const res = await fetch(
        `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await res.json();
    const drink = data.drinks[0];

    const modalBody = document.getElementById("modal_body");
    const modalTitle = document.getElementById("modal_title");

    modalTitle.innerText = drink.strDrink;

    modalBody.innerHTML = `
        <img src="${drink.strDrinkThumb}" 
             class="img-fluid mb-3" style="border-radius: 12px;" 
             alt="${drink.strDrink}">
        <p><strong>Drink Name:</strong> ${drink.strDrink}</p>
        <p><strong>Category:</strong> ${drink.strCategory}</p>
        <p><strong>Alcoholic:</strong> ${drink.strAlcoholic}</p>
        <p><strong>Glass:</strong> ${drink.strGlass}</p>
        <p><strong>Drink ID:</strong> ${id}</p>
        <p><strong>Instructions:</strong> ${drink.strInstructions}</p>
    `;

    $("#detailsModal").modal("show");
};

const searchDrink = async (inputText) => {
    drinksContainer.innerHTML = " ";
    let found = false;
    for (let i = 11001; i < 11020; i++) {
        const res = await fetch(
            `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${i}`
        );
        const data = await res.json();

        if (data.drinks) {
            const drink = data.drinks[0];
            if (inputText.toLowerCase() == drink.strDrink.toLowerCase()) {
                displayDrinks(data);
                found = true;
                break;
            }
        }

    }

    if (!found) {
        drinksContainer.innerHTML = `
            <h3 class="text-center text-danger mt-4">
                No Drinks Found!
            </h3>
        `;
    }

}

searchBtn.addEventListener("click", () => {
    const inputText = inputValue.value.trim();
    if (inputText == "") {
        drinksContainer.innerHTML = `
            <h3 class="text-center text-warning">
                Please enter a drink name!
            </h3>
        `;
        return;
    }
    searchDrink(inputText);
})



// searchInput.addEventListener("keypress", (event) => {
//     if (event.key === "Enter") {
//         searchBtn.click();
//     }
// });
