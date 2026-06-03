 /*
window.alert("are you sure ");
console.log("Hi I am from vscode");
 //document.querySelector("h1").style.color = "red";
console.table(["name" ,"age"]);
let myage = 12;
 let checkage = myage < 18 ? "you are still young" : myage > 25 ? "you have to work" : myage > 60 ? " you older person" : "identify your real age";
 console.log(checkage);
 alert("Hello world");
 var name = "Amine";
 let age = 20 ;
 const country ="Morrocco";
 console.log(name);
 console.log(age);
 console.log(country);
 console.log("My name is " + name + " and I am " + age + " years old.");
 console.log(`My name is ${name} and I am ${age} years old.`);
 */
 

   
    /*
    function  clickon(){
        document.getElementById("demo").innerHTML = "you did action good ";
    }
      
       const num = document.getElementById("num");
       const radio_v = document.getElementById("radio_v");
       const radio_f = document.getElementById("radio_f");
       const result = document.getElementById("result");
        let temp;
       
    function process(){
        if(radio_v.checked){
            temp = Number(num.value);
            temp = temp * 9 / 5 + 32; 
            result.textContent = temp + "°F";
         } else if(radio_f.checked){
        temp = Number(num.value);
        temp = (temp - 32) * 5 / 9;
        result.textContent = temp + " °C";
        } else {
             result.textContent = "Please select a unit!";  
        }
    }
    



    function age(){
      let A = Number (document.getElementById("AgeN").value);
      let r = document.getElementById("result");  
      
       if(A >= 0 && A <= 12){
         r.textContent = "you are a child";  
       }else if(A >= 13 && A <= 19 ){
        r.textContent = "you are a teenager";
       }else if(A < 0){
        r.textContent = "Invalid age";
       }else{
        r.textContent = "you are an adult";
       }
  
    }
    


 */ 
     const f_n = document.getElementById("f_n");   
     const s_n = document.getElementById("s_n");
     const operator = document.getElementById("operator");  
      let result = document.getElementById("result");

 function calculation(){

     let n1 = Number(f_n.value);
     let n2 = Number(s_n.value);
     let op = operator.value;
     
   if( op == "+"){
    result.textContent =  n1 + n2; 
   }else if(op == "-"){
    result.textContent = n1 - n2;
   }else if(op == "/"){
    result.textContent = n1 / n2;
   }else if(op == "*"){
    result.textContent = n1 * n2;
   }else{
    result.textContent = " Error process !";
   }
  

 }    