const template = document.createElement('template');
template.innerHTML = `
<a class="button button-small" href="#"> Grades </a>
<div class="dropcontent">
  <label><input type="checkbox" name="grade" value="9"> Grade 9</label>
  <label><input type="checkbox" name="grade" value="10"> Grade 10</label>
  <label><input type="checkbox" name="grade" value="11"> Grade 11</label>
  <label><input type="checkbox" name="grade" value="12"> Grade 12</label>
</div>
 <a class="button button-small" href="#"> Paid </a>
<div class="dropcontent">
  <label><input type="checkbox" name="paid" value="Yes"> Yes</label>
  <label><input type="checkbox" name="paid" value="Maybe"> Maybe</label>
  <label><input type="checkbox" name="paid" value="No"> No</label>
</div>

 <a class="button button-small" href="#"> Duration </a>
<div class="dropcontent">
  <label><input type="checkbox" name="duration" value="<1"> Less than 1 week</label>
  <label><input type="checkbox" name="duration" value="1-2"> 1-2 weeks</label>
  <label><input type="checkbox" name="duration" value="3-4"> 3-4 weeks</label>
  <label><input type="checkbox" name="duration" value=">4"> More than 4 weeks</label>
</div>                      

    `
    document.body.appendChild(template.content);
