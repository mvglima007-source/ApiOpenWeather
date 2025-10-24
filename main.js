    const key = "6a0699279efebf1ceee989b463471803"


    function pesquisarCidade() {
        const cidade = document.getElementById('cidade').value
        console.log(cidade);

        buscarAPI(cidade)


    }

    async function buscarAPI(cidade) {

        const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&units=metric&lang=pt_br`).then(res => res.json());
        console.log(dados)

        mostrarDados(dados)


    }

    function mostrarDados(dados) {
        document.getElementById('Ncidade').innerHTML = dados.name
        document.getElementById('temperatura').innerHTML = Math.floor(dados.main.temp) + "°C"
        document.getElementById('umidade').innerHTML =  "Umidade relativa do ar: " + dados.main.humidity + "%"
        document.getElementById("img-icon").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}@2x.png`
    }