const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const dayResult = document.querySelector(".days-number");
const monthResult = document.querySelector(".months-number");
const yearResult = document.querySelector(".years-number");
const form = document.querySelector(".date");

const date = new Date();
let currentDay = date.getDate();
let currentMonth = date.getMonth() + 1;
let currentYear = date.getFullYear();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // reset display
  dayResult.innerText = "--";
  monthResult.innerText = "--";
  yearResult.innerText = "--";

  const dayValue = dayInput.value.trim();
  const monthValue = monthInput.value.trim();
  const yearValue = yearInput.value.trim();

  const day = Number(dayValue);
  const month = Number(monthValue);
  const year = Number(yearValue);

  let isValid = true;

  const showError = (input, message) => {
    input.style.borderColor = "hsl(0, 100%, 67%)";
    input.parentElement.querySelector(".error").innerText = message;
    input.parentElement.querySelector("label").style.color =
      "hsl(0, 100%, 67%)";
    isValid = false;
  };

  const clearError = (input) => {
    input.style.borderColor = "hsl(0, 0%, 86%)";
    input.parentElement.querySelector(".error").innerText = "";
    input.parentElement.querySelector("label").style.color = "hsl(0, 1%, 44%)";
  };

  //validate day
  if (!dayValue) {
    showError(dayInput, "this field is required");
  } else if (!/^\d+$/.test(dayValue)) {
    showError(dayInput, "wrong format, only numbers");
  } else if (day < 1 || day > 31) {
    showError(dayInput, "must be a valid day");
  } else {
    clearError(dayInput);
  }

  //validate month
  if (!monthValue) {
    showError(monthInput, "this field is required");
  } else if (!/^\d+$/.test(monthValue)) {
    showError(monthInput, "wrong format, only numbers");
  } else if (month < 1 || month > 12) {
    showError(dayInput, "must be a valid month");
  } else {
    clearError(monthInput);
  }

  //validate year
  if (!yearValue) {
    showError(yearInput, "this field is required");
  } else if (!/^\d+$/.test(yearValue)) {
    showError(yearInput, "wrong format, only numbers");
  } else if (year > currentYear) {
    showError(yearInput, "must be in the past");
  } else {
    clearError(yearInput);
  }

  // additional day validation
  if (isValid) {
    let maxDay = 31;

    if ([4, 6, 9, 11].includes(month)) {
      maxDay = 30;
    } else if (month === 2) {
      maxDay =
        year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
    }

    if (day > maxDay) {
      showError(dayInput, `Must be a valid day (max ${maxDay} for this month)`);
    }
  }

  // calculation for age
  if (isValid) {
    let d = currentDay,
      m = currentMonth,
      y = currentYear;

    if (day > d) {
      d += new Date(y, m - 1, 0).getDate();
      m--;
    }

    if (month > m) {
      m += 12;
      y--;
    }

    const dayFinal = d - day;
    const monthFinal = m - month;
    const yearFinal = y - year;

    dayResult.innerText = dayFinal;
    monthResult.innerText = monthFinal;
    yearResult.innerText = yearFinal;
  }
});

// form.addEventListener("submit", (e) => {
//   e.preventDefault();

//   const dayValue = dayInput.value.trim();
//   const monthValue = monthInput.value.trim();
//   const yearValue = yearInput.value.trim();

//   const dayValueNumber = dayValue ? Number(dayValue) : null;
//   const monthValueNumber = dayValue ? Number(monthValue) : null;
//   const yearValueNumber = dayValue ? Number(yearValue) : null;

//   let validator = true;
//   //error-display
//   if (dayValueNumber === null) {
//     dayInput.style.borderColor = "hsl(0, 100%, 67%)";
//     dayInput.parentElement.querySelector(".error").innerText =
//       "this field is required";
//     dayInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (!/^\d+$/.test(dayValueNumber)) {
//     dayInput.style.borderColor = "hsl(0, 100%, 67%)";
//     dayInput.parentElement.querySelector(".error").innerText =
//       "wrong format, only numbers";
//     dayInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (dayValueNumber > 31) {
//     dayInput.style.borderColor = "hsl(0, 100%, 67%)";
//     dayInput.parentElement.querySelector(".error").innerText =
//       "must be a valid day";
//     dayInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (dayValueNumber > 0 && dayValueNumber < 32) {
//     dayInput.style.borderColor = "hsl(0, 0%, 86%)";
//     dayInput.parentElement.querySelector(".error").innerText = "";
//     dayInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 1%, 44%)";
//     validator = true;
//   }

//   if (monthValueNumber === null) {
//     monthInput.style.borderColor = "hsl(0, 100%, 67%)";
//     monthInput.parentElement.querySelector(".error").innerText =
//       "this field is required";
//     monthInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (!/^\d+$/.test(monthValueNumber)) {
//     monthInput.style.borderColor = "hsl(0, 100%, 67%)";
//     monthInput.parentElement.querySelector(".error").innerText =
//       "wrong format, only numbers";
//     monthInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (monthValueNumber > 12) {
//     monthInput.style.borderColor = "hsl(0, 100%, 67%)";
//     monthInput.parentElement.querySelector(".error").innerText =
//       "must be a valid month";
//     monthInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (monthValueNumber > 0 && monthValueNumber < 13) {
//     monthInput.style.borderColor = "hsl(0, 0%, 86%)";
//     monthInput.parentElement.querySelector(".error").innerText = "";
//     monthInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 1%, 44%)";
//     validator = true;
//   }

//   if (yearValueNumber === null) {
//     yearInput.style.borderColor = "hsl(0, 100%, 67%)";
//     yearInput.parentElement.querySelector(".error").innerText =
//       "this field is required";
//     yearInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (!/^\d+$/.test(yearValueNumber)) {
//     yearInput.style.borderColor = "hsl(0, 100%, 67%)";
//     yearInput.parentElement.querySelector(".error").innerText =
//       "wrong format, only numbers";
//     yearInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (yearValueNumber < currentYear) {
//     yearInput.style.borderColor = "hsl(0, 100%, 67%)";
//     yearInput.parentElement.querySelector(".error").innerText =
//       "must be in the past";
//     yearInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 100%, 67%)";
//     validator = false;
//   } else if (yearValueNumber >= currentYear) {
//     yearInput.style.borderColor = "hsl(0, 0%, 86%)";
//     yearInput.parentElement.querySelector(".error").innerText = "";
//     yearInput.parentElement.querySelector("label").style.color =
//       "hsl(0, 1%, 44%)";
//     validator = true;
//   }

//   //results display
//   function submit() {
//     if (validator) {
//       if (dayValueNumber > currentDay) {
//         currentDay = currentDay + months[currentMonth - 1];
//         currentMonth = currentMonth - 1;
//       }
//       if (monthValueNumber > currentMonth) {
//         currentMonth = currentMonth + 12;
//         currentYear = currentYear - 1;
//       }

//       const dayFinal = currentDay - dayValueNumber;
//       const monthFinal = currentMonth - monthValueNumber;
//       const yearFinal = currentYear - yearValueNumber;

//       dayResult.innerText = dayFinal;
//       monthResult.innerText = monthFinal;
//       yearResult.innerText = yearFinal;
//     } else {
//       dayResult.innerText = "--";
//       monthResult.innerText = "--";
//       yearResult.innerText = "--";
//     }
//   }
//   submit();
// });
