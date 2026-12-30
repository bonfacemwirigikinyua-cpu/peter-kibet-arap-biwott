'use strict';
const menu=document.querySelector('#menu-toggle'), nav=document.querySelector('#site-nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.addEventListener('click',e=>{if(e.target.closest('a')) closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const careerToggle=document.querySelector('#career-toggle'), extraCareer=[...document.querySelectorAll('[data-extra-career]')];
let expanded=false;
function renderCareer(){extraCareer.forEach(x=>x.hidden=!expanded);careerToggle.setAttribute('aria-expanded',String(expanded));careerToggle.textContent=expanded?'Show fewer appointments':'View all 11 appointments'}
careerToggle.addEventListener('click',()=>{expanded=!expanded;renderCareer()});renderCareer();
const cards=[...document.querySelectorAll('.activity')], filters=[...document.querySelectorAll('.filter')], search=document.querySelector('#activity-search'), more=document.querySelector('#show-more'), label=document.querySelector('#results-label'), empty=document.querySelector('#empty-results');
let category='all',limit=9;
function renderActivities(){
 const q=search.value.trim().toLowerCase();const matched=cards.filter(c=>(category==='all'||c.dataset.category===category)&&(!q||c.textContent.toLowerCase().includes(q)));
 cards.forEach(c=>c.hidden=true);matched.slice(0,limit).forEach(c=>c.hidden=false);
 label.textContent=matched.length?('Showing '+Math.min(limit,matched.length)+' of '+matched.length+' '+(matched.length===1?'activity':'activities')):'No matching activities';
 empty.hidden=matched.length!==0;more.hidden=matched.length<=limit;more.textContent='Show '+Math.min(9,Math.max(0,matched.length-limit))+' more activities';
}
filters.forEach(f=>f.addEventListener('click',()=>{category=f.dataset.filter;limit=9;filters.forEach(x=>{const active=x===f;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});renderActivities()}));
search.addEventListener('input',()=>{limit=9;renderActivities()});more.addEventListener('click',()=>{limit+=9;renderActivities()});renderActivities();
