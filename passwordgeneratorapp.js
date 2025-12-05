
let e1=document.querySelector('.c4');
let e2=document.querySelector('.display');
let e3=document.querySelector('.b1');
let e4=document.querySelector('.c7');
let e5=document.querySelector('.a4');
let e6=document.querySelector('.c13');
let j1=document.querySelector('#uppercase');
let j2=document.querySelector('#lowercase');
let j3=document.querySelector('#numbers');
let j4=document.querySelector('#symbols');
let e7=document.querySelectorAll('input[type=checkbox]');
let e9=document.querySelector('.z1');
let string='!@#$%^&*()_+~`=<>?/,.";:';
let inputpassword="";
let passwordlengthvalue=0;
let checkcount=0;
let passwordlength=10;
e5.value=passwordlength;
function randomnumgenerate(min,max){
    return Math.floor(Math.random()*(max-min)+min);
}
function slidehandler()
{
    e5.value=passwordlength;
    e4.innerText=passwordlength;
}
e1.addEventListener('click',function(){
    if(passwordlengthvalue>0)
    {
        console.log("hello");
        copy();
    }
});
async function copy(){
    await navigator.clipboard.writeText(e2.value);
    e3.style.scale="1";
    setTimeout(()=>{e3.style.scale="0"},2000);
}
function generateuppercase()
{
    return String.fromCharCode(randomnumgenerate(65,90));
}
function generatelowercase()
{
    return String.fromCharCode(randomnumgenerate(97,122));
}
function generatenumbers()
{
    return randomnumgenerate(0,9);
}
function generatesymbols()
{
    let sym=randomnumgenerate(1,25);
    return string.charAt(sym);
}
function indicator(color)
{
    e6.style.backgroundColor=color;
    e6.style.boxShadow=`0px 0px 10px 0px ${color}`;
}
function calculatestrength()
{
    let hasupper=false;
    let haslower=false;
    let hasnum=false;
    let hassymbol=false;
    if(j1.checked)
    {
        hasupper=true;
    }
    if(j2.checked)
    {
        haslower=true;
    }
    if(j3.checked)
    {
        hasnum=true;
    }
    if(j4.checked)
    {
        hassymbol=true;
    }
    if(hasupper&&haslower&&(hassymbol||hasnum)&&passwordlength>=8)
    {
        indicator("darkgreen");
    }
    else
    {
        if((haslower||hasupper)&&(hasnum||hassymbol)&&passwordlength>=6)
        {
            indicator("yellow");
        }
        else
        {
            indicator("red");
        }
    }
}
function checkboxcount()
{
    checkcount=0;
    e7.forEach(function(e)
    {
        if(e.checked)
        checkcount++;
    })
}
e5.addEventListener('input',function(e){
    passwordlength=e.target.value;
    slidehandler();
    if(passwordlength<checkcount)
    {
        passwordlength=checkcount;
        slidehandler();
    }
});
e7.forEach(function(checkbox){
    checkbox.addEventListener('change',checkboxcount)
});
function generatepassword(){
    let i=0;
    inputpassword="";
    if(checkcount==0)
    return;
    if(checkcount>passwordlength)
    {
        passwordlength=checkcount;
        slidehandler();
    }
    let temp=[];
    if(j1.checked)
    {
        inputpassword=inputpassword+generateuppercase();
        temp.push(generateuppercase);
    }
    if(j2.checked)
    {
        inputpassword=inputpassword+generatelowercase();
        temp.push(generatelowercase);
    }
    if(j3.checked)
    {
        inputpassword=inputpassword+generatenumbers();
        temp.push(generatenumbers);
    }
    if(j4.checked)
    {
        inputpassword=inputpassword+generatesymbols();
        temp.push(generatesymbols);
    }
    for(let i=0;i<=(passwordlength-checkcount-1);i++)
    {
        inputpassword=inputpassword+temp[randomnumgenerate(0,(temp.length))]();
    }
    e2.value=inputpassword;
    e2.style.color="yellow";
    passwordlengthvalue=inputpassword.length;
    console.log(passwordlengthvalue);
    calculatestrength();
}
e9.addEventListener('click',generatepassword);
