(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    $('#button-cadastro').click(function(){

        const email = $("#email").val();
        //console.log(email);
        //console.log(typeof(email));

        // Check e-mail pattern
        
        
        const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
        };
        console.log('TESTE E-MAIL ', validateEmail(email));

        

        if(email !== '' && email !== undefined && validateEmail(email)){
            
            document.getElementById("message_erro_cadastro").innerHTML = " ";
            document.getElementById("errorMessageCadastro").style.display = "none";
            $("#email_usuario_modal").val(email);
            $('#cadastroModal').modal('show');

        }else{

            document.getElementById("message_erro_cadastro").innerHTML = " Por favor, preenche o campo e-mail corretamente antes de enviar sua mensagem!"
            document.getElementById("errorMessageCadastro").style.display = "block";


        }
       
    });

    $('#button-enviar-cadastro').click(function(){

        const nome = $("#nome_usuario").val();
        const email = $("#email_usuario").val();
        const telefone = $("#telefone_usuario").val();
        const servico = $("#servico_usuario").val();
        const mensagem = $("#mensagem_usuario").val();

        console.log(nome, email, telefone, servico, mensagem);

        if(nome !== '' && email !== '' && telefone !== '' && servico !== '' && mensagem !== ''){
            
            document.getElementById("message_erro_enviar_cadastro").innerHTML = " ";
            document.getElementById("errorMessageEnviarCadastro").style.display = "none";

            $.ajax({
                type: "POST",
                url: "/api/create",
                data: {"nome_usuario": nome, "email_usuario": email, "telefone_usuario": telefone, "servico_usuario": servico, "mensagem_usuario": mensagem, "isAnswered":false},
                dataType: "json",
                success: function(response){
                 if (response.success) {
           
                     console.log(response.message);

                     document.getElementById("message_sucesso_enviar_cadastro").innerHTML = response.message;
                     document.getElementById("sucessoMessageEnviarCadastro").style.display = "block";

                    setTimeout(function(){
                        document.getElementById("message_sucesso_enviar_cadastro").style.display = " ";
                        document.getElementById("sucessoMessageEnviarCadastro").style.display = "none";
                        $("#cadastroModal").modal('hide');
                    }, 5000);
           
                  }else{
                    console.log('Dados Errados');
                  }
                  
                }
              });
            

        }else{

            document.getElementById("message_erro_enviar_cadastro").innerHTML = "Por favor, preenche todos os campos antes de enviar sua mensagem!"
            document.getElementById("errorMessageEnviarCadastro").style.display = "block";


        }
       
    });

    $('#button-enviar-cadastro-modal').click(function(){

        const nome = $("#nome_usuario_modal").val();
        const email = $("#email_usuario_modal").val();
        const telefone = $("#telefone_usuario_modal").val();
        const servico = $("#servico_usuario_modal").val();
        const mensagem = $("#mensagem_usuario_modal").val();

        console.log(nome, email, telefone, servico, mensagem);

        if(nome !== '' && email !== '' && telefone !== '' && servico !== '' && mensagem !== ''){
            
            document.getElementById("message_erro_enviar_cadastro_modal").innerHTML = " ";
            document.getElementById("errorMessageEnviarCadastroModal").style.display = "none";

            $.ajax({
                type: "POST",
                url: "/api/create",
                data: {"nome_usuario": nome, "email_usuario": email, "telefone_usuario": telefone, "servico_usuario": servico, "mensagem_usuario": mensagem, "isAnswered":false},
                dataType: "json",
                success: function(response){
                 if (response.success) {
           
                     console.log(response.message);

                     document.getElementById("message_sucesso_enviar_cadastro_modal").innerHTML = response.message;
                     document.getElementById("sucessoMessageEnviarCadastroModal").style.display = "block";

                    setTimeout(function(){
                        document.getElementById("message_sucesso_enviar_cadastro_modal").style.display = " ";
                        document.getElementById("sucessoMessageEnviarCadastroModal").style.display = "none";
                        $("#cadastroModal").modal('hide');
                    }, 5000);
           
                  }else{
                    console.log('Dados Errados');
                  }
                  
                }
              });
            

        }else{

            document.getElementById("message_erro_enviar_cadastro_modal").innerHTML = "Por favor, preenche todos os campos antes de enviar sua mensagem!"
            document.getElementById("errorMessageEnviarCadastroModal").style.display = "block";


        }
       
    });

    $('#button-cliente').click(function(){
        $("#clienteModal").modal("show");
    });
    $('#button-cliente-2').click(function(){
        $("#clienteModal-2").modal("show");
    });

    $('#button-cliente-dismiss').click(function(){
        $("#clienteModal").modal("hide");
    });
    $('#button-cliente-dismiss-2').click(function(){
        $("#clienteModal-2").modal("hide");
    });

    $('#button-motorista').click(function(){
        $("#motoristaModal").modal("show");
    });
    $('#button-motorista-2').click(function(){
        $("#motoristaModal-2").modal("show");
    });
    
    $('#button-motorista-dismiss').click(function(){
        $("#motoristaModal").modal("hide");
    });
    $('#button-motorista-dismiss-2').click(function(){
        $("#motoristaModal-2").modal("hide");
    });

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').css('top', '0px');
        } else {
            $('.sticky-top').css('top', '-100px');
        }
    });
    
    
    // Dropdown on mouse hover
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";
    
    $(window).on("load resize", function() {
        if (this.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
            function() {
                const $this = $(this);
                $this.addClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "true");
                $this.find($dropdownMenu).addClass(showClass);
            },
            function() {
                const $this = $(this);
                $this.removeClass(showClass);
                $this.find($dropdownToggle).attr("aria-expanded", "false");
                $this.find($dropdownMenu).removeClass(showClass);
            }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: false,
        smartSpeed: 1500,
        items: 1,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: false,
        smartSpeed: 1000,
        center: true,
        dots: true,
        loop: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:3
            }
        }
    });
    
})(jQuery);

