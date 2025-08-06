const res = document.getElementById('texto_res');
const estado = document.getElementById('estado_res');

function calcular() {
    const peso = Number(document.getElementById('peso').value);
    const altura = Number(document.getElementById('altura').value);
    const imc = peso / (altura ** 2);

    if (peso === 0 || altura === 0 || imc <= 0 || imc > 70 || isNaN(peso) || isNaN(altura) || altura > 2.20) {
        res.innerHTML = 'Preencha os campos corretamente!<br><span style="font-size:10pt; text-decoration:underline;"><strong>Use pontos</strong>, e não vírgulas</span>';
        res.style.color = 'red';

        estado.innerHTML = '';
        estado.style.display = 'none';
    } else {
        res.innerHTML = `Seu IMC = ${imc.toFixed(2)}`;
        res.style.color = 'black';

        estado.style.display = 'inline-block';
        estado.style.background = 'rgb(217, 225, 233)';
        estado.style.padding = '10px';
        estado.style.width = '160px';
        estado.style.border = 'outset 5px';
        estado.style.borderRadius = '50%';

        if (imc <= 18.4) {
            estado.innerHTML = '<strong>Abaixo do peso!</strong><br> Cuidado!';
            estado.style.color = '#4593d3';
        } else if (imc < 24.8) {
            estado.innerHTML = '<strong>Peso normal!</strong><br> Perfeito!';
            estado.style.color = '#4db17b';
        } else if (imc < 29.9) {
            estado.innerHTML = '<strong>Sobrepeso!</strong><br> Cuidado';
            estado.style.color = '#98c723';
        } else {
            estado.innerHTML = '<strong>Obesidade</strong><br> Cuidado!';
            estado.style.color = '#feb800';
        }
    }
}

function limpar() {
    document.getElementById('peso').value = '';
    document.getElementById('altura').value = '';
    res.innerHTML = 'Seu IMC = ?';
    res.style.color = 'black';
    estado.innerHTML = '';
    estado.style.display = 'none';
}
