// let allDrinks = [];
const drinksContainer = document.getElementById("drinks_container");

async function fetchDrinks(){
    for(let i = 11001; i < 11020; i++){
        const drinkRes = await fetch(
            `https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${i}` // eta amr api link jekhane ekta drink ache, er beshi nai jar jonno loop e protibar i er man barbe oi drinks er id er man barar jonno, but at last api ekta korey ashtase and id change hocche just index 0 ee roie jacche
        );
        const drinks = await drinkRes.json();

        // if(drinks.drinks){
        //     allDrinks.push(drinks.drinks[0]);
        // }
        console.log(drinks);
        displayDrinks(drinks);
    }
    // console.log(allDrinks);
    // const drinksWithDetails = limitDrinks.forEach(drink => ({
    //     ...drink,
    // }))
}

function displayDrinks(drinks){
   drinks.drinks.forEach((drink) => {
    const div = document.createElement("div");
    div.className = "col-md-6, col-lg-4";
    div.innerHTML = `
        <div class="card shadow-sm h-100">
            <img src = "${drink.strDrinkThumb}" class="card-img" alt="Post image">
            <div class="card-body">
                <h4>${drink.strDrink}</h4>
                <p>${drink.strCategory }</p>
            </div>
        </div>
    `;
    drinksContainer.appendChild(div)
   })

}

fetchDrinks();