document.addEventListener("DOMContentLoaded", function(){

let score = 0
let level = 1

let targets = {1:5,2:8,3:14}
let times = {1:10,2:20,3:25}
let timeLeft = times[level]

let game = document.getElementById("game")

/* TIMER */

function startTimer(){

let timer = setInterval(function(){

timeLeft--

let timerEl = document.getElementById("timer")
if(timerEl) timerEl.innerText = timeLeft

if(timeLeft <= 0){

clearInterval(timer)

if(score >= targets[level]){

level++

if(level > 3){
winGame()
return
}

nextLevel()
startTimer()

}else{

alert("Time's up! Try again ❤️")
location.reload()

}

}

},1000)

}

/* NEXT LEVEL */

function nextLevel(){

score = 0
timeLeft = times[level]

document.getElementById("score").innerText = score
document.getElementById("timer").innerText = timeLeft
document.getElementById("level").innerText = level

}

/* HEART GAME */

function createHeart(){

if(!game) return

let heart = document.createElement("div")

heart.classList.add("heart")
heart.innerHTML = "❤️"

heart.style.left = Math.random()*380 + "px"
heart.style.top = Math.random()*280 + "px"

heart.onclick = function(){

score++
document.getElementById("score").innerText = score

heart.remove()

}

game.appendChild(heart)

setTimeout(()=>{heart.remove()},2000)

}

setInterval(createHeart,700)

/* WIN GAME */

function winGame(){

game.style.display = "none"

document.querySelector(".title").innerText =
"You already stole my heart bae, aa toh bas emjj hatu❤️"

document.getElementById("question").style.display = "block"

}

/* MOVING NO BUTTON */

let noBtn = document.getElementById("noBtn")

if(noBtn){

noBtn.addEventListener("mouseover",function(){

let x = Math.random()*300
let y = Math.random()*200

noBtn.style.position="absolute"
noBtn.style.left = x + "px"
noBtn.style.top = y + "px"

})

}

/* YES CLICKED */

window.yesClicked = function(){

document.getElementById("mainContent").innerHTML = `

<div class="letter-container">

<h1>❤️</h1>
<h2>For You</h2>

<p id="loveLetter"></p>

</div>

<h2 class="memory-title">My Most-viewed Album ❤️</h2>

<div id="slideshow">
<img id="slide" src="photo5.jpeg">
</div>

`

let message = "I know things haven't been perfect lately, but you mean the world to me. Every moment I shared with you is special and I don't want to lose that. I promise I will always try to make things better between us. Just stay with me yaar, be so mine. Will meet you soon, gonna make so many memories together."

let i = 0

function typeLetter(){

if(i < message.length){

document.getElementById("loveLetter").innerHTML += message.charAt(i)

i++

setTimeout(typeLetter,50)

}else{

setTimeout(showReasons,1500)

}

}

typeLetter()

}

/* REASONS */

let reasons = [

"I hatee youuuuu ❤️",
"why you goingg so farrr",
"I want you babe",
"I love our memories",
"You make my day better",
"Just stay my love",
"Who am I without my bird?",
"who am I without my waffle",
"rahiii jaao yaar, jata naaaa",
"I miss youuuuuu"

]

function showReasons(){

let i = 0

function next(){

if(i >= reasons.length){

showPhotos()
return

}

let card = document.createElement("div")

card.classList.add("reason-card")

card.innerText = reasons[i]

let posX = Math.random() * window.innerWidth
let posY = Math.random() * window.innerHeight

card.style.left = posX + "px"
card.style.top = posY + "px"

document.body.appendChild(card)

setTimeout(()=>{

card.remove()
i++
next()

},2000)

}

next()

}

/* SLIDESHOW */

let photos = ["photo1.jpeg","photo2.jpeg","photo3.jpeg","photo4.jpeg","photo5.jpeg","photo6.jpeg"]

let index = 0

function changePhoto(){

index++

if(index >= photos.length){
index = 0
}

let slide = document.getElementById("slide")

if(slide){
slide.src = photos[index]
}

}

setInterval(changePhoto,3000)

/* POLAROID MEMORY WALL */

function showPhotos(){

let photos = [
"photo1.jpeg",
"photo2.jpeg",
"photo3.jpeg",
"photo4.jpeg",
"photo5.jpeg",
"photo6.jpeg"
]

/* captions for each polaroid (edit later with lyrics) */

let captions = [

["હે મારા મન ગમતા સાથી રાણી ","રાધા જેવા લાગો છો "],

["Kya maine koi maangi dua? Sajda kya koi kiya?","Kisi rishi ki kya lagi kripa, jo maine tujhe dekha?"],

["Joo yaar!! how perfect we look together","but you're not nerdy enough to understand"],

["Oh, sajne-sawarne ki zaroorat hai kya","Teri saadgi pe, jaanam, mera dil hai fida"],

["Bohot jorse koi ","yeh moment lagado please"],

["હો કેવી રૂપાળી તારી આંખો છે લણિયાળી ","મારા મનના તમે મેના રાણી લાગો છો ❤️"]

]

/* fixed positions so photos don't overlap */

let positions = [

{left:"8%", top:"18%"},
{left:"38%", top:"12%"},
{left:"68%", top:"22%"},
{left:"12%", top:"60%"},
{left:"45%", top:"70%"},
{left:"75%", top:"55%"}

]

photos.forEach((photo,index)=>{

let polaroid = document.createElement("div")
polaroid.classList.add("polaroid")

let img = document.createElement("img")
img.src = photo

let caption = document.createElement("div")
caption.classList.add("caption")

caption.innerHTML = `
<p>${captions[index][0]}</p>
<p>${captions[index][1]}</p>
`

polaroid.appendChild(img)
polaroid.appendChild(caption)

/* spread photos across page */

polaroid.style.left = positions[index].left
polaroid.style.top = positions[index].top

/* keep polaroid tilt */

polaroid.style.transform =
"rotate(" + (Math.random()*30 - 15) + "deg)"

document.body.appendChild(polaroid)

/* floating hearts on hover */

polaroid.addEventListener("mouseenter",function(){

for(let i=0;i<5;i++){

let heart = document.createElement("div")
heart.classList.add("photo-heart")
heart.innerHTML = "❤️"

heart.style.left = (polaroid.offsetLeft + 80) + "px"
heart.style.top = (polaroid.offsetTop + 60) + "px"

document.body.appendChild(heart)

setTimeout(()=>{heart.remove()},2000)

}

})

})

}

/* FLOATING HEARTS */

function floatingHearts(){

let heart = document.createElement("div")

heart.classList.add("floating-heart")

heart.innerHTML = "❤️"

heart.style.left = Math.random()*100 + "vw"

document.body.appendChild(heart)

setTimeout(()=>{heart.remove()},6000)

}

setInterval(floatingHearts,500)

/* STARRY BACKGROUND */

function createStars(){

let stars = document.createElement("div")

stars.classList.add("stars")

document.body.appendChild(stars)

for(let i=0;i<150;i++){

let star = document.createElement("div")

star.classList.add("star")

star.style.left = Math.random()*100 + "vw"
star.style.top = Math.random()*100 + "vh"

stars.appendChild(star)

}

}

createStars()

startTimer()

})