// form-handler.js - validação adicional e simulação de envio
document.addEventListener('DOMContentLoaded', function(){
  var form = document.getElementById('form-cadastro');
  var msg = document.getElementById('mensagem');

  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    // aqui você integraria com backend ou API. Simulamos sucesso:
    msg.textContent = 'Inscrição enviada com sucesso. Obrigado por se cadastrar como voluntário!';
    form.reset();
  });
});
