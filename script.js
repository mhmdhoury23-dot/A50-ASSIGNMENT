const user = {
    name: "Mohammad",
    age: 18,
    city: "Aaramoun"
};
const {name, age, city} = user;
document.querySelector("#name").innerHTML = `Name: ${name}`;
document.querySelector("#age").innerHTML = `Age: ${age}`;
document.querySelector("#city").innerHTML = `City: ${city}`;
