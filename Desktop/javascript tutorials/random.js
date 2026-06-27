//Number Guessing Game

const min= 1;
const max= 100;
const answer=Math.floor(Math.random()* (max-min + 1) + min)

let attemps=0;
let guess;
let running=true;

while(running){
    guess= window.prompt(`Enter a number between ${min} and ${max}: `);
    guess= Number(guess);

    if(isNaN(guess)){
        window.alert('Please enter a valid number');
    }
    else if (guess < min || guess> max) {
        window.alert("please enter a valid number");
    }
    else {
        attemps ++;
        if (guess < answer) {
            window.alert("TOO LOW! TRY AGAIN")
            
        }
        else if (guess > answer) { 
            window.alert("TOO HIGH! TRY AGAIN")
        }
        else {
            window.alert(`CONGRATS! YOU GUESSED THE NUMBER ${answer} IN ${attemps} ATTEMPTS`);
            running= false;
        }
    }


}