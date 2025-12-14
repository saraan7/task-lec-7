function updateClock(){
const now =new Date();

 
let hours=now.getHours();
let minutes=now.getMinutes();
let second=now.getSeconds();
 if (hours< 10) hours = "0" + hours;
 if (minutes< 10) minutes= "0" + minutes;
 if (second < 10) second = "0" + second;
document.getElementById("clock").textContent = `${hours}:${minutes}:${second}`;

const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];
const dayName = days[now.getDay()];

let day = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();

 if (day < 10) day = "0" + day;
 if (month < 10) month = "0" + month;
 document.getElementById("date").textContent =
    `${dayName} • ${day}-${month}-${year}`;

}
// سألت chat gpt
updateClock();
setInterval(updateClock, 1000);
