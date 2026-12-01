import programs from './programs.json' with { type: 'json' };
const data = programs;


document.addEventListener('DOMContentLoaded', () => {
const template = document.createElement('template');
template.innerHTML = `

<proghead>  <a href="${data[0].Link}" target="_blank" rel="noopener noreferrer">${data[0].Name}</a></proghead>

<p> <b> In-Person:</b> ${data[0].InPerson} </p>
   
<p> <b> In Pittsburgh:</b> ${data[0].InPittsburgh} </p>
   
<p> <b> 9th grade (14-15):</b> ${data[0].Grade9} </p>
   
<p> <b> 10 grade (15-16):</b> ${data[0].Grade10} </p>
   
<p> <b> 11 grade (16-17):</b> ${data[0].Grade11} </p>
 
<p> <b> 12 grade (17-18):</b> ${data[0].Grade12} </p>
   
<p> <b> Free Application:</b> ${data[0].FreeApplication} </p>
   
<p> <b> Pay you (1 yes, 2 maybe, 3 no):</b> ${data[0].PayYou} </p>
   
<p> <b> Cost:</b> ${data[0].Cost} </p>
   
<p> <b> Just summer:</b> ${data[0].JustSummer} </p>
   
<p> <b> In-person/Virtual Duration (weeks):</b> ${data[0].Duration} </p>
   
<p> <b> Professional Setting:</b> ${data[0].ProfessionalSetting} </p>
   
<p> <b> More Information:</b> ${data[0].MoreInformation} </p>
    </p>      
  
    `;
    document.body.appendChild(template.content);
});
