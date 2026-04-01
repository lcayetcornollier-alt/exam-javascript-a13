function categorieAge(age) {
	if (age >= 65) {
		return "Senior";
	}

	if (age < 13) {
		return "Enfant";
	}
	if (age < 18) {
		return "Adolescent";
	}
	if (age < 65) {
		return "Adulte";
	}
}

console.log(categorieAge(8)); // Résultat attendu : "Enfant"
console.log(categorieAge(15)); // Résultat attendu : "Adolescent"
console.log(categorieAge(34)); // Résultat attendu : "Adulte"
console.log(categorieAge(70)); // Résultat attendu : "Senior"
