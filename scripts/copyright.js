let copyright_msg = document.getElementById("copyright-msg");

let number = Math.floor((Math.random() * 2) + 1);
let currentYear = new Date().getFullYear();

if (number === 1)
{
    copyright_msg.innerHTML = "© & ™ " + currentYear.toString() + " Dimitris Matamis & Thanos Tsoukalas";
}
else if (number === 2)
{
    copyright_msg.innerHTML = "© & ™ "+ currentYear.toString() +" Dimitris Matamis & Thanos Tsoukalas";
}