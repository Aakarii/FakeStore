
fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
        console.log(data)
        affiche(data)
        
        // je vais chercher mon bouton prix croissant dans le document
        let boutonPrixCroissant = document.getElementById("btnPrixCroissant")
        // j'écoute le clic sur ce bouton
        // je copie le tableau data pour ne pas modifier l'original et je trie du plus petit prix au plus grand
        // j'affiche le nouveau tableau trié dans ma section
        boutonPrixCroissant.addEventListener("click", () => {
            let tabPrixCroissant = data.sort((a, b) => a.price - b.price)
            affiche(tabPrixCroissant)
        })

        // je vais chercher mon bouton prix décroissant dans le document
        let boutonPrixDecroissant = document.getElementById("btnPrixDecroissant")
        // j'écoute le clic sur ce bouton
        // je copie le tableau data pour ne pas modifier l'original et je le trie du plus grand prix au plus petit
        // j'affiche le nouveau tableau trié dans ma section
        boutonPrixDecroissant.addEventListener("click", () => {
            let tabPrixDecroissant = data.sort((a, b) => b.price - a.price)
            affiche(tabPrixDecroissant)
        })


        

        


    })






// Role : affiche les produits dans le document, dans une section qui a l'id Produit
// Parametre : produits, le tableau de produits
// Retour : aucun

function affiche(produits) {
    // je vais chercher ma section dans le document
    let section = document.getElementById("Produit")
    section.innerHTML = ""

    // pour chaucun des produits de mon tableau : 
    // je construit le petit bout de template 
    // je l'ajoute a ma section 
    produits.forEach(produit => {
        let template = `<div class="card">
        <img src="${produit.image}" alt="">
        <h2>${produit.title}</h2>
        <h3>${produit.price}€</h3>
        <p>${produit.description}</p>
        <a href="details.html?id=${produit.id}" class="btn">Détails</a>


        
    </div>`

        section.innerHTML += template
    })

}