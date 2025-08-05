const verificadorDeIdade = () => {
    const idade = document.querySelector('.idade').value;
    let mensagem = idade >= 18 ? "Seja-bem vindo" : "Volte quando tiver 18"
    alert(mensagem);
}