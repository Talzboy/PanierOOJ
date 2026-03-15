class Produit {
  constructor(id, nom, prix) {
    this.id = id;
    this.nom = nom;
    this.prix = prix;
  }
}

class ArticlePanier {
  constructor(produit, quantite) {
    this.produit = produit;
    this.quantite = quantite;
  }
  prixTotal() {
    return this.produit.prix * this.quantite;
  }
}

class Panier {
  constructor() {
    this.articles = [];
  }

  ajouterArticle(produit, quantite) {
    const existant = this.articles.find(item => item.produit.id === produit.id);
    if (existant) {
      existant.quantite += quantite;
    } else {
      this.articles.push(new ArticlePanier(produit, quantite));
    }
    this.afficherPanier();
  }

  supprimerArticle(idProduit) {
    this.articles = this.articles.filter(item => item.produit.id !== idProduit);
    this.afficherPanier();
  }

  totalPanier() {
    return this.articles.reduce((somme, item) => somme + item.prixTotal(), 0);
  }

  afficherPanier() {
    const cartDiv = document.getElementById("cart");
    cartDiv.innerHTML = "";

    if (this.articles.length === 0) {
      cartDiv.innerHTML = "<p>Votre panier est vide.</p>";
      return;
    }

    this.articles.forEach(item => {
      cartDiv.innerHTML += `<p>${item.produit.nom} (x${item.quantite}) - ${item.prixTotal()} €</p>`;
    });

    cartDiv.innerHTML += `<strong>Total du panier : ${this.totalPanier()} €</strong>`;
  }
}

// Produits
const produit1 = new Produit(1, "Ordinateur portable", 1200);
const produit2 = new Produit(2, "Casque audio", 150);
const produit3 = new Produit(3, "Souris", 50);

const monPanier = new Panier();

// Fonctions reliées aux boutons
function ajouterProduit(id) {
  if (id === 1) monPanier.ajouterArticle(produit1, 1);
  if (id === 2) monPanier.ajouterArticle(produit2, 1);
  if (id === 3) monPanier.ajouterArticle(produit3, 1);
}

function supprimerProduit(id) {
  monPanier.supprimerArticle(id);
}