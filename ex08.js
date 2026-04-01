function compterNegatifs(tab) {
	let a = 0;
	for (let i = 0; i < tab.length; i++) {
		if (Math.sign(tab[i]) == -1) {
			a++;
		}
	}return a
}

console.log(compterNegatifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterNegatifs([4, 8, 15, 16])); // Résultat attendu : 0
console.log(compterNegatifs([-1, -2, -3])); // Résultat attendu : 3
