// Section 1: var vs let vs const (Deep Understanding)

// Task 1.1 – Scope Exploration

 var varScopeExploration = document.querySelector(".varScopeExploration")
 let letScopeExploration = document.querySelector(".letScopeExploration") 
{
    var varNum = 10;

varScopeExploration.innerHTML = `<p>var output print ${varNum}</p> `
    
}

{
    let letNum = 20;
   
    letScopeExploration.innerHTML = `<p>let output print ${letNum}</p>`
}

varScopeExploration.innerHTML = `<p>var output print ${varNum}</p>`
// letScopeExploration.innerHTML = `<p>let output print ${letNum}</p>`

// Task 1.2 – Re-declaration & Re-assignment




// karu ga






// Task 1.3 – Loop Behavior Test

// var

var varValue = document.querySelector(".varValue")

var varData = ["Ahsan","Mohsin","Owais","Ahmad"];

// console.log(varData);

   

for(var i = 0; i < varData.length; i++){
    
    var data = varData[i] 
  
    // console.log(data);
    

    setTimeout(() => {
         
    //   console.log(varData[i]);
    // var data = varData[i]
    varValue.innerHTML +=`<p>${data}</p>`
    
       
        



    },i*1000);




}

// let

let letValue = document.querySelector(".letValue")

let letData = ["Ahsan","Mohsin","Owais","Ahmad"];



for(let i = 0; i < letData.length; i++){
    
    let data = letData[i]

    setTimeout(() => {
         
    //   console.log(letData[i]);
    letValue.innerHTML +=`<p>${data}</p>`    


    },i*5000)




}

// const

const constValue = document.querySelector(".constValue")

const constData = ["Ahsan","Mohsin","Owais","Ahmad"];

for (const data of constData) {
    setTimeout(()=>{
       constValue.innerHTML +=`<p>${data}</p>`
       
    },5000)
    
}


// Section 2: Template Literals (Practical Usage)

// Task 2.1 – Dynamic Message Generator


let studentInfo = document.querySelector(".studentInfo")

function student(){

let userName = prompt("Enter Your User Name","")
let coursName = prompt("Enter Your Course Name","")
let completionPercentage = prompt("Enter Your Completion Percentage","")

studentInfo.innerHTML += `
 
    <h1>${userName}</h1>
     
      <p>${coursName}</p>
 
     <p>${completionPercentage}%</p>
`

}



















