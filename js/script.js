document.getElementById("enviar").onclick = function() {

    let nome = document.getElementById("nome_cliente").value;
    let email = document.getElementById("email").value;
    let data = document.getElementById("data").value;
    let suite = document.getElementById("suite");
    let diarias = parseInt(document.getElementById("diarias").value);

    let radios = document.getElementsByName("genero");
    let adicionais = document.getElementsByName("adicionais");
    let genero = "";
    let valorAdicionais = 0;
    let valorSuite = parseInt(suite.value);
    let total = 0;
    let listaAdicionais = "";

    for(let i = 0; i < radios.length; i++) {
        if(radios[i].checked) {
            genero = radios[i].value;
        }
    }

    if(nome == "" || email == "" || data == "" || suite.value == "" || isNaN(diarias) || diarias < 1 || genero == "") {
        alert("Preencha todos os campos corretamente!");
    }
    else {

        for(let i = 0; i < adicionais.length; i++) {
            if(adicionais[i].checked) {
                valorAdicionais = valorAdicionais + parseInt(adicionais[i].value);
                listaAdicionais = listaAdicionais + adicionais[i].parentElement.textContent + "<br>";
            }
        }

        total = (valorSuite + valorAdicionais) * diarias;

        document.getElementById("pNome").innerHTML = "Nome: " + nome;
        document.getElementById("pEmail").innerHTML = "E-mail: " + email;
        document.getElementById("pData").innerHTML = "Data de hospedagem: " + data;
        document.getElementById("pGenero").innerHTML = "Gênero: " + genero;
        document.getElementById("pSuite").innerHTML = "Hospedagem: " + suite.options[suite.selectedIndex].text;
        document.getElementById("pDiarias").innerHTML = "Número de diárias: " + diarias;
        document.getElementById("pAdicionais").innerHTML = "Adicionais: " + listaAdicionais;
        document.getElementById("pTotal").innerHTML = "VALOR TOTAL: R$ " + total.toFixed(2).replace(".", ",");
    }
}