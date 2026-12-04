// import data from './plants.json' with {type: 'json'}
export {plants, render}
import { search } from "./search.js"
import { filter } from "./filtrer.js"
async function getData(){
    const response = fetch("data/plants.json")
    return (await response).json()
}
let response = await getData()
let plants = JSON.parse(localStorage.getItem('arr')) || response.plants

console.log(plants)
const articlesArea = document.getElementById("articlesArea")
function render(data){
    articlesArea.replaceChildren()
    if(data.length == 0){
        console.log("empty");
        
        const emptyMsg = document.createElement("p")
        emptyMsg.textContent = 'AUCUN PLANTE TROUVEZ !'
        emptyMsg.className = "md:text-7xl text-4xl flex justify-center items-center col-span-4 font-bold text-amber-600 w-full mt-8"
        articlesArea.appendChild(emptyMsg)
    }
    data.forEach(element => {
        //declaring card and its elements
        const card = document.createElement('article')
        const image = document.createElement("img")
        const name = document.createElement("h3")
        const scieName = document.createElement('p')
        const category = document.createElement("p")
        const exposition = document.createElement("p")
        const watering = document.createElement('p')
        const quantity = document.createElement('p')
        const price = document.createElement('p')
        const btnDiv = document.createElement('div')
        const modifierBtn = document.createElement('button')
        const supprimerBtn = document.createElement('button')
        modifierBtn.id = "modifierBtn"
        supprimerBtn.id = "supprimerBtn"     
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
        supprimerBtn.textContent = "supprimer"
        modifierBtn.textContent = "modifier"
        btnDiv.append(supprimerBtn, modifierBtn)
        //styling elements
        name.classList.add('font-bold', 'text-xl')
        price.classList.add('font-bold')
        btnDiv.className = "flex justify-center items-center gap-2" 
        modifierBtn.className = "bg-blue-500 border p-1 rounded-sm hover:cursor-pointer hover:bg-blue-600"
        supprimerBtn.className = "bg-red-500 border p-1 rounded-sm hover:cursor-pointer hover:bg-red-600"
        //Styling the card (cardsArea already syled in html)
        card.className = "flex flex-col gap-2 border rounded-sm shadow-xl justify-center items-center p-4 bg-amber-700"
        //appending the children to the card then the card to the cardsArea
        card.append(image, name, scieName, category, exposition, 
            watering, quantity, price, btnDiv)
        //adding mark for elements with stock lower than 5
        if(element.quantity <=5){
            const indicateur = document.createElement('p')
            indicateur.textContent = "Stock Critique"
            indicateur.classList.add("text-red-500", "text-xs", "bg-black", "p-2", "rounded-sm")
            card.appendChild(indicateur)
        }

        articlesArea.appendChild(card)
    })
}
//ajouter part
let idPlant = 1;
const ajouterForm = document.getElementById("ajouterForm")
const ajouterBtn = document.getElementById("ajouterBtn")
const ajouterDialog = document.getElementById("ajouterDialog")
const annulerBtn = document.getElementById("annulerBtn")
const submitBtn = document.getElementById("submitBtn")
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
let errsTable = [0, 0, 0, 0, 0, 0, 0]

ajouterBtn.addEventListener("click", function() {
    submitBtn.textContent = "Ajouter"
    inputName.value = ""
    inputNameScie.value = ""
    inputCategory.value = ""
    inputExposition.value = ""
    inputWatering.value = ""
    inputQuantity.value = ""
    inputPrix.value = ""
    inputImg.value = ""
    ajouterDialog.showModal()
})
annulerBtn.addEventListener('click', function(){
    ajouterDialog.close()
})
ajouterForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const regexNom = /^[\p{L}\s'-]+$/u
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
        if(submitBtn.textContent == "Ajouter"){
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
        }
        if(submitBtn.textContent == "Modifier"){
            let index = plants.findIndex(plant => plant.name == inputName.value)
            plants.splice(index, 1, {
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
        }
        localStorage.setItem('arr', JSON.stringify(plants))
        render(plants)
        ajouterDialog.close()
    }
})
//
//modifier/supprimer element part
articlesArea.addEventListener('click', (event) => {
    if(event.target.tagName == "BUTTON"){
        const parent = event.target.closest('article')
        let index = plants.findIndex(plant => plant.name == parent.querySelector('h3').textContent.slice(5))
        if(event.target.textContent == "modifier"){
            inputName.value = plants[index].name
            inputNameScie.value = plants[index].scientificName
            inputCategory.value = plants[index].category
            inputExposition.value = plants[index].exposition
            inputWatering.value = plants[index].watering
            inputQuantity.value = plants[index].quantity
            inputPrix.value = plants[index].price
            inputImg.value = plants[index].image
            submitBtn.textContent = "Modifier"
            ajouterDialog.showModal()
        }
        if(event.target.textContent == "supprimer"){
            const confirmerDialog = document.getElementById("confirmerDialog")
            confirmerDialog.showModal()
            console.log(index)
            confirmerDialog.addEventListener('click', (event) => {
                if(event.target.textContent == "Confirmer"){
                    plants.splice(index, 1)
                    localStorage.setItem('arr', JSON.stringify(plants))
                    renderTableauBord()
                    render(plants)
                    confirmerDialog.close()
                }
                if(event.target.textContent == "Annuler"){
                    confirmerDialog.close()
                }
            })
        }
        localStorage.setItem('arr', JSON.stringify(plants))
        render(plants)
    }
})
//

//Partie de Tableau de Bord
function renderTableauBord(){
    const nbrReference = document.getElementById("nbrReference")
    const quantityEnStock = document.getElementById("quantityEnStock")
    const valeurTotal = document.getElementById("valeurTotal")
    nbrReference.textContent = plants.length + " Plantes"
    quantityEnStock.textContent = plants.reduce((acc, current) => {
        return acc + current.quantity
    }, 0) + " Pieces"
    valeurTotal.textContent = plants.reduce((acc, current) => {
        return acc + (current.quantity * current.price)
    }, 0) + " MAD"
}
//
renderTableauBord()
render(plants)

search()
filter()
