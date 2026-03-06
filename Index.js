 
 
function rolldice(){
  const mydicenumber = document.getElementById("mydicenumber").value;
 const dices = [];
 const imgs = [];

 if(mydicenumber>6||mydicenumber<=0){
 document.getElementById("dice").innerHTML="Enter a number between 1 and 6";
  imgs.push(`<img src="7.png" alt="Image 7 was here">`);
 document.getElementById("imgs").innerHTML = imgs.join(" ");


}else if(mydicenumber>0||mydicenumber<=6){
  for(i=0;i<mydicenumber;i++){
 const random = Math.floor((Math.random()*6)+1);
 dices.push(random);
 imgs.push(`<img src="${random}.png" alt="Image ${random}was here">`);
 }
 document.getElementById("dice").innerHTML = `dice: ${dices.join(",")}`;
 document.getElementById("imgs").innerHTML = imgs.join(" ");
 
 }
}