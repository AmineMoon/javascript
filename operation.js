
const  number = [1,2,3,4,5,6,];
const isnum = number.filter(iseven);  

 function  iseven(element){
  return element % 2 == 0;    
 }
 console.log(isnum);


 const grade = [20,12,11,16,13,19];
 let i=0;
 let max ;
  function getmax(){

     for(i=0 ; i<5 ; i++){
      if(grade [0] > grade[i+1])
         max = grade[i];
        
  }
}
 console.log(max);