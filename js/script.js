async function calcular(){
    //Pegar os valores dos campos
    const nome = document.getElementById("nome").value
    const altura = document.getElementById("altura").value
    const peso = document.getElementById("peso").value

    // //Exibir no console
    // console.log(nome)
    // console.log(altura)
    // console.log(peso)

        //O trim tira os espasso no final e no inico do texto
    if (nome.trim().length == 0  || altura.trim().length == 0 || peso.trim().length == 0){
        // ou
    // if (nome.trim().length == 0  || isNaN(altura) || isNaN(peso){
    // Se usa dessa forma só quando os valores, nesse caso o de altura epeso, estiverem em parseFloat
        alert("Preencher todos os campos")
        return false
    }
    console.log("Liberado para cadastrar")
    
    //calcular o imc
    const IMC = calcularIMC(peso, altura)
    console.log(IMC)
    
    //gerar o texto da situação
    const textoSituacao = gerarSituacao(IMC);
    console.log(textoSituacao)

    const objIMC = {
        nome: nome,
        altura: altura,
        peso: peso,
        IMC: IMC,
        situação: textoSituacao 
    };
    
    //Cadastrar na API
    const dadosGravados = await cadastrarAPI(objIMC)
    if("erro" in dadosGravados){
        alert(dadosGravados.erro)
    }else {
        carregarDados()
    }
    //Mostrar no HTML(inserir na linha da tabela)
}

async function carregarDados(){
    
    alert("Carregando dados")
    // fazer um fetch
    const retorno = await fetch(`http://localhost:3000/IMC`)
    // transforma o json em objetos JS
    const dados = await retorno.json()
    console.log(dados)
    //carregar dados do html
    const tabela = document.getElementById("cadastro");
    tabela.innerHTML = "";
    dados.sort((a,b) => 
        a.nome.localeCompare(b.nome)
    )
    await dados.forEach(pessoa => {
            document.getElementById("cadastro").innerHTML +=
            //O toFixed(2) faz com que o número tenha no m aximo duas casas decimais mostradas
            `<tr>
                <th>${pessoa.nome}</th>
                <th>${pessoa.altura}</th>
                <th>${pessoa.peso}</th>
                <th>${pessoa.IMC.toFixed(2)}</th>
                <th>${pessoa.situação}</th>
            </tr>`
        });
}


async function cadastrarAPI(objCadastro){
    //fazer um post na API
    try {
        const retorno = await fetch("http://localhost:3000/IMC", {
            method: "POST",
            //Transforma o objto para a linguagem json
            body: JSON.stringify(objCadastro),
            headers:{
                 "Content-Type" : "application/json; charset=UTF-8"
            }
        })

        const dadosGravados = await retorno.json()
        console.log(dadosGravados)
    }catch(erro){
        console.log(erro)
        return {
            erro: "Problemas para gravar na API"
        }
    }
}

function mostrarNaTela(objCadastro){
    document.getElementById("cadastro").innerHTML +=
                `<tr>
                    <th>${objCadastro.nome}</th>
                    <th>${objCadastro.altura}</th>
                    <th>${objCadastro.peso}</th>
                    <th>${objCadastro.IMC}</th>
                    <th>${objCadastro.situação}</th>
                </tr>`
}

function calcularIMC(peso, altura){

    return peso / (altura * altura)
}
    

//Menor que 16 – Magreza grave;
// 16 a menor que 17 – Magreza moderada;
// 17 a menor que 18,5 – Magreza leve;
// 18,5 a menor que 25 – Saudável;
// 25 a menor que 30 – Sobrepeso;
// 30 a menor que 35 – Obesidade Grau I;
// 35 a menor que 40 – Obesidade Grau II (considerada severa);
// Maior que 40 – Obesidade Grau III (considerada mórbida).
//A FUNÇÃO DEVERA RETUENAR O TEXTO DA SITUAÇÃO BASEADA NO IMC
function gerarSituacao(IMC){

    if( IMC <  16){
        return("Magreza grave")
    }else if(IMC < 17){
        return("Magreza moderada")
    }else if(IMC < 18.5){
        return("Magreza leve")
    }else if(IMC < 25){
        return("Saudável")
    }else if(IMC < 30){
        return("Sobrepeso")
    }else if(IMC < 35){
        return("Obesidade Grau I")
    }else if(IMC < 40){
        return("Obesidade Grau I")
    }else {
        return("Obesidade Grau III")
    }
}