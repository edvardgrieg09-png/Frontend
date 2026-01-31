let score = 0;
function submitInput() {
    const input = document.getElementById("input");
    if (input.value == "car" || input.value == "Car" || input.value == "CAR" || input.value == "Automobile") {
        document.getElementById("img").src="Bilder/Win.jpg";   
        document.getElementById("Knapp").innerHTML = "Next";
        console.log("Correct");
        document.getElementById("counter").innerHTML = score += 1;        
    } 
    else {   
        document.getElementById("img").src="Bilder/Lose.jpg";  
        console.log("Wrong");
    }
}