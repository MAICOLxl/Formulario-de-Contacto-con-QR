function generarQR() {

  let nombre = document.getElementById("nombre").value;
  let telefono = document.getElementById("telefono").value;
  let email = document.getElementById("email").value;

  let vcard = `
BEGIN:VCARD
VERSION:3.0
FN:${nombre}
TEL:${telefono}
EMAIL:${email}
END:VCARD
`;

//limpiar el qr anterior
  document.getElementById("qrcode").innerHTML = "";

//QR nuevo
  new QRCode(document.getElementById("qrcode"), {
    text: vcard,
    width: 200,
    height: 200
  });
}