function generateQR(){
      const text=document.getElementById("text").value.trim();
      const qrDiv=document.getElementById("qrcode");
      qrDiv.innerHTML="";
      if(text===""){
        alert("Type something da!");
        return;
      }
      new QRCode(qrDiv,{
        text:text,
        width:200,
        height:200,
        colorDark:"#000000",
        colorLight:"#ffffff",
        correctLevel:QRCode.CorrectLevel.H
      });
    }
  