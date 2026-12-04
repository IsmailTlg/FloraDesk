import { plants, render } from "./crud.js";
export function search(){
    const inputSearch = document.getElementById("searchBar")
    inputSearch.addEventListener('input', function(){
        render(plants.filter(plant => plant.name.toLowerCase().trim().includes(inputSearch.value.toLowerCase().trim())))
    })
}
