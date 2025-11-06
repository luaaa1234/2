function darkmode(){
    document.body.classList.toggle("darkmode")
}
function abrir(){
    let modal1 = document.getElementById("modal1")
    modal1.showModal();
}
function fechar(){
    modal1.close();
}

function mascara_telefone ()
{
    var tel = document.getElementById("telefone").value
    tel=tel.slice(0,16)
    document.getElementById("telefone").value=tel
    tel=document.getElementById("telefone").value.slice(0,10)

    var tel_formatado = document.getElementById("telefone").value
    if (tel_formatado[0]!="(")
    {
        if(tel_formatado[0]!=undefined)
        {
            document.getElementById("telefone").value="("+tel_formatado[0];
        }
    }

    if (tel_formatado[3]!=")")
    {
        if(tel_formatado[3]!=undefined)
        {
            document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+" "+tel_formatado[3]+" "
        }
    }

    if (tel_formatado[11]!="-")
    {
        if(tel_formatado[11]!=undefined)
        {
            document.getElementById("telefone").value=tel_formatado.slice(0,11)+"-"+tel_formatado[10]
        }
    }
}

function mascara_cpf ()
{
    var cpf = document.getElementById("cpf").value
    cpf=cpf.slice(0,14)
    document.getElementById("cpf").value=cpf
    cpf=document.getElementById("cpf").value.slice(0,10)

    var cpf_formatado = document.getElementById("cpf").value

    if (cpf_formatado[3]!=".")
    {
        if(cpf_formatado[3]!=undefined)
        {
            document.getElementById("cpf").value=cpf_formatado.slice(0,3)+"."+cpf_formatado[3]
        }
    }

    if (cpf_formatado[7]!=".")
    {
        if(cpf_formatado[7]!=undefined)
        {
            document.getElementById("cpf").value=cpf_formatado.slice(0,7)+"."+cpf_formatado[7]
        }
    }
    if (cpf_formatado[11]!="-")
        {
            if(cpf_formatado[11]!=undefined)
            {
                document.getElementById("cpf").value=cpf_formatado.slice(0,11)+"-"+cpf_formatado[11]
            }
        }
}

function mascara_rg ()
{
    var rg = document.getElementById("rg").value
    rg=rg.slice(0,10)
    document.getElementById("rg").value=rg
    rg=document.getElementById("rg").value.slice(0,10)

    var rg = document.getElementById("rg").value

    if (rg[2]!=".")
    {
        if(rg[2]!=undefined)
        {
            document.getElementById("rg").value=rg.slice(0,2)+"."+rg[2]
        }
    }

    if (rg[6]!=".")
    {
        if(rg[6]!=undefined)
        {
            document.getElementById("rg").value=rg.slice(0,6)+"."+rg[6]
        }
    }
}


function salvaNome(){
    let nome = document.getElementById("nome").value
    localStorage.setItem("Nome", nome)
}

addEventListener("DOMContentLoaded", ()=>{
    document.getElementById("nomeRecebido").innerHTML = localStorage.getItem("Nome")
})