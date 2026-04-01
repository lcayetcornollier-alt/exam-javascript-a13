function trouverMinimum(tab) {
	let a = 0;
	for (let z = 0; z < tab.length; z++) {
		for (let i = 0; i < tab.length; i++) {
			if (tab[i] >= tab[z]) {
				a++;
			}
		}
		if (a == tab.length) {
			return tab[z];
		} else {
			a = 0;
		}
	}
}

console.log(trouverMinimum([3, 1, 7, 2, 9])); // Résultat attendu : 1
console.log(trouverMinimum([10, -5, 3, 0])); // Résultat attendu : -5
console.log(trouverMinimum([42])); // Résultat attendu : 42
