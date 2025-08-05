const horarios = () => {
    let pegarHora = document.querySelector('#hora').value;
    let hora = parseInt(pegarHora.split(":")[0]);
    let body = document.body;
    let sol = document.querySelector('.sol');
    let sol2 = document.querySelector('.bolapreta');

  
    body.classList.remove('dia', 'tarde', 'noite');
    sol.classList.remove('sol-dia', 'sol-tarde', 'lua');
    sol2.classList.remove('bolinha');


    sol.classList.remove('sol-dia', 'sol-tarde', 'lua');
    void sol.offsetWidth;  
    

    if (hora >= 5 && hora < 12) {
        document.querySelector('.envio').innerHTML = 'Bom dia';
        body.classList.add('dia');
        sol.classList.add('sol-dia'); 
    } else if (hora >= 12 && hora < 19) {
        document.querySelector('.envio').innerHTML = 'Boa Tarde';
        body.classList.add('tarde');
        sol.classList.add('sol-tarde');  
    } else {
        document.querySelector('.envio').innerHTML = 'Boa Noite';
        body.classList.add('noite');
        sol.classList.add('lua');  
        sol2.classList.add('bolinha'); 
    }
}

document.querySelector('.envio').addEventListener('click', () => {
    horarios();
});
