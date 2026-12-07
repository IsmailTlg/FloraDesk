import {cities} from "./cities.js"

const infoArea = document.getElementById("weatherInfo")
const errMsg = document.getElementById("errMsg")
async function getCityLocation(city){
    try{
        infoArea.classList.remove("hidden")
        errMsg.classList.add("hidden")
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city},Morocco`)
        if(!response.ok){
            throw new Error("Http error: ", response.status)
        }
        return response.json()
    }
    catch(error){
        infoArea.classList.add("hidden")
        errMsg.classList.remove("hidden")
        if(error instanceof TypeError){
            errMsg.textContent = "Network error"
        }
        if(error instanceof SyntaxError){
            errMsg.textContent = "invalide JSON response"
        }
        else{
            errMsg.textContent = error
        }
    
}
}

async function getTemperature(city){
    const data = await getCityLocation(city)
    const response = fetch(`https://api.open-meteo.com/v1/forecast?latitude=${data.results[0].latitude}&longitude=${data.results[0].longitude}&current=temperature_2m,precipitation,wind_speed_10m&daily=temperature_2m_max,precipitation_probability_max`)
    return (await response).json()
}

// getTemperature("Dakhla").then(data => console.log(data))

//creating a select for cities
/*Making the cities sorted by alphabets */
cities.sort((a, b) => a.localeCompare(b))
const selectCity = document.getElementById("selectCity")
cities.forEach(city => {
    const option = document.createElement("option")
    option.value = city
    option.textContent = city
    selectCity.appendChild(option)
})
//Filling the actual info of the weather (on Change)
selectCity.addEventListener('change', async function(){
    const data = await getTemperature(selectCity.value)
    const cityLabel = document.getElementById("cityLabel")
    const timeLabel = document.getElementById("timeLabel")
    const tempLabel = document.getElementById("tempLabel")
    const venteLabel = document.getElementById("venteLabel")
    const rainLabel = document.getElementById("rainLabel")
    const conseilLabel = document.getElementById("conseilLabel")

    cityLabel.textContent = `${selectCity.value}, Maroc`
    tempLabel.textContent = `${data.current.temperature_2m} ${data.current_units.temperature_2m}`
    timeLabel.textContent = `Current Weather (${data.current.time.split("T")[1]})`
    venteLabel.textContent = `Vitesse de vente (10m) : ${data.current.wind_speed_10m} ${data.current_units.wind_speed_10m}`
    rainLabel.textContent = `Précipitations: ${data.current.precipitation} ${data.current_units.precipitation}`
    if(data.daily.temperature_2m_max >= 30){
        conseilLabel.textContent = "Conseil: Probability de forte chaleur : surveiller l'hydratation"
        conseilLabel.classList.add("text-red-500")
        conseilLabel.classList.remove("text-green-500")
    }
    else if(data.daily.precipitation_probability_max > 80) {
        conseilLabel.textContent = "Conseil: Fort probability des Pluis réduire: l'arrosage extérieur"
        conseilLabel.classList.add("text-red-500")
        conseilLabel.classList.remove("text-green-500")
    }
    else{
        conseilLabel.textContent = "Conseil: temperature optimal et pas de risque des Pluis"
        conseilLabel.classList.add("text-green-500")
        conseilLabel.classList.remove("text-red-500")
    }
})
