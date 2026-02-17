const ageInput = document.getElementById("age");
const resultDiv = document.getElementById("result");
const form = document.getElementById("ageForm");

function ageLogic() {
  resultDiv.textContent = " ";
  let peopleAge = ageInput.value;
  if (peopleAge < 0 || peopleAge === " ") {
    resultDiv.textContent = `please enter a valid age`;
    resultDiv.style.color = "red";
  } else if (peopleAge >= 0 && peopleAge < 4) {
    resultDiv.textContent = `Toddler`;
  } else if (peopleAge >= 4 && peopleAge < 13) {
    resultDiv.textContent = `Child`;
  } else if (peopleAge >= 13 && peopleAge < 20) {
    resultDiv.textContent = `Teenager`;
  } else if (peopleAge >= 20 && peopleAge < 65) {
    resultDiv.textContent = `Adult`;
  } else if (peopleAge >= 65) {
    resultDiv.textContent = `Senior`;
  }
}

form.addEventListener(`submit`, function (event) {
  event.preventDefault();
  ageLogic();
});
