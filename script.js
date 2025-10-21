const count = document.getElementById('count')
const start = document.getElementById('start')
const reset = document.getElementById('reset')
const audio = new Audio()
audio.src = "./click.mp3"
let total = 0;
start.addEventListener('click', onClick)
function onClick(){
    audio.play()
    total++
    console.log(total)
    count.innerText = `${String(total).padStart(2, "0")}`
    start.innerText = "COUNT"    
}
reset.addEventListener('click', ()=>{
    audio.play()
    count.innerText = `${String(total).padStart(2, "0")}`
    total = 0  
    start.innerText = "START"
})
