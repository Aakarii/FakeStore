let toutLesProduits = []

fetch('https://fakestoreapi.com/products')
.then(response => response.json())
.then(data => {
	console.log(data)
    affiche(data)
    filtrerCategorie(data)
})

function filtrerCategorie () {
    if (categorie === 'all') {
        affiche(toutLesProduits)
    }
    else {
        let resultat = toutLesProduits.filter(produit => produit.category === categorie)
        affiche(resultat)
    }

}

function trierPrixCroissant () {
    
}

function trierPrixDecroissant () {
    
}

function trierMeilleurNote () {
    
}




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