// R = RED alliance, B = BLUE alliance
// updates the total score for each alliance
function updateRedTotal(score){
    document.getElementById("redTotal").textContent = Number(document.getElementById("redTotal").textContent) + score;
}

function updateBlueTotal(score){
    document.getElementById("blueTotal").textContent = Number(document.getElementById("blueTotal").textContent) + score;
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

// updates leave and park for alliances during auto
function changeRALeave(number){
    if (Number(document.getElementById("RALeave").textContent) + number >= 0 && 
        Number(document.getElementById("RALeave").textContent) + number <= 2){
            document.getElementById("RALeave").textContent = Number(document.getElementById("RALeave").textContent) + number;
            if (number == -1){
                updateRedTotal(-3)
            } else {
                updateRedTotal(3)
            }
    }
}

function changeRAPark(number){
    if (Number(document.getElementById("RAPark").textContent) + number >= 0 && 
        Number(document.getElementById("RAPark").textContent) + number <= 2){
            document.getElementById("RAPark").textContent = Number(document.getElementById("RAPark").textContent) + number;
            if (number == -1){
                updateRedTotal(-5)
            } else {
                updateRedTotal(5)
            }
    }
}