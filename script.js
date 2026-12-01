import data from './plants.json' with {type: 'json'}
let plants = JSON.parse(localStorage.getItem('arr')) || data.plants
function render(data){
    const articlesArea = document.getElementById("articlesArea")
    articlesArea.replaceChildren()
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
        image.classList.add("rounded-sm", "shadow-xl")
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
//ajouter part
let idPlant = 1;
const ajouterForm = document.getElementById("ajouterForm")
const ajouterBtn = document.getElementById("ajouterBtn")
const ajouterDialog = document.getElementById("ajouterDialog")
const annulerBtn = document.getElementById("annulerBtn")
const inputName = document.getElementById("inputName")
const inputNameScie = document.getElementById("inputNameScie")
const inputCategory = document.getElementById("category")
const inputExposition = document.getElementById("exposition")
const inputWatering = document.getElementById("watering")
const inputQuantity = document.getElementById("inputQuantity")
const inputPrix= document.getElementById("inputPrix")
const inputImg = document.getElementById("inputImg")
const errName = document.getElementById("errName")
const errNameScie  = document.getElementById("errNameScie")
const errCategory = document.getElementById("errCategory")
const errExpositioin = document.getElementById("errExposition")
const errWatering = document.getElementById("errWatering")
const errQuantity = document.getElementById("errQuantity")
const errPrix = document.getElementById("errPrix")

ajouterBtn.addEventListener("click", function() {
    ajouterDialog.showModal()
})
annulerBtn.addEventListener('click', function(){
    ajouterDialog.close()
})
ajouterForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const regexNom = /^[\p{L}\s'-]+$/u
    let errsTable = [0, 0, 0, 0, 0, 0, 0]
    if(!regexNom.test(inputName.value) || inputName.value.trim() == ""){
        errsTable[0] = 1;
        errName.classList.remove("hidden")
    }
    else{
        errsTable[0] = 0;
        errName.classList.add("hidden")
    }
    if(!regexNom.test(inputNameScie.value) || inputNameScie.value.trim() == ""){
        errNameScie.classList.remove("hidden")
        errsTable[1] = 1;
    }
    else{
        errsTable[1] = 0;
        errNameScie.classList.add("hidden")
    }
    if(!["Aromatique", "Plante d'intérieur", "Arbre fruitier", "Succulente", "Plante ornementale"].includes(inputCategory.value)){
        errsTable[2] = 1;
        errCategory.classList.remove("hidden")
    }
    else{
        errsTable[2] = 0;
        errCategory.classList.add("hidden")
    }
    if(!['Plein soleil', 'Mi-ombre', "o=Ombre", "Lumière indirecte"].includes(inputExposition.value)){
        errsTable[3] = 1;
        errExpositioin.classList.remove("hidden")
    }
    else{
        errsTable[3] = 0;
        errExpositioin.classList.add("hidden")
    }
    if(!["Fréquent", "faible", "Modéré"].includes(inputWatering.value)){
        errsTable[4] = 1;
        errWatering.classList.remove("hidden")
    }
    else{
        errsTable[4] = 0;
        errWatering.classList.add("hidden")
    }
    if(inputQuantity.value <= 0 || inputQuantity.value.trim() == ""){
        errsTable[5] = 1;
        errQuantity.classList.remove("hidden")
    }
    else{
        errsTable[5] = 0;
        errQuantity.classList.add("hidden")
    }
    if(inputPrix.value <= 0 || inputPrix.value.trim() == ""){
        errsTable[6] = 1;
        errPrix.classList.remove("hidden")
    }
    else{
        errsTable[6] = 0;
        errPrix.classList.add("hidden")
    }
    if(!errsTable.includes(1)){
        plants.unshift({
            id: idPlant,
            name: inputName.value,
            scientificName: inputNameScie.value,
            category: inputCategory.value,
            exposition: inputExposition.value,
            watering: inputWatering.value,
            quantity: inputQuantity.value,
            price: inputPrix.value,
            image: inputImg.value
        })
        localStorage.setItem('arr', JSON.stringify(plants))
        render(plants)
        ajouterDialog.close()
        
    }
})
//
console.log(plants);
render(plants)
