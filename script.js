const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries)=>{

entries.forEach((entry,index)=>{

if(entry.isIntersecting){

setTimeout(()=>{

entry.target.classList.add("show");

}, index * 500);

}

});

},{
threshold:0.3
});

cards.forEach(card=>{
observer.observe(card);
});