let hours = document.querySelector(".hours")
let minutes = document.querySelector(".minutes")
let seconds = document.querySelector(".seconds")
let strbtn = document.querySelector(".start_button")
let stpbtn = document.querySelector(".stop_button")
let resbtn = document.querySelector(".reset_button")
let lapbtn = document.querySelector(".lap_button")
let ol = document.querySelector("ol")
let hour = 0
let min = 0
let sec = 0
let run = false
strbtn.onclick = () => {
    run = true
    strbtn.style.display = "none"
    stpbtn.style.display = "block"
    lapbtn.style.display = "block"
    resbtn.style.display = "none"
    let x = setInterval(() => {
        if (sec == 60) {
            sec = 0
            min++
            minutes.innerText = min
        }
        if (min == 60) {
            min = 0
            hour++
            hours.innerText = hour
        }
        sec++
        seconds.innerText = sec
    }, 1000)
    stpbtn.onclick = () => {
        strbtn.style.display = "block"
        stpbtn.style.display = "none"
        lapbtn.style.display = "none"
        resbtn.style.display = "block"
        clearInterval(x)
    }

}
resbtn.onclick = () => {
    hour = 0
    min = 0
    sec = 0
    hours.innerText = hour
    minutes.innerText = min
    seconds.innerText = sec
    ol.innerText = ""
}
lapbtn.onclick = () => {
    if (run){
        let li = document.createElement("li")
    li.innerText = `hours: ${hour} Minutes: ${min} Seconds: ${sec}`
    li.style.color = "white"
    li.style.fontFamily = "Arial, Helvetica, sans-serif"
    li.style.marginTop = "15px"
    li.style.fontSize = "20px"
    li.style.flexDirection = "column-reverse"
    li.style.marginLeft = "30%"
    ol.append(li) // prepend evvele, append axira
    }
}


