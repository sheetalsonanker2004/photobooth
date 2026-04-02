const video = document.getElementById("video")
const canvas = document.getElementById("canvas")
const gallery = document.getElementById("gallery")
const countdown = document.getElementById("countdown")
const frame = document.getElementById("frame")

const context = canvas.getContext("2d")

let photos = []

navigator.mediaDevices.getUserMedia({video:true})
.then(stream=>{
video.srcObject = stream
})

function startCountdown(){

let count = 3
countdown.innerText = count

let timer = setInterval(()=>{

count--
countdown.innerText = count

if(count === 0){

clearInterval(timer)
countdown.innerText = ""
takePhoto()

}

},1000)

}

function takePhoto(){

canvas.width = video.videoWidth
canvas.height = video.videoHeight

context.filter = video.style.filter
context.drawImage(video,0,0)

let imageURL = canvas.toDataURL("image/png")

let img = document.createElement("img")
img.src = imageURL

gallery.prepend(img)

photos.push(imageURL)

downloadImage(imageURL)

}

function downloadImage(url){

let link = document.createElement("a")
link.href = url
link.download = "photobooth.png"
link.click()

}

function setFilter(filter){
video.style.filter = filter
}

function changeFrame(color){
frame.style.borderColor = color
}

function addSticker(sticker){

let span = document.createElement("span")

span.innerText = sticker

span.style.position="absolute"
span.style.fontSize="40px"
span.style.top=Math.random()*200+"px"
span.style.left=Math.random()*200+"px"

frame.appendChild(span)

}

function createStrip(){

if(photos.length < 4){
alert("Take at least 4 photos first!")
return
}

let stripCanvas = document.createElement("canvas")
let ctx = stripCanvas.getContext("2d")

stripCanvas.width = 300
stripCanvas.height = 1200

photos.slice(0,4).forEach((p,i)=>{

let img = new Image()

img.src = p

img.onload = ()=>{

ctx.drawImage(img,0,i*300,300,300)

if(i===3){

let url = stripCanvas.toDataURL()

downloadImage(url)

let imgStrip = document.createElement("img")
imgStrip.src = url

gallery.prepend(imgStrip)

}

}

})

}