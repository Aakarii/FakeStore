const params = new URLSearchParams(window.location.search)
const id = params.get("id")

fetch(`https://fakestoreapi.com{id}`)
.then(rep => { return rep.json() })
.then(data => {
    console.log(data)
    affiche(data)
})

function affiche(produit) {
    let section = document.getElementById("detail-produit")
    section.innerHTML = ""

    let template = `<div class="card">
        <img src="${produit.image}" alt="">
        <div class="infos">
            <h2>${produit.title}</h2>
            <h3>${produit.price}€</h3>
            <p>${produit.description}</p>
            <a href="index.html" class="btn">Retour</a>
        </div>
    </div>`

    section.innerHTML += template
}
