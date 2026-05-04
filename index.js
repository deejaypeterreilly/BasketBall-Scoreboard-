let homeEl = document.getElementById("home-element")
let guestEl = document.getElementById("guest-element")
homeElCount = 0 
guestElCount = 0 
homeEl.textContent = homeElCount
guestEl.textContent = guestElCount
s

if (homeElCount > guestElCount){
    
}

function restart () {
    homeElCount = 0
    guestElCount = 0
    homeEl.textContent = homeElCount
    guestEl.textContent = guestElCount
}

function plusOneHome(){
    homeElCount ++
    homeEl.textContent = homeElCount
}

function plusTwoHome(){
    homeElCount += 2
    homeEl.textContent = homeElCount
}

function plusThreeHome(){
    homeElCount += 3
    homeEl.textContent = homeElCount
}

function plusOneGuest(){
    guestElCount ++
    guestEl.textContent = guestElCount
}

function plusTwoGuest(){
    guestElCount += 2
    guestEl.textContent = guestElCount
}

function plusThreeGuest(){
    guestElCount += 3
    guestEl.textContent = guestElCount
}