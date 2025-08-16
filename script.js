//34 minutes done
//16:22

const wrapper = document.getElementById("wrapper");
let output = document.querySelector("p");

let startTime = null; 
let gameStarted = false; 

wrapper.addEventListener("click", () => {
    if (!gameStarted) { 
        gameStarted = true;
        output.textContent = "Wait for green";
        wrapper.style.backgroundColor = "red";
        let counter = Math.floor((Math.random() * 4000) + 1500);

        setTimeout(() => {
            output.textContent = "GO";
            wrapper.style.backgroundColor = "green";
            startTime = Date.now(); 
        }, counter);
    } else if (wrapper.style.backgroundColor === "green") { 
        let endTime = Date.now();
        let reactionTime = ((endTime - startTime) / 1000).toFixed(3); 
        output.textContent = `Your reaction time: ${reactionTime} s`;
        wrapper.style.backgroundColor = "purple";
        startTime = null;
        gameStarted = false; 
    }
});