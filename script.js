// updates the total score for each alliance
function updateRedTotal(score){
    document.getElementById("redTotal").textContent = Number(document.getElementById("redTotal").textContent) + score;
}

function updateBlueTotal(score){
    document.getElementById("blueTotal").textContent += Number(document.getElementById("blueTotal").textContent) + score;
}

// updates number of tips for alliances during auto
function changeRATips(number){
    if (Number(document.getElementById("RATips").textContent) + number >= 0){
        document.getElementById("RATips").textContent = Number(document.getElementById("RATips").textContent) + number;
        if (number == -1){
            updateRedTotal(-20)
        } else {
            updateRedTotal(20)
        }
    }
}