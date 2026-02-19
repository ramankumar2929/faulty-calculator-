let a= prompt("enter value of a", );

let b= prompt("enter value of b",);
var input= prompt("enter sign");
console.log(a,b)

 
  

if (Math.random()<0.1)
{
    switch(input)
{
    case  '+' : alert("output is "+ (a-b));
    case '-': alert("output is " +(a/b));
    case '*': alert("output is "+(a+b));
    case '/': alert("output is "+ (a**b));
}  
}

else{
    switch(input)
{
    case  '+' : alert("output is "+ (a+b));
    case '-': alert("output is " +(a-b));
    case '*': alert("output is " +(a*b));
    case '/':alert("output is "+ (a/b));
}  
}

