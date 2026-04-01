function calculerPrixTotal(tabProduits) {
	let a = 0;
	for (let i = 0; i < tabProduits.length; i++) {
		a += tabProduits[i].prix;
	}
	return a;
}

console.log(
	calculerPrixTotal([
		{ nom: "Télévision", prix: 499 },
		{ nom: "Casque audio", prix: 89 },
		{ nom: "Smartphone", prix: 649 },
	]),
);
// Résultat attendu : 1237

console.log(
	calculerPrixTotal([
		{ nom: "Souris", prix: 25 },
		{ nom: "Clavier", prix: 75 },
	]),
);
// Résultat attendu : 100

console.log(calculerPrixTotal([]));
// Résultat attendu : 0
