const menu = document.getElementById('itensMenu');

function mudarTamanho(){
    if(window.innerWidth >= 768){
        menu.style.display = 'block'
    }
    else{
        menu.style.display = 'none'
    }
}

const modeIcon = document.getElementById('mode-icon');

modeIcon.addEventListener('click', ()=>{
    const icon = document.body;

    if(modeIcon.classList.contains('fa-moon')){
            modeIcon.classList.remove('fa-moon');
            modeIcon.classList.add('fa-sun');
            icon.classList.add('dark')
            return;
        }
    modeIcon.classList.remove('fa-sun');
    modeIcon.classList.add('fa-moon');
    icon.classList.remove('dark')
})
