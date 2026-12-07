import programs from './programs.json' with { type: 'json' };
const data = programs;

document.addEventListener('DOMContentLoaded', () => {
const template = document.createElement('template');
template.innerHTML = "";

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


  template.innerHTML += `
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

    document.body.appendChild(template.content);
});
