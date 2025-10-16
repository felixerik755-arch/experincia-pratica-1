// masks.js - aplica máscaras simples (CPF, telefone, CEP)
function setCursorToEnd(el){ if(typeof el.selectionStart=='number'){ el.selectionStart = el.selectionEnd = el.value.length; } }
function maskCPF(v){ return v.replace(/\D/g,'').slice(0,11).replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2'); }
function maskPhone(v){ return v.replace(/\D/g,'').slice(0,11).replace(/(\d{2})(\d)/,'($1) $2').replace(/(\d{5})(\d{4})$/,'$1-$2'); }
function maskCEP(v){ return v.replace(/\D/g,'').slice(0,8).replace(/(\d{5})(\d{3})/,'$1-$2'); }

document.addEventListener('DOMContentLoaded', function(){
  var cpf = document.getElementById('cpf');
  var tel = document.getElementById('telefone');
  var cep = document.getElementById('cep');

  if(cpf){
    cpf.addEventListener('input', function(e){
      var old = e.target.value;
      e.target.value = maskCPF(old);
    });
    cpf.addEventListener('blur', function(e){
      if(e.target.value.length && !/\d{3}\.\d{3}\.\d{3}-\d{2}/.test(e.target.value)){
        e.target.setCustomValidity('Formato de CPF inválido. Use 000.000.000-00');
      } else e.target.setCustomValidity('');
    });
  }

  if(tel){
    tel.addEventListener('input', function(e){
      e.target.value = maskPhone(e.target.value);
    });
  }

  if(cep){
    cep.addEventListener('input', function(e){
      e.target.value = maskCEP(e.target.value);
    });
  }
});
