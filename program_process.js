import programs from './programs.json' with { type: 'json' };
const data = programs;

// 1. Select the HTML element
const button = document.querySelector("#myButton");
const gradeselect = document.getElementById('grade-filter');
const feeselect = document.getElementById('appfee-filter');
const costselect = document.getElementById('cost-filter');
const locselect = document.getElementById('location-filter');
const virtualselect = document.getElementById('virtual-filter');
const selectedGrade = gradeselect.value;
const selectedFee = feeselect.value;
const selectedCost = costselect.value;
const selectedlocation = locselect.value;
const selectedVirtual = virtualselect.value;


//Added event listeners for the dropdowns to capture the selected values
gradeselect.addEventListener('change', (event) => {
  const selectedGrade = event.target.value;
//   console.log('Selected grade:', selectedGrade);
});

feeselect.addEventListener('change', (event) => {
  const selectedFee = event.target.value;
//   console.log('Selected fee:', selectedFee);

});

costselect.addEventListener('change', (event) => {
  const selectedCost = event.target.value;
//   console.log('Selected cost:', selectedCost);

});

locselect.addEventListener('change', (event) => {
  const selectedLocation = event.target.value;
//   console.log('Selected location:', selectedLocation);
});


virtualselect.addEventListener('change', (event) => {
  const selectedVirtual = event.target.value;
//   console.log('Selected virtual:', selectedVirtual);
});



// Create a container for the intial programs
const programsContainer = document.createElement('div');
programsContainer.id = 'programs-container';


for (let i = 0; i < data.length; i++) {
    const grades = [];
if (data[i].Grade9 === "Yes") {
    grades.push(9);
}
if (data[i].Grade10 === "Yes") {
    grades.push(10);
}
if (data[i].Grade11 === "Yes") {
    grades.push(11);
}
if (data[i].Grade12 === "Yes") {
    grades.push(12);
}

const money = [];
if (data[i].PayYou === "1") {
    money.push("Yes");
} else if (data[i].PayYou === "2") {
    money.push("Maybe");
} else if (data[i].PayYou === "3") {
    money.push("No");
}

let durationText = "None";
const dur = [];
    dur.push(data[i].Duration);

if (data[i].Duration == 1) {
    durationText = data[i].Duration + " week";
}
else if (data[i].Duration > 0) {
    durationText = data[i].Duration + " weeks";
}
// else if (indexOf data[i].Duration == 0.5) {
// else{
//     durationText= (data[i].Duration);
// }



  programsContainer.innerHTML += `
  <proghead style="margin-left: 40px;">  <a href="${data[i].Link}" target="_blank" rel="noopener noreferrer">${data[i].Name}</a></proghead>
<p style="margin-left: 50px;"> <b> In-Person:</b> ${data[i].InPerson} <br>
<b> In Pittsburgh:</b> ${data[i].InPittsburgh} <br>
<b> Grades:</b> ${grades.length > 0 ? grades.join(', ') : 'None'} <br>
<b> Free Application:</b> ${data[i].FreeApplication} <br>
<b> Paid:</b> ${money.length > 0 ? money.join(', ') : 'None'}  <br>
<b> Cost:</b> $${data[i].Cost} <br>
<b> Just summer:</b> ${data[i].JustSummer} <br>
<b> Duration:</b> ${durationText}  <br>
<b> Professional Setting:</b> ${data[i].ProfessionalSetting} <br>
<b> More Information:</b> ${data[i].MoreInformation} 
    </p>      
  
    `;
}
document.addEventListener('DOMContentLoaded', () => {
    document.body.appendChild(programsContainer);
});


// Applying the filters when the button is clicked
button.addEventListener("click", (event) => {
// console.log("Button clicked!", event.target);
const oldProgramsContainer = document.getElementById('programs-container');
const newContainer = document.createElement('div');
newContainer.id = 'programs-container';
newContainer.innerHTML = "";



//Program filter logic
for (let i = 0; i < data.length; i++) {

// //Virtual filter
// if (selectedVirtual == "All") {
//     newContainer.innerHTML += `<b> In-Person:</b> ${data[i].InPerson} <br>`;
// }
// else if (selectedVirtual == "Yes" && data[i].InPerson == "Yes" || selectedVirtual == "Yes" && data[i].InPerson == "Yes and No") {
//     newContainer.innerHTML += `<b> In-Person:</b> ${data[i].InPerson} <br>`;
// }
// else if (selectedVirtual == "No" && data[i].InPerson == "No"|| selectedVirtual == "No" && data[i].InPerson == "Yes and No") {
//     newContainer.innerHTML += `<b> In-Person:</b> ${data[i].InPerson} <br>`;
// }

// //Location filter
// if(selectedlocation == "All") {
//     newContainer.innerHTML += `<b> In-Pittsburgh:</b> ${data[i].InPittsburgh} <br>`;
// }
// else if (selectedlocation == "Yes" && data[i].InPittsburgh == "Yes") {
//     newContainer.innerHTML += `<b> In-Pittsburgh:</b> ${data[i].InPittsburgh} <br>`;
// }
// else if (selectedlocation == "No" && data[i].InPittsburgh == "No") {
//     newContainer.innerHTML += `<b> In-Pittsburgh:</b> ${data[i].InPittsburgh} <br>`;
// }


// //Grade filter
// if (selectedGrade == "All") {
//        const grades = [];
// if (data[i].Grade9 === "Yes") {
//     grades.push(9);
// }
// if (data[i].Grade10 === "Yes") {
//     grades.push(10);
// }
// if (data[i].Grade11 === "Yes") {
//     grades.push(11);
// }
// if (data[i].Grade12 === "Yes") {
//     grades.push(12);
// }
//   newContainer.innerHTML += `<b> Grades:</b> ${grades.length > 0 ? grades.join(', ') : 'None'} <br>`;
// }
// else if (selectedGrade == "9" && data[i].Grade9 == "Yes") {
//     newContainer.innerHTML += `<b> Grades:</b> ${grades.length > 0 ? grades.join(', ') : 'None'} <br>`; 
// }
// else if (selectedGrade == "10" && data[i].Grade10 == "Yes") {
//     newContainer.innerHTML += `<b> Grades:</b> ${grades.length > 0 ? grades.join(', ') : 'None'} <br>`; 
// }
// else if (selectedGrade == "11" && data[i].Grade11 == "Yes") {
//     newContainer.innerHTML += `<b> Grades:</b> ${grades.length > 0 ? grades.join(', ') : 'None'} <br>`; 
// }
// else if (selectedGrade == "12" && data[i].Grade12 == "Yes") {
//     newContainer.innerHTML += `<b> Grades:</b> ${grades.length > 0 ? grades.join(', ') : 'None'} <br>`;  
// }

// //Application Fee filter
// if (selectedFee == "All") {
//     newContainer.innerHTML += `<b> Free Application:</b> ${data[i].FreeApplication} <br>`;
// }
// else if (selectedFee == "Yes" && data[i].FreeApplication == "Yes") {
//     newContainer.innerHTML += `<b> Free Application:</b> ${data[i].FreeApplication} <br>`;
// }
// else if (selectedFee == "No" && data[i].FreeApplication == "No") {
//     newContainer.innerHTML += `<b> Free Application:</b> ${data[i].FreeApplication} <br>`;
// }

// //Cost filter
// if (selectedCost == "All") {
//     newContainer.innerHTML += `<b> Cost:</b> $${data[i].Cost} <br>`;
// }
// else if (selectedCost == "0" && data[i].Cost == 0) {
//     newContainer.innerHTML += `<b> Cost:</b> $${data[i].Cost} <br>`;
// }
// else if (selectedCost == "1" && data[i].Cost > 0) {
//     newContainer.innerHTML += `<b> Cost:</b> $${data[i].Cost} <br>`;
// }




    const program = data[i];

    // 1. Check Virtual / In-Person match
    const matchesVirtual =
      selectedVirtual === "All" ||
      (selectedVirtual === "Yes" && (program.InPerson === "Yes" || program.InPerson === "Yes and No")) ||
      (selectedVirtual === "No" && (program.InPerson === "No" || program.InPerson === "Yes and No"));

    // 2. Check Location match
    const matchesLocation =
      selectedlocation === "All" ||
      (selectedlocation === "Yes" && program.InPittsburgh === "Yes") ||
      (selectedlocation === "No" && program.InPittsburgh === "No");

    // 3. Check Grade match
    const matchesGrade =
      selectedGrade === "All" ||
      (selectedGrade === "9" && program.Grade9 === "Yes") ||
      (selectedGrade === "10" && program.Grade10 === "Yes") ||
      (selectedGrade === "11" && program.Grade11 === "Yes") ||
      (selectedGrade === "12" && program.Grade12 === "Yes");

    // 4. Check Application Fee match
    const matchesFee =
      selectedFee === "All" ||
      (selectedFee === "Yes" && program.FreeApplication === "Yes") ||
      (selectedFee === "No" && program.FreeApplication === "No");

    // 5. Check Cost match
    const matchesCost =
      selectedCost === "All" ||
      (selectedCost === "0" && program.Cost == 0) ||
      (selectedCost === "1" && program.Cost > 0);

    // Only render the program if it passes EVERY filter
    if (matchesVirtual && matchesLocation && matchesGrade && matchesFee && matchesCost) {
      // Build the grades list safely for every matching program
      const grades = [];
      if (program.Grade9 === "Yes") grades.push(9);
      if (program.Grade10 === "Yes") grades.push(10);
      if (program.Grade11 === "Yes") grades.push(11);
      if (program.Grade12 === "Yes") grades.push(12);

      newContainer.innerHTML += `
        <div class="program-card">
          <b>In-Person:</b> ${program.InPerson} <br>
          <b>In-Pittsburgh:</b> ${program.InPittsburgh} <br>
          <b>Grades:</b> ${grades.length > 0 ? grades.join(", ") : "None"} <br>
          <b>Free Application:</b> ${program.FreeApplication} <br>
          <b>Cost:</b> $${program.Cost} <br><br>
        </div>
      `;
    }



}

//Printing updated programs 

 if (oldProgramsContainer) {
    oldProgramsContainer.replaceWith(newContainer);
  }
});
