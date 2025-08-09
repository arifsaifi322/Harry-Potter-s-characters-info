document.querySelector("button").addEventListener("click",async ()=>{
    let url = "https://api.potterdb.com/v1/characters";
    let response = await axios.get(url);
    let characters = response.data.data;
    let container = document.getElementById("Charater-list");
    container.innerHTML = "";
    for(char of characters){
        let imgSrc = char.attributes.image || "HP.png";
        let card = document.createElement("div");
        card.classList.add("character-card");
        card.innerHTML = `
        <div class = "character-info">
            <img src = "${imgSrc}" >
            <p>Name : ${char.attributes.name}</p>
            <p>Born : ${char.attributes.born}</p>
            <p>Died : ${char.attributes.died}</p>
            <p>Gender : ${char.attributes.gender}</p>
            <a href = "${char.attributes.wiki}" target = "_blank">More Info (wiki)</a>
        <div>
        `
        container.appendChild(card);
    }
})