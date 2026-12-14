// je recupere les parametres dans l'url
let params = new URLSearchParams(window.location.search)
// je tente de recuperer l'id 
let id = params.get("id")

fetch(`https://fakestoreapi.com/products/${id}`)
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
            <a href="" class="btn">Ajouter au panier</a>
        </div>
    </div>`

    section.innerHTML += template
}










