// ========================================
// GameZone - script.js
// Desenvolvido para atividade SENAI
// HTML + CSS + Bootstrap + jQuery + JavaScript
// ========================================

$(document).ready(function() {

    // ==========================
    // BOTÕES COMPRAR
    // ==========================
    $(".comprar").click(function() {
        let produto = $(this)
            .closest(".card")
            .find(".card-title")
            .text()
            .trim();

        alert("✅ Produto adicionado ao carrinho:\n\n" + produto);
    });

    // ==========================
    // FORMULÁRIO CONTATO
    // ==========================
    $("#formContato").submit(function(e) {
        e.preventDefault();

        alert("Mensagem enviada com sucesso!");
        this.reset();
    });

    // ==========================
    // MOSTRAR SENHA
    // ==========================
    $("#mostrarSenha").on("change input", function() {
        if ($(this).is(":checked")) {
            $("#senha").attr("type", "text");
        } else {
            $("#senha").attr("type", "password");
        }
    });

    // ==========================
    // LOGIN
    // ==========================
    $("#loginForm").submit(function(e) {
        e.preventDefault();

        let email = $("#email").val().trim();
        let senha = $("#senha").val().trim();

        if (email === "" || senha === "") {
            $("#mensagemLogin")
                .html("<div class='alert alert-danger mb-0'>Preencha todos os campos.</div>");
            return;
        }

        $("#mensagemLogin")
            .html("<div class='alert alert-success mb-0'>Login realizado com sucesso! Redirecionando...</div>");

        setTimeout(function() {
            window.location.href = "index.html";
        }, 2000);
    });

    // ==========================
    // FORÇA DA SENHA
    // ==========================
    $("#novaSenha").on("keyup input", function() {
        let senha = $(this).val();
        let nivel = 0;

        if (senha.length >= 6) nivel += 25;
        if (/[A-Z]/.test(senha)) nivel += 25;
        if (/[0-9]/.test(senha)) nivel += 25;
        if (/[^A-Za-z0-9]/.test(senha)) nivel += 25;

        let $barra = $("#barraSenha");
        $barra.css("width", nivel + "%");

        // Remove apenas as cores de fundo sem apagar a classe 'progress-bar'
        $barra.removeClass("bg-danger bg-warning bg-info bg-success");

        if (nivel === 0 || nivel <= 25) {
            $barra.addClass("bg-danger");
        } else if (nivel <= 50) {
            $barra.addClass("bg-warning");
        } else if (nivel <= 75) {
            $barra.addClass("bg-info");
        } else {
            $barra.addClass("bg-success");
        }
    });

    // ==========================
    // CADASTRO
    // ==========================
    $("#cadastroForm").submit(function(e) {
        e.preventDefault();

        alert("Cadastro realizado com sucesso!");
        this.reset();

        $("#barraSenha")
            .css("width", "0%")
            .removeClass("bg-warning bg-info bg-success")
            .addClass("bg-danger");
    });

    // ==========================
    // SCROLL SUAVE
    // ==========================
    $("a[href^='#']").click(function(e) {
        let targetHref = $(this).attr("href");

        // Ignora links vazios como href="#"
        if (targetHref !== "#" && targetHref !== "") {
            let destino = $(targetHref);

            if (destino.length) {
                e.preventDefault();

                $("html, body").animate({
                    scrollTop: destino.offset().top - 70
                }, 700);
            }
        }
    });

    // ==========================
    // MENSAGEM DE BOAS-VINDAS
    // ==========================
    console.log("🎮 GameZone carregado com sucesso!");

});