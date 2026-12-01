import programs from './programs.json' with { type: 'json' };
const data = programs;


document.addEventListener('DOMContentLoaded', () => {
const template = document.createElement('template');
template.innerHTML = `

<proghead>  <a href="https://www.cmu.edu/summer-academy/" target="_blank" rel="noopener noreferrer">CMU Summer Academy</a></proghead>

<p> <b> In-Person:</b> --- </p>
   
<p> <b> In Pittsburgh:</b> --- </p>
   
<p> <b> 9th grade (14-15):</b> --- </p>
   
<p> <b> 10 grade (15-16):</b> --- </p>
   
<p> <b> 11 grade (16-17):</b> --- </p>
 
<p> <b> 12 grade (17-18):</b> --- </p>
   
<p> <b> Free Application:</b> --- </p>
   
<p> <b> Pay you (1 yes, 2 maybe, 3 no):</b> --- </p>
   
<p> <b> Cost:</b> --- </p>
   
<p> <b> Just summer:</b> --- </p>
   
<p> <b> In-person/Virtual Duration (weeks):</b> --- </p>
   
<p> <b> Professional Setting:</b> --- </p>
   
<p> <b> More Information:</b> --- </p>
    </p>      
  
    `;
    document.body.appendChild(template.content);
});
