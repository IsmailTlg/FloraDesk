import { plants, render } from "./crud.js";
export {filter}
function filter(){
    const filterBtn = document.getElementById("filterBtn")
    const filterDialog = document.getElementById("filterDialog")
    const submitFilterBtn = document.getElementById('submitFilterBtn')
    const annulerFilterBtn = document.getElementById("annulerFilterBtn")
    //les elements de filtrage
    const filterCategory = document.getElementById("filterCategory")
    const filterType = document.getElementById("filterType")
    const order = document.getElementById("order")
    //
    filterBtn.addEventListener('click', function(){
        filterDialog.showModal()
    })

    submitFilterBtn.addEventListener('click', function(){
        let filtered = [...plants]
        if(filterCategory.value != "ALL"){
            filtered = filtered.filter(element => element.category == filterCategory.value)
        }
        if(filterType.value == 'parPrix'){
            filtered = filtered.sort((a, b) => a.price - b.price)
        }
        if(filterType.value == 'parQuantity'){
            filtered = filtered.sort((a, b) => a.quantity - b.quantity)
        }
        if(filterType.value == 'parNom'){
            filtered = filtered.sort((a, b) => a.name.localeCompare(b.name))
        }
        if(order.value == "desc"){
            filtered = filtered.reverse()
        }
        render(filtered)
        filterDialog.close()
    })
    annulerFilterBtn.addEventListener('click', function(){
        filterDialog.close()
    })
    
}

