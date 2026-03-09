let yesClicks = 0

const yesBtn = document.getElementById("yesBtn")
const noBtn = document.getElementById("noBtn")

const music = document.getElementById("music")

document.body.addEventListener("click",()=>{
music.play()
},{once:true})

yesBtn.addEventListener("click",()=>{

yesClicks++

if(yesClicks < 5){

moveButton()

document.getElementById("yesCount").innerText =
"Fine... press it "+(5-yesClicks)+" more times 😒"

}
else{

showPage("page2")

}

})

function moveButton(){

yesBtn.style.position="absolute"

let x=Math.random()*(window.innerWidth-120)
let y=Math.random()*(window.innerHeight-120)

yesBtn.style.left=x+"px"
yesBtn.style.top=y+"px"

}

noBtn.addEventListener("click",()=>{
alert("Wrong answer. Press YES 😤")
})

function showPage(id){

document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"))
document.getElementById(id).classList.add("active")

}

document.getElementById("secretNext").onclick=()=>{

document.getElementById("popup").classList.remove("hidden")

setTimeout(()=>{

document.getElementById("popup").classList.add("hidden")
showPage("page3")

},6000)

}

function goToPage4(){

showPage("page4")

const carousel = document.querySelector("#carouselExample")

carousel.addEventListener("slid.bs.carousel", function (event) {

let totalSlides = document.querySelectorAll("#carouselExample .carousel-item").length

if(event.to === totalSlides - 1){

setTimeout(()=>{
goToFinal()
},4000)

}

})

}

function goToFinal(){

showPage("page5")
confetti()

}

/* floating hearts */

function createHeart(){

const heart=document.createElement("div")
heart.classList.add("heart")
heart.innerHTML="❤"

heart.style.left=Math.random()*100+"vw"
heart.style.fontSize=Math.random()*20+10+"px"

document.getElementById("hearts").appendChild(heart)

setTimeout(()=>heart.remove(),8000)

}

setInterval(createHeart,400)


/* confetti */

function confetti(){

for(let i=0;i<160;i++){

let conf=document.createElement("div")

conf.style.position="fixed"
conf.style.width = conf.style.height = Math.random()*8 + 4 + "px"

conf.style.background =
"hsl("+Math.random()*360+",100%,50%)"

conf.style.left = Math.random()*window.innerWidth + "px"
conf.style.top = "-20px"

conf.style.pointerEvents="none"

document.body.appendChild(conf)

let posY = -20
let posX = parseFloat(conf.style.left)

let speedY = Math.random()*4 + 2
let driftX = (Math.random()-0.5)*3
let rotate = Math.random()*360

let fall = setInterval(()=>{

posY += speedY
posX += driftX

conf.style.top = posY + "px"
conf.style.left = posX + "px"

rotate += 5
conf.style.transform = "rotate("+rotate+"deg)"

if(posY > window.innerHeight + 20){

clearInterval(fall)
conf.remove()

}

},16)

}
}