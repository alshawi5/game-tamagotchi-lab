const playElement= document.querySelector('#play')
const FeedElement= document.querySelector('#feed')
const SleepElement= document.querySelector('#sleep')
const boredomStatEl =document.querySelector('#boredom-stat')
const hungerStatEl =document.querySelector('#hunger-stat')
const sleepinessStatEl =document.querySelector('#sleepiness-stat')
const gameMessageEl = document.querySelector('#message')
const resetBtnEl= document.querySelector('#restart')
console.log(resetBtnEl)
console.log(gameMessageEl)





let boredom =0;
let hunger = 0;
let sleepiness = 0;


let timer=null
let gameOver=false




function init(){
    boredom =0;
    hunger = 0;
    sleepiness = 0;
        boredomStatEl.textContent=boredom
    hungerStatEl.textContent=hunger
    sleepinessStatEl.textContent=sleepiness

    gameOver=false
    timer=setInterval(rungame,2000)
    console.log(timer)
     gameMessageEl.style.visibility = 'hidden'
        resetBtnEl.style.visibility = 'hidden'
    


}

function rungame(){
updateStates()
checkGameOver()
render(timer)
}
function render(timer){

    boredomStatEl.textContent=boredom
    hungerStatEl.textContent=hunger
    sleepinessStatEl.textContent=sleepiness
    if(gameOver==true){
        clearInterval(timer)
        gameMessageEl.style.visibility = 'visible'
        resetBtnEl.style.visibility = 'visible'
        
        
    }
    
}

function updateStates(){
    boredom+=2
    hunger+=2
    sleepiness+=2

}

function checkGameOver(){
    console.log(boredom)
    console.log(hunger)
    console.log(sleepiness)
    if (boredom>=10 || hunger>=10 || sleepiness>=10){
                gameOver=true;
        console.log('you lose')


    }


}

function playBtnClick (){

    boredom=0
    render()
}
playElement.addEventListener('click',playBtnClick)
function feedBtnClick (){

    hunger=0
    render()
}
FeedElement.addEventListener('click',feedBtnClick)

function sleepinessBtnClick (){

    sleepiness=0
    render()
}
SleepElement.addEventListener('click',sleepinessBtnClick)



resetBtnEl.addEventListener('click',init)


init()
console.log(init)