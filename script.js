let newdiv=document.getElementById("divimg");
async function getimage()
{
    let response=await fetch(" https://dog.ceo/api/breeds/image/random");

    let answer=await response.json();
    getdata=answer.message;
    console.log(getdata);
    const html=`<img src=${getdata} style="backgroundColor:contain"></img>`;
    newdiv.innerHTML=html;  
}





