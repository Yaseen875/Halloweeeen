const cards = document.querySelectorAll('.citycard');

function openn(card){
    const panel = card.querySelector('.dropdown, .dropup');
    card.classList.add('open');
}

function closee(card){
    const panel = card.querySelector('.dropdown, .dropup');
    card.classList.remove('open');
}

cards.forEach(card => {
    const trigger = card.querySelector('.city');
    trigger.addEventListener('click', () =>{
        if(card.classList.contains('open')){
            closee(card);
        }
        else{
            openn(card);
        }
    });
});

document.querySelectorAll('.homebtn').forEach((btn)=>{
    btn.addEventListener('click', (e)=> {
    window.scrollTo({top: 0, behavior : "smooth"});
})
})