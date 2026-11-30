import data from './plants.json' with {type: 'json'}
let plants = data.plants
function render(data){
    const articlesArea = document.getElementById("articlesArea")
    data.forEach(element => {
        //declaring card and its elements
        const card = document.createElement('div')
        const image = document.createElement("img")
        const name = document.createElement("h3")
        const scieName = document.createElement('p')
        const category = document.createElement("p")
        const exposition = document.createElement("p")
        const watering = document.createElement('p')
        const quantity = document.createElement('p')
        const price = document.createElement('p')
        //adding content to the elements
        image.src =  element.image
        image.setAttribute('width', '150')
        name.textContent = `Nom: ${element.name}`
        scieName.textContent = `Nom Scientifique: ${element.scientificName}`
        category.textContent = `Catégorie: ${element.category}`
        exposition.textContent = `Exposition: ${element.exposition}`
        watering.textContent = `Arrosage: ${element.watering}`
        quantity.textContent = `Quantité: ${element.quantity}`
        price.textContent = `Prix: ${element.price} MAD`
        //styling elements
        name.classList.add('font-bold', 'text-xl')
        price.classList.add('font-bold')
        //Styling the card (cardsArea already syled in html)
        card.className = "flex flex-col gap-2 border rounded-sm shadow-xl justify-center items-center p-4 bg-amber-700"
        //appending the children to the card then the card to the cardsArea
        card.append(image, name, scieName, category, exposition, 
            watering, quantity, price)
        articlesArea.appendChild(card)
    })
}
render(plants)
