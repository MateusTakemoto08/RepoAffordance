document.getElementById("entrar").onclick = function(){
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    if (email == "" || senha == ""){
        alert("Preencha todos os campos");
    } else {
        alert("Login realizado!");
    } 
}