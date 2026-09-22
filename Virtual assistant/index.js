


let btn = document.querySelector("#button");
let con = document.querySelector(".cointainer")

let voice =  document.querySelector(".orb")



function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text);


    








    text_speak.rate= 1;
 text_speak.pitch= 1;
 

  text_speak.volume= 1;


window.speechSynthesis.speak(text_speak);



}
















function wishMe(){
    let day = new Date();
    let hour = day.getHours();


console.log(hour);

if(hour>=0 && hour<5){
speak("Good night sir");
}



else if(hour>=5 && hour<12){
speak("Good morning sir");
}








else if(hour>=12 && hour<16){
speak("Good afternoon sir");
}

else if (hour>=16 && hour<18){
speak("Good evening sir");
}

else if (hour>=18 && hour<24){
speak("Good night sir");
}


}


// window.addEventListener("load",()=>{
//    wishMe();
// })



 let speechrecognation = window.SpeechRecognition || window.webkitSpeechRecognition;

 let recognation = new speechrecognation();


 recognation.onresult =(event)=>{


  let currentIndex = event.resultIndex;

 let transcript = event.results[0][0].transcript
;
   console.log("Transcript:", transcript);
 con.innerText = transcript;

takeCommand(transcript.toLowerCase() );
   
}


 btn.addEventListener("click", ()=>{
    recognation.start();

btn.style.display="none";
voice.style.display ="block";


 })


  function takeCommand(message){


btn.style.display="block";
voice.style.display ="none";


      if(message.includes("hello")){
       speak("Hello sir how are you")
     }


else if(message.includes("who are you")){
    speak("I am Your Virtual Assistant sir, I am here to help you")
}


else if(message.includes("open youtube")){
  speak("Opening Youtube sir")
    open("https://www.youtube.com/ ")
}



else if(message.includes("open google")){
  speak("Opening Google sir")
    open("https://www.google.com/ ")
}





else if(message.includes("open google")){
  speak("Opening Google sir")
    open("https://www.google.com/ ")
}





else if(message.includes("open calculator")){
  speak("Opening Calculator sir")
    open("calculator://")
}






else if(message.includes("open photos")){
  speak("Opening photos sir")
    open("ms-photos://")
}






else if(message.includes("time")){
  let date = new Date();
  let time = date.toLocaleTimeString();
  speak(`The current time is ${time}`);
}









else if(message.includes(" date")){
  let date = new Date().toDateString(undefined,{day:"numaric" ,month: "Long" , year: "numeric"});
  
  speak(`The current date is ${date}`);
}










else {

let finalmessage = "   This is what I found on the internet regarding" + message.replace("Macro", "") || message.replace("Mecro", "")   || message.replace("Mecro","")  || message.replace("mackerel","")


  speak(finalmessage)

   window.open(`https://www.google.com/search?q=${message}`)
}


 }



