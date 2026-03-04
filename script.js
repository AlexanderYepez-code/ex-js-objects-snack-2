// QUESTION 1

// const hamburger = { name: "Cheese Burger", weight: 250 };
// const secondBurger = hamburger;
// secondBurger.name = 'Double Cheese Burger';
// secondBurger.weight = 500;

// console.log(hamburger.name); // ?
// console.log(secondBurger.name ); // ?

//Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

//Al primo console.log e al secodno viene mezzo 'double Cheese Burger',perche essendo un oggetto solo anche quando si mette in un'altra variabile comunque l'ogetto in memoria è solo uno 


//Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// Solo uno ma il suo riferimento e stato copiato in due variebili

//Question 2
// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
// };

// const secondBurger = {...hamburger};
// secondBurger.ingredients[0] = "Salad";

// console.log(hamburger.ingredients[0]); // ?
// console.log(secondBurger.ingredients[0]); // ?

// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

//Nel primo console sta stampando il primo ingredinete che è stato modificato dalla variabile secondBurger quindi viene "salad" perche e un oggeto con proprieta annidate

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

//ci sono due oggiti ma la proprieta con chiave ingredients ha solo un riferimento quindi se viene modifcata in uno dei due oggeti anche la copia viene modificata 

//QUESTION 3

// const hamburger = { 
// 	name: "Cheese Burger", 
// 	weight: 250,
// 	maker: {
// 		name: "Anonymous Chef",
// 		restaurant: {
// 			name: "Hyur's Burgers",
// 			address: "Main Street, 123",
// 			isOpen: true,
// 		},
// 		age: 29
// 	}
// };

// const secondBurger = structuredClone(hamburger);
// const thirdBurger = structuredClone(hamburger);


// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

// sono stati creati 2 oggetti 


//QUESTION 4 

const chef = {
	name: "Chef Hyur",
	age: 29,
	makeBurger: (num = 1) => {
		console.log(`Ecco ${num} hamburger per te!`);
	},
}

const restaurant = {
	name: "Hyur's Burgers",
	address: {
		street: 'Main Street',
		number: 123,
	},
	openingDate: new Date(2025, 3, 11),
	isOpen: false,
};


// Qual è il metodo migliore per clonare l’oggetto chef, e perché?

const copyChef = {...chef};
console.log(copyChef)

//utiliziamo lo spred operator perche copia anche la funzione che è presente dentro l'oggetto

// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?

const copyRestaurant= structuredClone(restaurant);
console.log(copyRestaurant);
// qui e meglio utilizzare structuredClone perche fa la copia di tutto e non ci sono funzioni quindi non serve mettere altro 
