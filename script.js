// ekhane e dilam by default button e j submit action execute hoy ota preventDefaultdiye atkaor jonno r function er e r majhe click er shob kichu ekta object er maddhome diye dey.eta use korle button e alada kore button type="button dewa laagbe na"

document.getElementById("loginButton").addEventListener("click", function (e) {
  e.preventDefault();

  //  jehetu button click korar pore ei kaj gulu(Login,pin dewar) hobe tai function er nichei lekhbo------
  const mobileNumber = 12345678910;
  const pinNumber = 1234;

  // shudhu id diye dhorle hobe na jehetu input field value dhorte .value dite hobe
  const mobileNumberValue = document.getElementById("mobile-number").value;
  const pinNumberValue = document.getElementById("pin-number").value;

  //ekhn input ja pabo ta string hishebe ashbe but amader int laagbe r nahole === diye compare korte hobe better holo parseInt diye int kore fela.So--------------------
  const mobileNumberValueConverted = parseInt(mobileNumberValue);
  const pinNumberValueConverted = parseInt(pinNumberValue);
  console.log(mobileNumberValueConverted, pinNumberValueConverted);

  //Sorto--------------------------
  if (
    mobileNumberValueConverted === mobileNumber &&
    pinNumberValueConverted === pinNumber
  ) {
    // evabe ek page theke arek page e jete link kora hoy---------
    window.location.href = "./home.html";
  } else {
    alert("Invalid Credential");
  }
});
