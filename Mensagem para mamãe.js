var txt = "Já fazem 15 anos desde a noite em que você descobriu que teria um bebê, Maria Nathália 😎. Sinceramente, tenho certeza de que nunca teria me tornado quem sou sem você 🥹. Tenho muita coisa para melhorar, claro, mas foi graças a você que aprendi a ler 📚, escrever ✏️, contar 🔢, arrumar a casa 🧹 e, principalmente, a valorizar a família 🥰. Antes que seja tarde, quero dizer: OBRIGADO, MÃE!🥺 EU TE AMO!❤️ ME DESCULPA!😔 VAI DAR TUDO CERTO!😁";

var index = 0;
var velocidade = 60;

function escreverMensagem() {
    var elemento = document.getElementById("txt");

    if (!elemento) {
        console.error("Elemento #txt não encontrado.");
        return;
    }

    if (index < txt.length) {
        elemento.textContent += txt.charAt(index);
        index++;
        setTimeout(escreverMensagem, velocidade);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (typeof swal === "function") {
        swal({
            title: "Dia do seu aniversário: 05/12/1587",
            text: "Feliz aniversário para a minha mamãe, minha rainha, minha inspiração, minha felicidade, minha jurássica, minha melhor amiga! 💝 Muito obrigado por sempre cuidar de mim e se importar comigo... 💞✨ Sei que não sou uma pessoa fácil de lidar, sou fechada e às vezes meio antissocial, mas saiba que sou MUITO grata e orgulhosa por poder te chamar de mãe!",
            button: "PARABÉNS!",
            content: {
                element: "img",
                attributes: {
                    src: "https://www.pngfind.com/pngs/m/546-5469914_heart-hearts-pixelated-pixelart-freetouse-pixel-heart-rainbow.png",
                    width: "90",
                    alt: "Coração pixelado"
                }
            }
        });
    }

    escreverMensagem();
});
document.addEventListener("DOMContentLoaded", function () {
    const flores = ["🌷", "🌸", "🪻", "🌺"];

    flores.forEach((flor, i) => {
        const elemento = document.createElement("div");

        elemento.className = "flor-decorativa flor-" + (i + 1);
        elemento.textContent = flor;

        document.body.appendChild(elemento);
    });
});

/* CARTINHAS INTERATIVAS */

document.addEventListener("DOMContentLoaded", function () {

    const cartas = [
        {
            titulo: "Quando precisar sorrir 💗",
            mensagem: "Nunca se esqueça de que você é uma pessoa muito compreensiva, amigável, simpática, bonita, inteligente e companheira. Você tem conselhos incríveis e histórias engraçadas que sempre trazem um pequeno ensinamento."
        },
        {
            titulo: "Coisas que admiro em você 🌷",
            mensagem: "Admiro sua vontade de não fazer nada, sua mania de limpar tudo a cada cinco minutos, sua busca em sempre melhorar e entender o outro, admiro também o tempo livre que você tem para ficar no celular assistindo dorama onde a consulta é quinze reais e ninguém tem dinheiro pra pagar"
        },
        {
            titulo: "Sobre nós 💕",
            mensagem: "Nossa história tem momentos complicados, engraçados, tristes e alguns com ódio. Ainda estou aprendendo a compreender o ponto do próximo e entender a importância de pequenas tarefas. Nossa história não acaba aqui e está bem longe do final na verdade. Vamos criar mais memórias juntas"
        },
        {
            titulo: "Meu agradecimento 💌",
            mensagem: "Obrigado por cada ensinamento, cada cuidado, cada puxão de orelha, cada conselho e por todas as vezes em que esteve ao meu lado. Sei que não é fácil e eu tiro muito sua paz e às vezes provoco lágrimas, mas ainda sim você continua. Obrigado mesmo"
        },
        {
            titulo: "Meus desejos para você ✨",
            mensagem: "Desejo que sua vida seja repleta de momentos felizes, saúde, tratamento psicológico, amor, família e que o coitado de papai possa pisar no chão quando você está lavando a casa. Que Deus te abençoe e que nunca te deixe faltar motivos para sorrir"
        },
        {
            titulo: "Só porque te amo ❤️",
            mensagem: "Não preciso de uma data especial para dizer eu te amo, mas preciso de vergonha na cara pra parar de ser idiota. EU TE AMO MUUUUUUITÃOOOOO! Prometo dizer isso e te abraçar mais vezes"
        }
    ];

    const botoes = document.querySelectorAll(".envelope");
    const cartaAberta = document.getElementById("cartaAberta");
    const tituloCarta = document.getElementById("tituloCarta");
    const mensagemCarta = document.getElementById("mensagemCarta");
    const fecharCarta = document.getElementById("fecharCarta");

    botoes.forEach(function(botao) {

        botao.addEventListener("click", function() {

            const numero = Number(botao.dataset.carta);
            const carta = cartas[numero];

            tituloCarta.textContent = carta.titulo;
            mensagemCarta.textContent = carta.mensagem;

            cartaAberta.hidden = false;

            cartaAberta.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        });

    });

    fecharCarta.addEventListener("click", function() {

        cartaAberta.hidden = true;

    });

});
