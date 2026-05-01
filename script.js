"use strict"
let display = document.getElementsByClassName("box")[0];
let browse = document.getElementsByTagName("label")[0];
let fileinp = document.getElementsByTagName("input")[0]

let span1 = document.getElementsByTagName("span")[0];
let span2 = document.getElementsByTagName("span")[1];
let span3 = document.getElementsByTagName("span")[2];

let range1 = document.getElementsByTagName("input")[1];
let range2 = document.getElementsByTagName("input")[2];
let range3 = document.getElementsByTagName("input")[3];
browse.addEventListener("change",()=>{
    let a = fileinp.value.replace(/.*(\/|\\)/,"");
    display.style.backgroundImage = "url("+a+")";
});

range1.addEventListener("input",()=>{
    let x = range1.value;
    span1.innerHTML = `Brightness Level Is: <b>${x}%</b>`;
    display.style.border="none";
    display.style.filter = "brightness("+x+"%)";
});

range2.addEventListener("input",()=>{
    let x = range2.value;
    span2.innerHTML = `Contrast Level Is: <b>${x}%</b>`;
    display.style.border="none";
    display.style.filter = "contrast("+x+"%)";
});

range3.addEventListener("input",()=>{
    let x = range3.value;
    span3.innerHTML = `Contrast Level Is: <b>${x}%</b>`;
    display.style.border="none";
    display.style.filter = "saturate("+x+"%)";
});