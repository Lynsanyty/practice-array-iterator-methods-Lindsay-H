let cities = ["Chicago", "New York", "Tokyo", "London", "Savannah"];
let upperCities = cities.forEach(city => {
    console.log(city.toUpperCase())
});  // Task 1 output: " CHICAGO NEW YORK TOKYO LONDON SAVANNAH "

numbers = [1, 2, 3, 4, 5]; 
let squares = numbers.map(num => num * num)
console.log(squares);  // Task 2 output: " [ 1, 4, 9, 16, 25 ] "

scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores); // Task 3 output: " [ 85, 90, 100 ] "

favoriteFood = ["pasta", "donuts", "pizza", "avocado", "banana"]; 
let lengthyFood = favoriteFood.find(food => food.length > 4);
let foodLocation = favoriteFood.findIndex(food => food.length > 4);
console.log(foodLocation); // Task 4 output: " 0 "


