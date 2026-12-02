import programs from './programs.json' with { type: 'json' };
const data = programs;


document.addEventListener('DOMContentLoaded', () => {
const template = document.createElement('template');
template.innerHTML = "";

for (let i = 0; i < data.length; i++) {
  template.innerHTML += `
  <proghead style="margin-left: 40px;">  <a href="${data[i].Link}" target="_blank" rel="noopener noreferrer">${data[i].Name}</a></proghead>

<p style="margin-left: 50px;"> <b> In-Person:</b> ${data[i].InPerson} <br>
<b> In Pittsburgh:</b> ${data[i].InPittsburgh} <br>
<b> 9th grade (14-15):</b> ${data[i].Grade9}<br>
<b> 10 grade (15-16):</b> ${data[i].Grade10} <br> 
<b> 11 grade (16-17):</b> ${data[i].Grade11}<br>
<b> 12 grade (17-18):</b> ${data[i].Grade12}<br>
<b> Free Application:</b> ${data[i].FreeApplication} <br>
<b> Pay you (1 yes, 2 maybe, 3 no):</b> ${data[i].PayYou}  <br>
<b> Cost ($):</b> ${data[i].Cost} <br>
<b> Just summer:</b> ${data[i].JustSummer} <br>
<b> In-person/Virtual Duration (weeks):</b> ${data[i].Duration}  <br>
<b> Professional Setting:</b> ${data[i].ProfessionalSetting} <br>
<b> More Information:</b> ${data[i].MoreInformation} 
    </p>      
  
    `;
}

    document.body.appendChild(template.content);
});
