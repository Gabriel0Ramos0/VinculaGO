//Funções de Conexão com Python

console.log(
    `%c
 ██████╗ ██████╗ ██╗ ██████╗ ███╗   ██╗    ███████╗ ██████╗ ██████╗  ██████╗███████╗
██╔═══██╗██╔══██╗██║██╔═══██╗████╗  ██║    ██╔════╝██╔═══██╗██╔══██╗██╔════╝██╔════╝
██║   ██║██████╔╝██║██║   ██║██╔██╗ ██║    █████╗  ██║   ██║██████╔╝██║     █████╗  
██║   ██║██╔══██╗██║██║   ██║██║╚██╗██║    ██╔══╝  ██║   ██║██╔══██╗██║     ██╔══╝  
╚██████╔╝██║  ██║██║╚██████╔╝██║ ╚████║    ██║     ╚██████╔╝██║  ██║╚██████╗███████╗
 ╚═════╝ ╚═╝  ╚═╝╚═╝ ╚═════╝ ╚═╝  ╚═══╝    ╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝╚══════╝
           - Sistema Operacional v1.0.0 Oficial
`,
    "color: #00bfff; font-weight: bold; font-size: 10px;"
);

console.log(
    "%cDesenvolvido por Gabriel Ramos Corrêa",
    "color: #00ff99; font-size: 14px; font-weight: bold;"
);

console.log(
    "%cTecnologias: Python | JavaScript | Eel",
    "color: #ffcc00; font-size: 12px;"
);

console.log(
    "%cEmpacotado com PyInstaller",
    "color: #ff9966; font-size: 12px;"
);

console.log(
    "%c© 2025 Gabriel Ramos Corrêa. Todos os direitos reservados.",
    "color: #ff6666; font-size: 10px;"
);

async function sair() {
    eel.sair_do_app()();
    window.close();
}

function showScreen(screen) {
    const screenDiv = document.getElementById("conteudo");
    const setaImage = document.getElementById("setaImage");

    fetch(screen)
        .then(response => response.text())
        .then(html => {
            screenDiv.innerHTML = html;
            if (screen === 'cadastro_cliente.html' || screen === 'cadastro_contrato.html') {
                buscarCliente();
                document.getElementById("menu").style.display = 'block';
                document.getElementById("menuUp").style.display = 'block';
                document.getElementById("conteudo").classList.add("intro");
                document.getElementById("conteudo").classList.remove("esmeralda");
                funcionariosOcultos.clear();
                document.getElementById("pagina").style.height = "100vh";
            } else if (screen === 'menu.html') {
                document.getElementById("conteudo").classList.remove("intro");
                document.getElementById("menu").style.display = 'none';
                if (setaImage.src.includes("setaUp.gif")) {
                    document.getElementById("menuUp").style.display = 'none';
                }
                document.getElementById("conteudo").classList.remove("esmeralda");
                document.getElementById("pagina").style.height = "100vh";
            } else if (screen === 'atualizar_valor.html') {
                const checkbox = document.getElementById("fundo-Verde");
                buscarContrato();
                document.getElementById("menu").style.display = 'block';
                document.getElementById("menuUp").style.display = 'block';
                if (marcador) {
                    checkbox.checked = true;
                    document.getElementById("conteudo").classList.add("intro");
                    document.getElementById("conteudo").classList.add("esmeralda")
                    document.getElementById("pagina").style.height = "100vh";
                } else {
                    checkbox.checked = false;
                }
            } else if (screen === 'visualizar_situacao.html') {
                document.getElementById("menu").style.display = 'block';
                document.getElementById("menuUp").style.display = 'block';
                document.getElementById("conteudo").classList.add("intro");
                document.getElementById("conteudo").classList.remove("esmeralda");
                document.getElementById("pagina").style.height = "100vh";
                carregarDadosContratos();
            }
        })
        .catch(error => console.error("Erro ao carregar a tela:", error));
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const task = taskInput.value;

    if (task) {
        eel.add_task(task)(function (data) {
            updateTaskList(data);
        });

        taskInput.value = '';
    }
}

function updateTaskList(tasks) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = '';

    tasks.forEach(function (task) {
        const li = document.createElement("li");
        li.textContent = task;
        taskList.appendChild(li);
    });
}

const menuButtons = document.querySelectorAll('#menuButtons .botao');
const telaInicial = document.getElementById('menu');

menuButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        menuButtons.forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');
    });
});

telaInicial.addEventListener('click', () => {
    menuButtons.forEach(b => b.classList.remove('ativo'));
    telaInicial.classList.remove('ativo');
});

function minimizar() {
    const setaImage = document.getElementById("setaImage");
    const menuButtons = document.getElementById("menuButtons");
    const conteudoG = document.getElementById("conteudoGrid");
    const conteudoGC = document.getElementById("conteudoGridC");
    const conteudoPG = document.getElementById("conteudoPagarGrid");
    const conteudoVG = document.getElementById("conteudoVerGrid");
    const lista = document.getElementById("listaCliente");
    const buscar = document.getElementsByClassName("buscar")[0];
    const contratoLeft = document.getElementsByClassName("contratoLeft")[0];
    const descricaoContrato = document.getElementById("descricaoContrato");
    const parcelasContainer = document.getElementById("parcelasContainer");
    const resultadoCliente = document.getElementById("resultadoCliente");
    const resultadoContrato = document.getElementById("resultadoContrato");
    const listaFuncionanrio = document.getElementById("listaFuncionarioSelecao");
    const selecionarFuncionario = document.getElementById('selecaoFuncionario');
    const listaContrato = document.getElementById("listaContrato");
    const dadosTelaContrato = document.getElementById("dadosTelaContrato");
    const confirmarPagamentoVista = document.getElementById("confirmarPagamentoVista");
    const dadosPrazo = document.getElementById("dadosPrazo");
    const tabelaSituacaoContainer = document.getElementById("tabelaSituacaoContainer");
    const resultadoSituacao = document.getElementById("resultadoSituacao");
    const qtParcelasAtrasadas = document.getElementById("qtParcelasAtrasadas");
    const tituloFuncionario = document.getElementById("funcionarioH2");

    menuButtons.classList.toggle("hidden-up");

    if (setaImage.src.includes("setaUp.gif")) {
        setaImage.src = "setaDown.gif";
        setaImage.style.left = "0.55px";
        if (conteudoG !== null) {
            conteudoG.style.height = "420px";
            lista.style.height = "235px";
        } else if (conteudoGC !== null) {
            conteudoGC.style.height = "420px";
            buscar.style.height = "400px";
            contratoLeft.style.height = "364px";
            descricaoContrato.style.height = "90px";
            lista.style.height = "235px";
            if (parcelasContainer !== null) {
                parcelasContainer.style.maxHeight = "150px";
            }
            if (window.getComputedStyle(selecionarFuncionario).display === "block") {
                adicionarFuncionario();
                listaFuncionanrio.style.height = "229px";
            }
        } else if (conteudoPG !== null) {
            conteudoPG.style.height = "430px";
            listaContrato.style.height = "247px";
            dadosTelaContrato.style.height = "350px";
            confirmarPagamentoVista.style.marginTop = "70px";
            dadosPrazo.style.height = "340px";
            removeuAbas = true;
            telaEdicaoContratoPosicao();
        } else if (conteudoVG !== null) {
            tabelaSituacaoContainer.style.maxHeight = "505px";
            tabelaSituacaoContainer.style.height = "483px";
            qtParcelasAtrasadas.style.display = "block";
            resultadoSituacao.style.height = "350px";
            tituloFuncionario.style.marginTop = "-20px";
        }
    } else {
        setaImage.src = "setaUp.gif";
        setaImage.style.left = "0px";
        if (conteudoG !== null) {
            conteudoG.style.height = "361px";
            resultadoCliente.style.top = "";
            lista.style.height = "175px";
        } else if (conteudoGC !== null) {
            conteudoGC.style.height = "361px";
            buscar.style.height = "348px";
            contratoLeft.style.height = "";
            descricaoContrato.style.height = "";
            resultadoContrato.style.top = "";
            lista.style.height = "175px";
            if (parcelasContainer !== null) {
                parcelasContainer.style.maxHeight = "";
            }
            if (window.getComputedStyle(selecionarFuncionario).display === "block") {
                adicionarFuncionario();
                listaFuncionanrio.style.height = "";
            }
        } else if (conteudoPG !== null) {
            conteudoPG.style.height = "";
            listaContrato.style.height = "175px";
            dadosTelaContrato.style.height = "";
            confirmarPagamentoVista.style.marginTop = "";
            dadosPrazo.style.height = "";
            removeuAbas = false;
            telaEdicaoContratoPosicao();
        } else if (conteudoVG !== null) {
            tabelaSituacaoContainer.style.maxHeight = "420px";
            qtParcelasAtrasadas.style.display = "none";
            resultadoSituacao.style.height = "";
            tituloFuncionario.style.marginTop = "-80px";
        }
    }
}

// Funções Tela dos Clientes

async function cadastrarCliente() {
    const tipoPessoa = document.querySelector('input[name="tipoPessoa"]:checked').id;

    let cliente;

    if (tipoPessoa === 'fisica') {
        const nome = document.getElementById('clienteNome').value;
        const sobrenome = document.getElementById('sobreNome').value;
        const rg = document.getElementById('rg').value;
        const cpf = document.getElementById('cpf').value;
        const contato = document.getElementById('contato').value;
        const endereco = document.getElementById('endereco').value;
        const cidade = document.getElementById('cidade').value;
        const estado = document.getElementById('estado').value;
        const cep = document.getElementById('cep').value;

        cliente = {
            tipo: 'Pessoa Física',
            nome,
            sobrenome,
            rg,
            cpf,
            contato,
            endereco,
            cidade,
            estado,
            cep
        };

        if (!cliente.nome || !cliente.sobrenome || !cliente.cpf || !cliente.contato || !cliente.endereco || !cliente.cidade || !cliente.estado || !cliente.cep) {
            document.getElementById('resultadoCliente').innerText = `Falta preencher alguns campos!`;
            setTimeout(() => {
                document.getElementById('resultadoCliente').innerText = '';
            }, 5000);
            return;
        }

        const clientes = await eel.load_clients()();
        const cpfNovo = cliente.cpf.replace(/\D/g, '');

        const cpfExiste = clientes.some(c => c.cpf && c.cpf.replace(/\D/g, '') === cpfNovo);

        if (cpfExiste) {
            document.getElementById('resultadoCliente').innerText = `CPF já cadastrado!`;
            setTimeout(() => {
                document.getElementById('resultadoCliente').innerText = '';
            }, 5000);
            return;
        }

    } else {
        const razaoSocial = document.getElementById('razaoSocial').value;
        const nomeFantasia = document.getElementById('nomefantasia').value;
        const cnpj = document.getElementById('cnpj').value;
        const inscricaoEstadual = document.getElementById('inscricaoEstadual').value;
        const contato = document.getElementById('contatoJuridico').value;
        const contato2 = document.getElementById('contatoJuridico2').value;
        const endereco = document.getElementById('endereco').value;
        const cidade = document.getElementById('cidade').value;
        const estado = document.getElementById('estado').value;
        const cep = document.getElementById('cep').value;

        cliente = {
            tipo: 'Pessoa Jurídica',
            razaoSocial,
            nomeFantasia,
            cnpj,
            inscricaoEstadual,
            contato,
            contato2,
            endereco,
            cidade,
            estado,
            cep
        };

        if (!cliente.razaoSocial || !cliente.cnpj || !cliente.contato || !cliente.endereco || !cliente.cidade || !cliente.estado || !cliente.cep) {
            document.getElementById('resultadoCliente').innerText = `Falta preencher alguns campos!`;
            setTimeout(() => {
                document.getElementById('resultadoCliente').innerText = '';
            }, 5000);
            return;
        }

        const clientes = await eel.load_clients()();
        const cnpjNovo = cliente.cnpj.replace(/\D/g, '');

        const cnpjExiste = clientes.some(c => c.cnpj && c.cnpj.replace(/\D/g, '') === cnpjNovo);

        if (cnpjExiste) {
            document.getElementById('resultadoCliente').innerText = `CNPJ já cadastrado!`;
            setTimeout(() => {
                document.getElementById('resultadoCliente').innerText = '';
            }, 5000);
            return;
        }
    }

    const resultado = await eel.add_task(cliente)();
    buscarCliente();

    document.getElementById('resultadoCliente').innerHTML =
        `Cliente cadastrado: ${resultado.nome || resultado.razaoSocial}, realizado com Sucesso!`;

    setTimeout(() => {
        limparFormulario();
    }, 5000);
}

function limparFormulario() {
    document.getElementById('clienteNome').value = '';
    document.getElementById('sobreNome').value = '';
    document.getElementById('rg').value = '';
    document.getElementById('cpf').value = '';
    document.getElementById('contato').value = '';
    document.getElementById('endereco').value = '';
    document.getElementById('cidade').value = '';
    document.getElementById('estado').value = '';
    document.getElementById('cep').value = '';
    document.getElementById('endereco2').value = '';
    document.getElementById('cidade2').value = '';
    document.getElementById('estado2').value = '';
    document.getElementById('cep2').value = '';
    document.getElementById('razaoSocial').value = '';
    document.getElementById('nomefantasia').value = '';
    document.getElementById('cnpj').value = '';
    document.getElementById('inscricaoEstadual').value = '';
    document.getElementById('contatoJuridico').value = '';
    document.getElementById('contatoJuridico2').value = '';
    document.getElementById('resultadoCliente').innerHTML = '';
    document.getElementById('edi').style.display = "inline-block";
    document.getElementById('sal').style.display = "none";
}

function marcarPessoa(tipo) {
    const dadosPessoaFisica = document.getElementById('dadosPessoaFisica');
    const dadosPessoaJuridica = document.getElementById('dadosPessoaJuridica');

    if (tipo === 'juridica') {
        dadosPessoaFisica.style.display = 'none';
        dadosPessoaJuridica.style.display = 'block';
    } else {
        dadosPessoaFisica.style.display = 'block';
        dadosPessoaJuridica.style.display = 'none';
    }
}

function formatarRG(input) {
    const rgValue = input.value.replace(/\D/g, '');
    if (rgValue.length > 10) return;

    input.value = rgValue
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1-$2');
}

function formatarCPF(input) {
    const cpfValue = input.value.replace(/\D/g, '');
    if (cpfValue.length > 11) return;

    input.value = cpfValue
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1-$2');
}

function formatarContato(input) {
    const contatoValue = input.value.replace(/\D/g, '');
    if (contatoValue.length > 11) return;

    input.value = contatoValue
        .replace(/(\d{2})(\d)/, '($1) $2')
        .replace(/(\d)(\d{4})$/, '$1-$2');
}

function formatarCEP(input) {
    const cepValue = input.value.replace(/\D/g, '');
    if (cepValue.length > 8) return;

    input.value = cepValue
        .replace(/(\d{5})(\d)/, '$1-$2');
}

function formatarCNPJ(input) {
    const cnpjValue = input.value.replace(/\D/g, '');
    if (cnpjValue.length > 14) return;

    input.value = cnpjValue
        .replace(/(\d{2})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{4})/, '$1/$2')
        .replace(/(\d{4})(\d)/, '$1-$2');
}

async function buscarCliente() {
    const query = document.getElementById('buscarCliente').value;
    const resultados = await eel.search_clients(query)();
    const listaCliente = document.getElementById('listaCliente');
    listaCliente.innerHTML = '';

    if (resultados.length === 0) {
        listaCliente.innerHTML = '<p style="text-align: center;">Nenhum cliente encontrado.</p>';
    } else {
        resultados.forEach(cliente => {
            const clienteDiv = document.createElement('div');
            clienteDiv.classList.add('cliente-item');
            clienteDiv.textContent = cliente.tipo === 'Pessoa Física'
                ? `ID: ${cliente.id}, Nome: ${cliente.nome} ${cliente.sobrenome}, CPF: ${cliente.cpf}`
                : `ID: ${cliente.id}, Razão Social: ${cliente.razaoSocial}, CNPJ: ${cliente.cnpj}`;

            clienteDiv.onclick = () => selecionarCliente(clienteDiv, cliente.id);
            listaCliente.appendChild(clienteDiv);
        });
    }
}

let clienteSelecionadoId = null;

function selecionarCliente(element, clienteId) {
    const clientes = document.querySelectorAll('.cliente-item');

    if (clienteSelecionadoId === clienteId) {
        element.classList.remove('selecionado');
        clienteSelecionadoId = null;
    } else {
        clientes.forEach(item => {
            item.classList.remove('selecionado');
        });
        if (element) {
            element.classList.add('selecionado');
        }
        clienteSelecionadoId = clienteId;
    }
}

async function editarCliente() {
    if (clienteSelecionadoId !== null) {
        try {
            const cliente = await eel.obter_cliente(clienteSelecionadoId)();

            if (cliente) {
                if (cliente.tipo === 'Pessoa Física') {
                    document.querySelector('input[name="tipoPessoa"][id="fisica"]').checked = true;
                    document.getElementById('clienteNome').value = cliente.nome || '';
                    document.getElementById('sobreNome').value = cliente.sobrenome || '';
                    document.getElementById('rg').value = cliente.rg || '';
                    document.getElementById('cpf').value = cliente.cpf || '';
                    document.getElementById('contato').value = cliente.contato || '';
                } else if (cliente.tipo === 'Pessoa Jurídica') {
                    document.querySelector('input[name="tipoPessoa"][id="juridica"]').checked = true;
                    document.getElementById('razaoSocial').value = cliente.razaoSocial || '';
                    document.getElementById('nomefantasia').value = cliente.nomeFantasia || '';
                    document.getElementById('cnpj').value = cliente.cnpj || '';
                    document.getElementById('inscricaoEstadual').value = cliente.inscricaoEstadual || '';
                    document.getElementById('contatoJuridico').value = cliente.contatoJuridico || '';
                    document.getElementById('contatoJuridico2').value = cliente.contatoJuridico2 || '';
                }
                document.getElementById('endereco').value = cliente.endereco || '';
                document.getElementById('cidade').value = cliente.cidade || '';
                document.getElementById('estado').value = cliente.estado || '';
                document.getElementById('cep').value = cliente.cep || '';
                document.getElementById('endereco2').value = cliente.endereco2 || '';
                document.getElementById('cidade2').value = cliente.cidade2 || '';
                document.getElementById('estado2').value = cliente.estado2 || '';
                document.getElementById('cep2').value = cliente.cep2 || '';

                marcarPessoa(cliente.tipo === 'Pessoa Jurídica' ? 'juridica' : 'fisica');

                document.getElementById('edi').style.display = "none";
                document.getElementById('sal').style.display = "inline-block";
            } else {
                document.getElementById('resultadoCliente').innerHTML = `Cliente não encontrado!`;
            }
        } catch (error) {
            console.error("Erro ao obter dados do cliente:", error);
            document.getElementById('resultadoCliente').innerHTML = `Erro ao obter dados do cliente!`;
        }
    } else {
        document.getElementById('resultadoCliente').innerHTML = `Selecione um cliente para editar!`;
    }
}

async function salvarCliente() {
    try {
        const cliente = await eel.obter_cliente(clienteSelecionadoId)();

        if (document.querySelector('input[name="tipoPessoa"][id="fisica"]').checked) {
            cliente.tipo = 'Pessoa Física';
            cliente.nome = document.getElementById('clienteNome')?.value || '';
            cliente.sobrenome = document.getElementById('sobreNome')?.value || '';
            cliente.rg = document.getElementById('rg')?.value || '';
            cliente.cpf = document.getElementById('cpf')?.value || '';
            cliente.contato = document.getElementById('contato')?.value || '';
        } else if (document.querySelector('input[name="tipoPessoa"][id="juridica"]').checked) {
            cliente.tipo = 'Pessoa Jurídica';
            cliente.razaoSocial = document.getElementById('razaoSocial')?.value || '';
            cliente.nomeFantasia = document.getElementById('nomefantasia')?.value || '';
            cliente.cnpj = document.getElementById('cnpj')?.value || '';
            cliente.inscricaoEstadual = document.getElementById('inscricaoEstadual')?.value || '';
            cliente.contatoJuridico = document.getElementById('contatoJuridico')?.value || '';
            cliente.contatoJuridico2 = document.getElementById('contatoJuridico2')?.value || '';
        } else {
            throw new Error('Tipo de cliente não definido.');
        }
        cliente.endereco = document.getElementById('endereco')?.value || '';
        cliente.cidade = document.getElementById('cidade')?.value || '';
        cliente.estado = document.getElementById('estado')?.value || '';
        cliente.cep = document.getElementById('cep')?.value || '';
        cliente.endereco2 = document.getElementById('endereco2')?.value || '';
        cliente.cidade2 = document.getElementById('cidade2')?.value || '';
        cliente.estado2 = document.getElementById('estado2')?.value || '';
        cliente.cep2 = document.getElementById('cep2')?.value || '';

        await eel.salvar_cliente(cliente)();

        document.getElementById('edi').style.display = "inline-block";
        document.getElementById('sal').style.display = "none";
        document.getElementById('resultadoCliente').innerHTML = `Cliente salvo com sucesso!`;
        buscarCliente();
        setTimeout(() => {
            limparFormulario();
        }, 5000);
    } catch (error) {
        console.error("Erro ao chamar salvar_cliente:", error);
        document.getElementById('resultadoCliente').innerHTML = `Erro ao salvar cliente: ${error.message}`;
    }
}

async function excluirCliente() {
    if (clienteSelecionadoId !== null) {
        try {
            const resultado = await eel.excluir_cliente(clienteSelecionadoId)();
            if (resultado.success) {
                document.getElementById('edi').style.display = "inline-block";
                document.getElementById('sal').style.display = "none";
                document.getElementById('resultadoCliente').innerHTML = `Cliente excluído com sucesso!`;
                buscarCliente();
                setTimeout(() => {
                    limparFormulario();
                }, 5000);
            } else {
                document.getElementById('resultadoCliente').innerHTML = `Erro ao excluir cliente!`;
            }
        } catch (error) {
            console.error("Erro ao chamar excluir_cliente:", error);
            document.getElementById('resultadoCliente').innerHTML = `Erro ao excluir cliente!`;
        }
    } else {
        document.getElementById('resultadoCliente').innerHTML = `Selecione um cliente para Excluir!`;
    }
}

// Funções de Cadastro de Contrato

async function cadastrarContrato() {
    const clienteId = await eel.obter_cliente(clienteSelecionadoId)();
    const contratoNome = document.getElementById("contratoNome").value;
    const valorTotal = document.getElementById("valorTotal").value;
    const valorResidencial = document.getElementById("valorResidencial").value;
    const porcentagemResidencial = document.getElementById("residencialPorcent").value;
    const valorInteriores = document.getElementById("valorInteriores").value;
    const porcentagemInteriores = document.getElementById("interioresPorcent").value;
    const dataInicio = document.getElementById("dataInicio").value;
    const dataTermino = document.getElementById("dataTermino").value;
    const descricao = document.getElementById("descricaoContrato").value;
    const anexoContrato = document.getElementById("anexoContrato").files[0];

    let formaPagamento = "";
    let valorAtualizado = null;
    let qtParcelas = 0;
    let parcelas = [];
    let funcionarios = coletarFuncionariosContrato();

    if (document.getElementById("aVista").checked) {
        formaPagamento = "A vista";
        valorAtualizado = document.getElementById("valorAtualizado").textContent;
        if (!valorAtualizado.trim()) {
            document.getElementById('resultadoContrato').innerText = `Selecione uma forma de pagamento a vista!`;
            setTimeout(() => {
                document.getElementById('resultadoContrato').innerText = '';
            }, 5000);
            return;
        }
    } else if (document.getElementById("aPrazo").checked) {
        formaPagamento = "A prazo";
        qtParcelas = document.getElementById("parcelas").value;
        parcelas = coletarParcelas();
    }

    if (!contratoNome.trim() || !valorTotal.trim() || !valorResidencial.trim() || !valorInteriores.trim() || !dataInicio.trim() || !dataTermino.trim()) {
        document.getElementById('resultadoContrato').innerText = `Falta preencher alguns campos!`;
        setTimeout(() => {
            document.getElementById('resultadoContrato').innerText = '';
        }, 5000);
        return;
    }

    if (!clienteId) {
        document.getElementById('resultadoContrato').innerText = `Cliente Não Selecionado!`;
        setTimeout(() => {
            document.getElementById('resultadoContrato').innerText = '';
        }, 5000);
        return;
    }

    if (!formaPagamento.trim()) {
        document.getElementById('resultadoContrato').innerText = "Selecione a forma de pagamento!";
        setTimeout(() => {
            document.getElementById('resultadoContrato').innerText = '';
        }, 5000);
        return;
    }

    if (!funcionarios.length) {
        document.getElementById('resultadoContrato').innerText = "Adicione pelo menos um funcionário!";
        setTimeout(() => {
            document.getElementById('resultadoContrato').innerText = '';
        }, 5000);
        return;
    }

    const contrato = await eel.add_contract(
        contratoNome,
        valorTotal,
        valorResidencial,
        porcentagemResidencial,
        valorInteriores,
        porcentagemInteriores,
        formaPagamento,
        formaPagamento === "A vista" ? valorAtualizado : null,
        formaPagamento === "A prazo" ? qtParcelas : null,
        formaPagamento === "A prazo" ? parcelas : null,
        funcionarios,
        dataInicio,
        dataTermino,
        descricao,
        clienteId
    )();

    if (anexoContrato) {
        const allowedTypes = ["application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

        if (!allowedTypes.includes(anexoContrato.type)) {
            document.getElementById('resultadoContrato').innerText = `Formato de arquivo inválido! Só é permitido PDF ou DOC/DOCX.`;
            return;
        }

        const reader = new FileReader();
        reader.onload = async function () {
            const fileData = reader.result.split(',')[1];
            await eel.save_contract_file(contrato.id, fileData)();
        };
        reader.readAsDataURL(anexoContrato);
    } else {
        await eel.save_contract_file(contrato.id, null)();
    }
    document.getElementById('resultadoContrato').innerText = `Contrato "${contratoNome}" cadastrado com sucesso!`;
    setTimeout(() => {
        limparCamposContrato();
    }, 5000);
}

function limparCamposContrato() {
    document.getElementById("contratoNome").value = '';
    document.getElementById("valorTotal").value = '';
    document.getElementById("valorResidencial").value = '';
    document.getElementById("residencialPorcent").value = '';
    document.getElementById("valorInteriores").value = '';
    document.getElementById("interioresPorcent").value = '';
    document.getElementById("dataInicio").value = '';
    document.getElementById("dataTermino").value = '';
    document.getElementById("descricaoContrato").value = '';
    document.getElementById("anexoContrato").value = '';
    document.getElementById("resultadoContrato").innerText = '';
    document.getElementById("valorInicial").innerText = 'R$0,00';
    selecionarCliente(null, null);


    if (document.getElementById("aVista").checked) {
        document.getElementById("valorAtualizado").innerText = 'R$0,00';

    } else if (document.getElementById("aPrazo").checked) {
        document.getElementById("parcelas").value = '2';
        document.getElementById("parcelasContainer").innerHTML = '';
    }

    document.querySelectorAll(".listaPessoaAuto").forEach(funcionario => {
        const funcionarioId = funcionario.id.replace("listaFunc_", "");

        funcionario.remove();
        document.querySelectorAll(".participacaoResidencialAuto").forEach(div => div.remove());
        document.querySelectorAll(".participacaoInterioresAuto").forEach(div => div.remove());

        if (funcionariosOcultos.has(funcionarioId)) {
            funcionariosOcultos.delete(funcionarioId);
        }
    });

}

function coletarParcelas() {
    const parcelas = [];
    const inputsParcelas = document.querySelectorAll("#parcelasContainer input[id^='parcela']");

    inputsParcelas.forEach((input, index) => {
        parcelas.push({
            id: `parcela${index + 1}`,
            valor: input.value.trim()
        });
    });
    return parcelas;
}

function coletarFuncionariosContrato() {
    let funcionarios = [];
    document.querySelectorAll(".listaPessoaAuto").forEach(div => {
        let idFuncionario = div.id.replace("listaFunc_", "");

        let residencial = document.querySelector(`#residencial_${idFuncionario}`)?.checked || false;
        let interiores = document.querySelector(`#interiores_${idFuncionario}`)?.checked || false;

        funcionarios.push({
            id: idFuncionario,
            residencial: residencial,
            interiores: interiores
        });
    });
    return funcionarios;
}


let scrollState = "contrato";

function irParticipacao() {
    const participacao = document.querySelector(".participacao");
    const contrato = document.querySelector(".contratoLeft");
    const titulo = document.getElementById("tituloDadosContrato");

    if (participacao && contrato) {
        if (scrollState === "participacao") {
            contrato.scrollIntoView({ behavior: "smooth", block: "start" });
            scrollState = "contrato";
            titulo.style.paddingLeft = "285px";
            titulo.style.paddingRight = "0px";
            titulo.style.width = "1175px";
            titulo.style.textAlign = "left";
        } else {
            participacao.scrollIntoView({ behavior: "smooth", block: "start" });
            scrollState = "participacao";
            titulo.style.paddingLeft = "0px";
            titulo.style.paddingRight = "275px";
            titulo.style.width = "1185px";
            titulo.style.textAlign = "end";
        }
    }
}

function infoParticipacao() {
    document.getElementById("janelaInfoPart").style.display = "block";
    setTimeout(() => {
        document.getElementById("sairInfo").style.display = "block";
    }, 5000);
}

function fecharInfo() {
    document.getElementById("janelaInfoPart").style.display = "none";
    document.getElementById("sairInfo").style.display = "none";
}

function atualizarValorContrato() {
    const valorTotal = document.getElementById("valorTotal").value;
    const valorDisplay = document.querySelector(".valor");

    valorDisplay.textContent = valorTotal;
}

function formatarValorTotal(input) {
    let valorCampo = input.value.replace(/\D/g, "");
    valorCampo = (valorCampo / 100).toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    input.value = "R$ " + valorCampo;
    atualizarValorContrato();
    calcularDesconto();
}

function atualizarDistribuicao(origem) {
    const totalContrato = parseFloat(document.getElementById("valorTotal").value.replace(/\D/g, "")) / 100 || 0;

    const inputResidencialPorcent = document.getElementById("residencialPorcent");
    const inputInterioresPorcent = document.getElementById("interioresPorcent");

    const inputValorResidencial = document.getElementById("valorResidencial");
    const inputValorInteriores = document.getElementById("valorInteriores");

    let residencialPorcent = parseFloat(inputResidencialPorcent.value.replace("%", "").replace(",", ".")) || 0;
    let interioresPorcent = parseFloat(inputInterioresPorcent.value.replace("%", "").replace(",", ".")) || 0;

    let valorResidencial = parseFloat(inputValorResidencial.value.replace(/\D/g, "")) / 100 || 0;
    let valorInteriores = parseFloat(inputValorInteriores.value.replace(/\D/g, "")) / 100 || 0;

    if (origem === "residencialPorcent") {
        valorResidencial = (totalContrato * residencialPorcent) / 100;
        interioresPorcent = 100 - residencialPorcent;
        valorInteriores = totalContrato - valorResidencial;
    } else if (origem === "interioresPorcent") {
        valorInteriores = (totalContrato * interioresPorcent) / 100;
        residencialPorcent = 100 - interioresPorcent;
        valorResidencial = totalContrato - valorInteriores;
    } else if (origem === "valorResidencial") {
        residencialPorcent = (valorResidencial / totalContrato) * 100;
        interioresPorcent = 100 - residencialPorcent;
        valorInteriores = totalContrato - valorResidencial;
    } else if (origem === "valorInteriores") {
        interioresPorcent = (valorInteriores / totalContrato) * 100;
        residencialPorcent = 100 - interioresPorcent;
        valorResidencial = totalContrato - valorInteriores;
    }

    inputResidencialPorcent.value = residencialPorcent.toFixed(2) + "%";
    inputInterioresPorcent.value = interioresPorcent.toFixed(2) + "%";

    inputValorResidencial.value = formatarMoeda(valorResidencial);
    inputValorInteriores.value = formatarMoeda(valorInteriores);
}

function formatarMoeda(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function marcarVista(tipo) {
    const formaContainer = document.getElementById("forma");
    document.querySelector('input[name="a-prazo"][id="aPrazo"]').checked = false;

    formaContainer.innerHTML = "";

    if (tipo === "vista") {
        const opcoesDesconto = `
            <p style="text-align: left;">Selecione uma das opções de desconto abaixo: </p>
            <div style="width: 300px; margin-left: 30px; text-align: left;">
            <label>
                <input type="radio" name="desconto" value="0" checked> Sem Desconto
            </label><br>
            <label>
                <input type="radio" name="desconto" value="5"> Desconto de 5%
            </label><br>
            <label>
                <input type="radio" name="desconto" value="personalizado"> Desconto personalizado:
                <input type="text" id="descontoPersonalizado" class="formaInput" placeholder="100%" style="width: 58px; text-align: center;" oninput="addPorcentagem()">
            </label><br>
            <label>
                <input type="radio" id="campoReais" name="desconto" value="reais"> Desconto em Reais 
                <input type="text" id="descontoReaisValor" class="formaInput" placeholder="R$ 000.000.000,00" style="width: 118px; text-align: center;" oninput="formatarValorTotal(this)">
            </label>
            </div><br>
        `;

        formaContainer.innerHTML = `
            ${opcoesDesconto}
            <div id="valorFinal">
                Valor Final: <span id="valorAtualizado">0,00</span>
            </div>
        `;

        const descontoInputs = formaContainer.querySelectorAll('input[name="desconto"]');
        descontoInputs.forEach(input => {
            input.addEventListener("change", calcularDesconto);
        });

        const descontoPersonalizado = document.getElementById("descontoPersonalizado");
        descontoPersonalizado.addEventListener("input", calcularDesconto);

        calcularDesconto();
    }
}

function addPorcentagem() {
    const input = document.getElementById("descontoPersonalizado");
    if (input === null) return;

    let valor = input.value;

    valor = valor.replace(",", ".");
    valor = valor.replace(/[^0-9.]/g, "");

    const partes = valor.split(".");
    if (partes.length > 2) {
        valor = partes[0] + "." + partes.slice(1).join("");
    }

    if (valor.startsWith(".")) {
        valor = "0" + valor;
    }

    let valorNumerico = parseFloat(valor);
    if (!isNaN(valorNumerico) && valorNumerico > 100) {
        valorNumerico = 100;
        valor = "100";
    }

    input.value = valor !== "" ? valor + "%" : "%";
}

function addPorcentagemPart(input) {
    if (input === null) return;

    let valor = input.value;

    valor = valor.replace(",", ".");
    valor = valor.replace(/[^0-9.]/g, "");

    const partes = valor.split(".");
    if (partes.length > 2) {
        valor = partes[0] + "." + partes.slice(1).join("");
    }

    if (valor.startsWith(".")) {
        valor = "0" + valor;
    }

    let valorNumerico = parseFloat(valor);
    if (!isNaN(valorNumerico) && valorNumerico > 100) {
        valorNumerico = 100;
        valor = "100";
    }

    input.value = valor !== "" ? valor + "%" : "%";
}

function calcularDesconto() {
    const campoReais = document.getElementById("campoReais");
    if (campoReais === null) return;
    addPorcentagem();
    const valorTotalInput = document.getElementById("valorTotal");
    let valorTotal = parseFloat(valorTotalInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    let desconto = 0;

    if (campoReais.checked) {
        const descontoReaisInput = document.getElementById("descontoReaisValor");
        desconto = parseFloat(descontoReaisInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;
        desconto = Math.min(desconto, valorTotal);
        valorTotal -= desconto;
    } else {
        const descontoSelecionado = document.querySelector('input[name="desconto"]:checked').value;
        if (descontoSelecionado === "personalizado") {
            const descontoPersonalizadoInput = document.getElementById("descontoPersonalizado");
            desconto = parseFloat(descontoPersonalizadoInput.value.replace(",", ".")) || 0;
        } else {
            desconto = parseFloat(descontoSelecionado) || 0;
        }
        valorTotal -= valorTotal * desconto / 100;
    }

    const valorFormatado = formatarValor(valorTotal);
    document.getElementById("valorAtualizado").textContent = valorFormatado;
}

function marcarPrazo(tipo) {
    const formaContainer = document.getElementById("forma");
    document.querySelector('input[name="a-vista"][id="aVista"]').checked = false;

    formaContainer.innerHTML = "";

    formaContainer.textContent = "Selecione as parcelas do contrato:";

    if (tipo === "prazo") {
        const select = document.createElement("select");
        select.id = "parcelas";
        select.onchange = criarCamposParcelas;

        const opcoes = ["2", "4", "6", "8", "10", "12", "Personalizado"];
        opcoes.forEach(opcao => {
            const option = document.createElement("option");
            option.value = opcao.toLowerCase();
            option.textContent = opcao;
            select.appendChild(option);
        });

        formaContainer.appendChild(select);

        const parcelasContainer = document.createElement("div");
        parcelasContainer.id = "parcelasContainer";
        formaContainer.appendChild(parcelasContainer);

        const botao = document.createElement("button");
        botao.className = "botao";
        botao.textContent = "Dividir Parcelas Iguais";
        botao.style.marginTop = "5px";
        botao.style.marginBottom = "10px";
        botao.onclick = dividir;
        formaContainer.appendChild(botao);
    }
}

function marcarPrazoAtt(tipo) {
    const formaContainer = document.getElementById("forma");
    document.querySelector('input[name="a-vista"][id="aVista"]').checked = false;

    formaContainer.innerHTML = "";

    formaContainer.textContent = "Selecione as parcelas do contrato:";

    if (tipo === "prazo") {
        const select = document.createElement("select");
        select.id = "parcelas";
        select.onchange = criarCamposParcelasAtt;

        const opcoes = ["2", "4", "6", "8", "10", "12", "Personalizado"];
        opcoes.forEach(opcao => {
            const option = document.createElement("option");
            option.value = opcao.toLowerCase();
            option.textContent = opcao;
            select.appendChild(option);
        });

        formaContainer.appendChild(select);

        const parcelasContainer = document.createElement("div");
        parcelasContainer.id = "parcelasContainer";
        formaContainer.appendChild(parcelasContainer);

        const botao = document.createElement("button");
        botao.className = "botao";
        botao.textContent = "Dividir Parcelas Iguais";
        botao.style.marginTop = "5px";
        botao.style.marginBottom = "10px";
        botao.onclick = dividirParcelasPersonalizado;
        formaContainer.appendChild(botao);
    }
}

async function dividirParcelasPersonalizado() {
    const parcelasContainer = document.getElementById("parcelasContainer");
    const valorTotalInput = document.getElementById("valorTotal");
    let valorTotal = parseFloat(valorTotalInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    const parcelasExistentes = parcelasContainer.querySelectorAll("input[type='text']").length;
    const quantidade = parcelasExistentes;

    if (quantidade <= 0) {
        return;
    }

    parcelasContainer.innerHTML = "";

    const contrato = await eel.get_contract_details_all(contratoSelecionadoId)();
    if (!contrato || contrato.error) {
        console.error("⚠️ Contrato não encontrado ou erro na busca!", contrato?.error);
        return;
    }

    const parcelasNormais = contrato.valorParcelas.filter(p => !p.id.startsWith("parcelaPendente_"));
    const parcelasPendentes = contrato.valorParcelas.filter(p => p.id.startsWith("parcelaPendente_"));

    const parcelasNormaisPagas = parcelasNormais.filter(p => p.status === "Pago" || (p.valorPago && p.valorPago > 0));
    const totalPagoNormais = parcelasNormaisPagas.reduce((acc, p) => acc + (p.valorPago || 0), 0);

    const parcelasPendentesPagas = parcelasPendentes.filter(p => p.status === "Pago" || (p.valorPago && p.valorPago > 0));
    const totalPagoPendente = parcelasPendentesPagas.reduce((acc, p) => acc + (p.valorPago || 0), 0);

    const totalDividaPendentes = parcelasPendentes
        .filter(p => p.status === "pendente")
        .reduce((acc, p) => acc + (Number(p.valorNumerico) || 0), 0);

    let restante = valorTotal - totalPagoNormais - (totalDividaPendentes + totalPagoPendente);
    if (restante < 0) restante = 0;

    const parcelasSalvas = parcelasNormais.length;

    if (quantidade < parcelasSalvas) {
        console.warn("⚠️ [LOG] Tentativa de reduzir parcelas detectada!");
        document.getElementById('resultadoPagamento').innerText = 'Quantidade nova menor que a atual!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";

            const avisoContainer = document.createElement("div");
            avisoContainer.style.textAlign = "center";

            const aviso = document.createElement("span");
            aviso.textContent = "Quantidade:";

            const campoQuantidade = document.createElement("input");
            campoQuantidade.id = "npQuantidade";
            campoQuantidade.type = "number";
            campoQuantidade.min = 1;
            campoQuantidade.placeholder = "Número Parcelas";
            campoQuantidade.onchange = () => {
                const quantidade = parseInt(campoQuantidade.value);
                qtPersonalizado = quantidade;
                if (quantidade > 0) {
                    criarCamposPersonalizados(quantidade);
                    dividirParcelasPersonalizado();
                }
            };

            avisoContainer.appendChild(aviso);
            avisoContainer.appendChild(campoQuantidade);
            parcelasContainer.appendChild(avisoContainer);
        }, 4000);
        return;
    }

    // --- Geração de inputs para parcelas normais ---
    if (quantidade > 0) {
        const qtdRestante = quantidade - parcelasNormaisPagas.length;
        const valorParcelaRestante = qtdRestante > 0 ? (restante / qtdRestante) : 0;

        for (let i = 0; i < quantidade; i++) {
            const parcelaLabel = document.createElement("label");
            parcelaLabel.textContent = `${i + 1}ª Parcela: `;

            const parcelaInput = document.createElement("input");
            parcelaInput.type = "text";
            parcelaInput.id = `parcela${i + 1}`;

            const parcelaExistente = parcelasNormais[i];

            // 🪙 Mantém parcelas normais já pagas
            if (parcelaExistente && (parcelaExistente.status === "Pago" || parcelaExistente.valorPago > 0)) {
                parcelaInput.value = parcelaExistente.valor;
                parcelaInput.style.background = "#d1ffd6";
                parcelaInput.disabled = true;
            } else {
                parcelaInput.value = formatarValor(valorParcelaRestante);
            }

            parcelaInput.oninput = () => formatarValorCampo(parcelaInput);
            parcelaInput.onblur = () => formatarValorCampo(parcelaInput);

            parcelaLabel.appendChild(parcelaInput);
            parcelasContainer.appendChild(parcelaLabel);
            parcelasContainer.appendChild(document.createElement("br"));
        }
    }
}

function dividir() {
    const parcelasContainer = document.getElementById("parcelasContainer");
    const valorTotalInput = document.getElementById("valorTotal");
    const setaImage = document.getElementById("setaImage");

    let valorTotal = parseFloat(valorTotalInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    const select = document.getElementById("parcelas");
    let quantidade = 0;

    if (select.value === "personalizado") {
        quantidade = qtPersonalizado || 0;

        if (quantidade <= 0) {
            const campoQuantidade = parcelasContainer.querySelector("input[type='number']");
            quantidade = parseInt(campoQuantidade?.value) || 0;
        }

        if (quantidade <= 0) {
            document.getElementById('resultadoPagamento').innerText = "Informe uma quantidade válida de parcelas.";
            setTimeout(() => {
                document.getElementById('resultadoPagamento').innerText = "";
                iniciarPagamento();
            }, 4000);
            return;
        }
    } else {
        quantidade = parseInt(select.value);
    }

    if (quantidade > 0) {
        let valorParcela = valorTotal / quantidade;

        parcelasContainer.innerHTML = "";

        for (let i = 1; i <= quantidade; i++) {
            const parcelaLabel = document.createElement("label");
            parcelaLabel.textContent = `${i}ª Parcela: `;

            const parcelaInput = document.createElement("input");
            parcelaInput.type = "text";

            parcelaInput.value = formatarValor(valorParcela);
            parcelaInput.id = `parcela${i}`;

            parcelaInput.oninput = () => formatarValorCampo(parcelaInput);
            parcelaInput.onblur = () => formatarValorCampo(parcelaInput);

            parcelaLabel.appendChild(parcelaInput);
            parcelasContainer.appendChild(parcelaLabel);
            parcelasContainer.appendChild(document.createElement("br"));
        }
        if (setaImage.src.includes("setaUp.gif")) {
            parcelasContainer.style.maxHeight = "";
        } else {
            parcelasContainer.style.maxHeight = "150px";
        }
    } else {
        document.getElementById('resultadoPagamento').innerText = "Selecione uma quantidade válida de parcelas.";
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            iniciarPagamento();
        }, 4000);
    }
}

function formatarValor(valor) {
    let valorFormatado = (valor).toFixed(2).replace(".", ",");
    valorFormatado = valorFormatado.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return "R$ " + valorFormatado;
}

let qtPersonalizado = 0;

function criarCamposParcelas() {
    const parcelasContainer = document.getElementById("parcelasContainer");
    const valorTotalInput = document.getElementById("valorTotal");
    let valorTotal = parseFloat(valorTotalInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    parcelasContainer.innerHTML = "";

    const select = document.getElementById("parcelas");
    const quantidade = select.value === "personalizado" ? 0 : parseInt(select.value);

    if (quantidade > 0) {
        let valorParcela = valorTotal / quantidade;

        const valorParcelaFormatado = formatarValor(valorParcela);

        for (let i = 1; i <= quantidade; i++) {
            const parcelaLabel = document.createElement("label");
            parcelaLabel.textContent = `${i}ª Parcela: `;

            const parcelaInput = document.createElement("input");
            parcelaInput.type = "text";
            parcelaInput.value = valorParcelaFormatado;
            parcelaInput.id = `parcela${i}`;

            parcelaInput.oninput = () => formatarValorCampo(parcelaInput);
            parcelaInput.onblur = () => formatarValorCampo(parcelaInput);

            parcelaLabel.appendChild(parcelaInput);
            parcelasContainer.appendChild(parcelaLabel);
            parcelasContainer.appendChild(document.createElement("br"));
        }
    } else if (select.value === "personalizado") {
        const avisoContainer = document.createElement("div");
        avisoContainer.style.textAlign = "center";

        const aviso = document.createElement("span");
        aviso.textContent = "Quantidade:";

        const campoQuantidade = document.createElement("input");
        campoQuantidade.id = "npQuantidade"
        campoQuantidade.type = "number";
        campoQuantidade.min = 1;
        campoQuantidade.placeholder = "Número Parcelas";
        campoQuantidade.onchange = () => {
            const quantidade = parseInt(campoQuantidade.value);
            qtPersonalizado = quantidade;
            if (quantidade > 0) {
                criarCamposPersonalizados(quantidade);
            }
        };

        avisoContainer.appendChild(aviso);
        avisoContainer.appendChild(campoQuantidade);

        parcelasContainer.appendChild(avisoContainer);
    }
}

async function criarCamposParcelasAtt() {

    const parcelasContainer = document.getElementById("parcelasContainer");
    const valorTotalInput = document.getElementById("valorTotal");
    let valorTotal = parseFloat(valorTotalInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    parcelasContainer.innerHTML = "";

    const select = document.getElementById("parcelas");

    const quantidade = select.value === "personalizado" ? 0 : parseInt(select.value);

    const contrato = await eel.get_contract_details_all(contratoSelecionadoId)();
    if (!contrato || contrato.error) {
        console.error("⚠️ Contrato não encontrado ou erro na busca!", contrato?.error);
        return;
    }

    const parcelasNormais = contrato.valorParcelas.filter(p => !p.id.startsWith("parcelaPendente_"));
    const parcelasPendentes = contrato.valorParcelas.filter(p => p.id.startsWith("parcelaPendente_"));

    const parcelasNormaisPagas = parcelasNormais.filter(p => p.status === "Pago" || (p.valorPago && p.valorPago > 0));
    const totalPagoNormais = parcelasNormaisPagas.reduce((acc, p) => acc + (p.valorPago || 0), 0);

    const parcelasPendentesPagas = parcelasPendentes.filter(p => p.status === "Pago" || (p.valorPago && p.valorPago > 0));
    const totalPagoPendente = parcelasPendentesPagas.reduce((acc, p) => acc + (p.valorPago || 0), 0);

    const totalDividaPendentes = parcelasPendentes
        .filter(p => p.status === "pendente")
        .reduce((acc, p) => acc + (Number(p.valorNumerico) || 0), 0);

    let restante = valorTotal - totalPagoNormais - (totalDividaPendentes + totalPagoPendente);
    if (restante < 0) restante = 0;

    const parcelasSalvas = parcelasNormais.length;

    // 🚫 Impede reduzir o número de parcelas já salvas
    if (quantidade < parcelasSalvas && select.value != "personalizado") {
        console.warn("⚠️ [LOG] Tentativa de reduzir parcelas detectada!");
        document.getElementById('resultadoPagamento').innerText = 'Quantidade nova menor que a atual!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
        }, 4000);
        return;
    }

    // --- Geração de inputs para parcelas normais ---
    if (quantidade > 0) {
        const qtdRestante = quantidade - parcelasNormaisPagas.length;
        const valorParcelaRestante = qtdRestante > 0 ? (restante / qtdRestante) : 0;

        for (let i = 0; i < quantidade; i++) {
            const parcelaLabel = document.createElement("label");
            parcelaLabel.textContent = `${i + 1}ª Parcela: `;

            const parcelaInput = document.createElement("input");
            parcelaInput.type = "text";
            parcelaInput.id = `parcela${i + 1}`;

            const parcelaExistente = parcelasNormais[i];

            // 🪙 Mantém parcelas normais já pagas
            if (parcelaExistente && (parcelaExistente.status === "Pago" || parcelaExistente.valorPago > 0)) {
                parcelaInput.value = parcelaExistente.valor;
                parcelaInput.style.background = "#d1ffd6";
                parcelaInput.disabled = true;
            } else {
                parcelaInput.value = formatarValor(valorParcelaRestante);
            }

            parcelaInput.oninput = () => formatarValorCampo(parcelaInput);
            parcelaInput.onblur = () => formatarValorCampo(parcelaInput);

            parcelaLabel.appendChild(parcelaInput);
            parcelasContainer.appendChild(parcelaLabel);
            parcelasContainer.appendChild(document.createElement("br"));
        }
    } else if (select.value === "personalizado") {
        const avisoContainer = document.createElement("div");
        avisoContainer.style.textAlign = "center";

        const aviso = document.createElement("span");
        aviso.textContent = "Quantidade:";

        const campoQuantidade = document.createElement("input");
        campoQuantidade.id = "npQuantidade";
        campoQuantidade.type = "number";
        campoQuantidade.min = 1;
        campoQuantidade.placeholder = "Número Parcelas";
        campoQuantidade.onchange = () => {
            const quantidade = parseInt(campoQuantidade.value);
            qtPersonalizado = quantidade;
            if (quantidade > 0) {
                criarCamposPersonalizados(quantidade);
                dividirParcelasPersonalizado();
            }
        };

        avisoContainer.appendChild(aviso);
        avisoContainer.appendChild(campoQuantidade);
        parcelasContainer.appendChild(avisoContainer);
    }
}

function formatarValorCampo(input) {
    let valor = input.value.replace(/\D/g, "");
    if (valor) {
        valor = (parseFloat(valor) / 100).toFixed(2)
            .replace(".", ",")
            .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        input.value = "R$ " + valor;
    } else {
        input.value = "";
    }
}

function criarCamposPersonalizados(quantidade) {
    const parcelasContainer = document.getElementById("parcelasContainer");
    const valorTotalInput = document.getElementById("valorTotal");
    let valorTotal = parseFloat(valorTotalInput.value.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    parcelasContainer.innerHTML = "";

    if (quantidade > 0) {
        let valorParcela = valorTotal / quantidade;
        valorParcela = formatarValor(valorParcela);

        for (let i = 1; i <= quantidade; i++) {
            const parcelaLabel = document.createElement("label");
            parcelaLabel.textContent = `${i}ª Parcela: `;

            const parcelaInput = document.createElement("input");
            parcelaInput.type = "text";
            parcelaInput.value = valorParcela;
            parcelaInput.id = `parcela${i}`;

            parcelaInput.oninput = () => formatarValorCampo(parcelaInput);
            parcelaInput.onblur = () => formatarValorCampo(parcelaInput);

            parcelaLabel.appendChild(parcelaInput);
            parcelasContainer.appendChild(parcelaLabel);
            parcelasContainer.appendChild(document.createElement("br"));
        }
    }
}

function cad() {
    document.getElementById("cad-func").style.display = "block";
    let cadFunc = document.getElementById("cad-func");

    if (cadFunc.style.width === "390px") {
        cadFunc.animate([
            { width: "390px", height: "420px", opacity: 1 },
            { width: "0px", height: "0px", opacity: 0 }
        ], { duration: 500, fill: "forwards" });
    } else {
        cadFunc.animate([
            { width: "0px", height: "0px", opacity: 0 },
            { width: "390px", height: "420px", opacity: 1 }
        ], { duration: 500, fill: "forwards" });
    }
    //dragElement(document.getElementById("cad-func"), document.getElementById("cad-func-handle"));
}

function fecharTela() {
    document.getElementById("cad-func").classList.toggle("desativado");
    document.getElementById("cad-func").style.whiteSpace = "nowrap";
    document.getElementById("cad-func").style.display = "none";
    document.getElementById("editarFunc").style.display = "none";
    abriuEditor = false;
}

let abriuEditor = false;

function editarFuncionarios() {
    let cadFunc = document.getElementById("cad-func");
    let editFunc = document.getElementById("editarFunc");
    let cadastroFunc = document.getElementById("cadastro-func");
    buscarFuncionario();

    let estiloAtual = window.getComputedStyle(cadFunc);
    let larguraAtual = parseFloat(estiloAtual.width);
    let alturaAtual = parseFloat(estiloAtual.height);

    let larguraFinal = 850;
    let alturaFinal = 420;

    let estiloAtual2 = window.getComputedStyle(cadastroFunc);
    let larguraAtual2 = parseFloat(estiloAtual2.marginRight);

    let larguraFinal2 = 10;

    editFunc.style.display = "block";
    cadFunc.style.whiteSpace = "normal";

    if (abriuEditor === false) {
        abriuEditor = true;
        if (larguraAtual < larguraFinal) {
            cadFunc.animate([
                { width: `${larguraAtual}px`, height: `${alturaAtual}px`, opacity: 1 },
                { width: `${larguraFinal}px`, height: `${alturaFinal}px`, opacity: 1 }
            ], { duration: 500, fill: "forwards" }).onfinish = () => {
                cadFunc.style.width = `${larguraFinal}px`;
                cadFunc.style.height = `${alturaFinal}px`;
                cadFunc.style.left = "17%";
            };
        }

        if (larguraAtual2 > larguraFinal2) {
            cadastroFunc.animate([
                { marginRight: `${larguraAtual2}%` },
                { marginRight: `${larguraFinal2}%` }
            ], { duration: 500, fill: "forwards" }).onfinish = () => {
                cadastroFunc.style.marginRight = `${larguraFinal2}%`;
            };
        }
    } else {
    }
}

//Funções de cadastro do Funcionário

async function cadastrarFuncionario() {
    let funcionario;
    const nome = document.getElementById("nomeFuncionario").value.trim();
    const cargo = document.getElementById("cargoFuncionario").value.trim();
    const cpf = document.getElementById("cpfFuncionario").value.trim();
    const contato = document.getElementById("contatoFuncionario").value.trim();

    if (!nome || !cargo || !cpf || !contato) {
        document.getElementById('resultadoFuncionario').innerHTML =
            `<span style="color: red;">Preencha todos os campos antes de cadastrar!</span>`;
        setTimeout(() => {
            limparResult();
        }, 5000);
        return;
    }

    const funcionarios = await eel.get_funcionarios()();
    const cpfExiste = funcionarios.some(f => f.cpf === cpf);

    if (cpfExiste) {
        document.getElementById('resultadoFuncionario').innerHTML =
            `<span style="color: red;">Erro: Já existe um funcionário <br> cadastrado com esse CPF!
            <br><br> Verifique a lista dos funcionários cadsatrados <br> pesquisando pelo mesmo CPF!</span>`;
        setTimeout(() => {
            limparResult();
        }, 5000);
        return;
    }

    funcionario = { nome, cargo, cpf, contato };

    const resultado = await eel.add_funcionario(funcionario)();
    buscarFuncionario();

    document.getElementById('resultadoFuncionario').innerHTML =
        `Funcionário cadastrado: ${resultado.nome},<br> realizado com sucesso!`;

    setTimeout(() => {
        limparFormularioFunc();
    }, 5000);
}

function limparResult() {
    document.getElementById('resultadoFuncionario').innerHTML = '';
}

function limparFormularioFunc() {
    document.getElementById('nomeFuncionario').value = '';
    document.getElementById('cargoFuncionario').value = '';
    document.getElementById('cpfFuncionario').value = '';
    document.getElementById('contatoFuncionario').value = '';
    document.getElementById('resultadoFuncionario').innerHTML = '';
}

async function buscarFuncionario() {
    const query = document.getElementById('buscarFuncionario').value;
    const query2 = document.getElementById('buscarFuncionarioSelecao').value;

    const resultados1 = await eel.search_funcionarios(query)();
    const resultados2 = await eel.search_funcionarios(query2)();

    const listaFuncionario = document.getElementById('listaFuncionario');
    const listaFuncionarioSelecao = document.getElementById('listaFuncionarioSelecao');

    listaFuncionario.innerHTML = '';
    listaFuncionarioSelecao.innerHTML = '';

    if (resultados1.length === 0) {
        listaFuncionario.innerHTML = '<p style="text-align: center;">Nenhum funcionário encontrado.</p>';
    } else {
        resultados1.forEach(funcionario => {
            if (funcionariosOcultos.has(String(funcionario.id))) return;

            const funcionarioDiv = document.createElement('div');
            funcionarioDiv.id = `funcionario_${funcionario.id}`;
            funcionarioDiv.classList.add('funcionario-item');
            funcionarioDiv.textContent = `ID: ${funcionario.id}, Nome: ${funcionario.nome}, Cargo: ${funcionario.cargo}, CPF: ${funcionario.cpf}`;
            funcionarioDiv.onclick = () => selecionarFuncionario(funcionarioDiv, funcionario.id);
            listaFuncionario.appendChild(funcionarioDiv);
        });
    }

    if (resultados2.length === 0) {
        listaFuncionarioSelecao.innerHTML = '<p style="text-align: center;">Nenhum funcionário encontrado.</p>';
    } else {
        resultados2.forEach(funcionario => {
            if (funcionariosOcultos.has(String(funcionario.id))) return;

            const funcionarioDiv = document.createElement('div');
            funcionarioDiv.id = `funcionario_${funcionario.id}`;
            funcionarioDiv.classList.add('funcionario-item');
            funcionarioDiv.textContent = `ID: ${funcionario.id}, Nome: ${funcionario.nome}, Cargo: ${funcionario.cargo}, CPF: ${funcionario.cpf}`;
            funcionarioDiv.onclick = () => selecionarFuncionario(funcionarioDiv, funcionario.id);
            listaFuncionarioSelecao.appendChild(funcionarioDiv);
        });
    }
}

let funcionarioSelecionadoId = null;

function selecionarFuncionario(element, funcionario_id) {
    const funcionarios = document.querySelectorAll('.funcionario-item');

    if (funcionarioSelecionadoId === funcionario_id) {
        element.classList.remove('selecionado');
        funcionarioSelecionadoId = null;
        alterarEstadoBotoes(funcionario_id);
    } else {
        funcionarios.forEach(item => {
            item.classList.remove('selecionado');

        });
        element.classList.add('selecionado');
        funcionarioSelecionadoId = funcionario_id;
        alterarEstadoBotoes(funcionario_id);
    }
}

function alterarEstadoBotoes(id) {
    const botaoEditar = document.getElementById('botaoEditar');
    const botaoSalvar = document.getElementById('botaoSalvar');
    const botaoExcluir = document.getElementById('botaoExcluir');

    if (funcionarioSelecionadoId === null) {
        botaoEditar.classList.remove('ativo');
        botaoSalvar.classList.remove('ativo');
        botaoExcluir.classList.remove('ativo');

        botaoSalvar.textContent = "Cadastrar";
        botaoExcluir.textContent = "Fechar";

        botaoEditar.onclick = function () {
            editarFuncionarios();
        };
        botaoSalvar.onclick = function () {
            cadastrarFuncionario();
        };
        botaoExcluir.onclick = function () {
            fecharTela();
        };
    } else {
        botaoEditar.classList.add('ativo');
        botaoSalvar.classList.add('ativo');
        botaoExcluir.classList.add('ativo');

        botaoSalvar.textContent = "Salvar";
        botaoExcluir.textContent = "Excluir";

        botaoEditar.onclick = function () {
            editarDadosFuncionarios();
        };
        botaoSalvar.onclick = function () {
            salvarFuncionario();
        }
        botaoExcluir.onclick = function () {
            excluirFuncionario();
        };
    }
}

async function editarDadosFuncionarios() {
    if (funcionarioSelecionadoId !== null) {
        try {
            const funcionario = await eel.obter_funcionario(funcionarioSelecionadoId)();

            document.getElementById('nomeFuncionario').value = funcionario.nome || '';
            document.getElementById('cargoFuncionario').value = funcionario.cargo || '';
            document.getElementById('cpfFuncionario').value = funcionario.cpf || '';
            document.getElementById('contatoFuncionario').value = funcionario.contato || '';

        } catch (error) {
            console.error("Erro ao obter dados do Funcionário:", error);
            document.getElementById('resultadoFuncionario').innerHTML = `Erro ao obter dados do Funcionário!`;
        }
    } else {
        document.getElementById('resultadoFuncionario').innerHTML = `Selecione um Funcário para editar!`;
    }
}

async function salvarFuncionario() {
    try {
        const funcionario = await eel.obter_funcionario(funcionarioSelecionadoId)();

        funcionario.nome = document.getElementById('nomeFuncionario')?.value || '';
        funcionario.cargo = document.getElementById('cargoFuncionario')?.value || '';
        funcionario.cpf = document.getElementById('cpfFuncionario')?.value || '';
        funcionario.contato = document.getElementById('contatoFuncionario')?.value || '';

        await eel.salvar_funcionario(funcionario)();

        document.getElementById('resultadoFuncionario').innerHTML = `Funcionário salvo com sucesso!`;
        buscarFuncionario();
        funcionarioSelecionadoId = null;
        alterarEstadoBotoes(funcionarioSelecionadoId);
        setTimeout(() => {
            limparFormularioFunc();
        }, 5000);
    } catch (error) {
        console.error("Erro ao chamar salvar_funcionario:", error);
        document.getElementById('resultadoFuncionario').innerHTML = `Erro ao salvar Funcionário: ${error.message}`;
    }
}

async function excluirFuncionario() {
    if (funcionarioSelecionadoId !== null) {
        try {
            const resultado = await eel.excluir_funcionario(funcionarioSelecionadoId)();
            if (resultado.success) {
                document.getElementById('resultadoFuncionario').innerHTML = `Funcionário excluído com sucesso!`;
                buscarFuncionario();
                funcionarioSelecionadoId = null;
                alterarEstadoBotoes(funcionarioSelecionadoId);
                setTimeout(() => {
                    limparFormularioFunc();
                }, 5000);
            } else {
                document.getElementById('resultadoFuncionario').innerHTML = `Erro ao excluir funcionário!`;
            }
        } catch (error) {
            console.error("Erro ao chamar excluir_funcionario:", error);
            document.getElementById('resultadoFuncionario').innerHTML = `Erro ao excluir funcionário!`;
        }
    } else {
        document.getElementById('resultadoFuncionario').innerHTML = `Selecione um funcionário para excluir!`;
    }
}

function adicionarFuncionario() {
    const setaImage = document.getElementById("setaImage");
    const selecionarFuncionario = document.getElementById('selecaoFuncionario');
    const listaFuncionanrio = document.getElementById("listaFuncionarioSelecao");
    selecionarFuncionario.style.display = "block";
    buscarFuncionario();

    if (setaImage.src.includes("setaUp.gif")) {
        if (selecionarFuncionario.style.width === "430px") {
            selecionarFuncionario.animate([
                { width: "430px", height: "369px", opacity: 1 },
                { width: "0px", height: "0px", opacity: 0 }
            ], { duration: 500, fill: "forwards" });
        } else {
            selecionarFuncionario.animate([
                { width: "0px", height: "0px", opacity: 0 },
                { width: "430px", height: "369px", opacity: 1 }
            ], { duration: 500, fill: "forwards" });
        }
        listaFuncionanrio.style.height = "";
    } else {
        if (selecionarFuncionario.style.width === "430px") {
            selecionarFuncionario.animate([
                { width: "430px", height: "423px", opacity: 1 },
                { width: "0px", height: "0px", opacity: 0 }
            ], { duration: 500, fill: "forwards" });
        } else {
            selecionarFuncionario.animate([
                { width: "0px", height: "0px", opacity: 0 },
                { width: "430px", height: "423px", opacity: 1 }
            ], { duration: 500, fill: "forwards" });
        }
        listaFuncionanrio.style.height = "229px";
    }
    setTimeout(() => {
        restaurarFuncionarios();
    }, 500);
}

function restaurarFuncionarios() {
    const listaFuncionarios = document.querySelectorAll(".funcionario-item");

    listaFuncionarios.forEach((funcionario) => {
        const id = funcionario.id.replace("funcionario_", "");

        if (funcionariosOcultos.has(id)) {
            funcionario.style.display = "none";
        }
    });
}

let funcionariosOcultos = new Set();

async function confirmarSelecao() {

    const nomeFuncionario = await eel.obter_funcionario(funcionarioSelecionadoId)();

    const listaFuncionarios = document.querySelectorAll(".funcionario-item");

    listaFuncionarios.forEach((funcionario) => {
        if (funcionario.innerText.includes(nomeFuncionario.nome)) {
            funcionario.style.display = "none";
            funcionariosOcultos.add(funcionario.id.replace("funcionario_", ""));
        }
    });

    const novaListaFuncionario = document.createElement('div');
    novaListaFuncionario.id = `listaFunc_${funcionarioSelecionadoId}`;
    novaListaFuncionario.className = 'listaPessoaAuto';
    novaListaFuncionario.style.display = 'flex';
    novaListaFuncionario.style.alignItems = 'center';
    novaListaFuncionario.style.justifyContent = 'stretch';

    const botaoRemover = document.createElement('button');
    botaoRemover.className = 'deleteButton';
    botaoRemover.style.left = '20px';
    botaoRemover.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 50 59" class="bin">
        <path fill="#B5BAC1" d="M0 7.5C0 5.01472 2.01472 3 4.5 3H45.5C47.9853 3 50 5.01472 50 7.5V7.5C50 8.32843 49.3284 9 48.5 9H1.5C0.671571 9 0 8.32843 0 7.5V7.5Z"></path>
        <path fill="#B5BAC1" d="M17 3C17 1.34315 18.3431 0 20 0H29.3125C30.9694 0 32.3125 1.34315 32.3125 3V3H17V3Z"></path>
        <path fill="#B5BAC1" d="M2.18565 18.0974C2.08466 15.821 3.903 13.9202 6.18172 13.9202H43.8189C46.0976 13.9202 47.916 15.821 47.815 18.0975L46.1699 55.1775C46.0751 57.3155 44.314 59.0002 42.1739 59.0002H7.8268C5.68661 59.0002 3.92559 57.3155 3.83073 55.1775L2.18565 18.0974ZM18.0003 49.5402C16.6196 49.5402 15.5003 48.4209 15.5003 47.0402V24.9602C15.5003 23.5795 16.6196 22.4602 18.0003 22.4602C19.381 22.4602 20.5003 23.5795 20.5003 24.9602V47.0402C20.5003 48.4209 19.381 49.5402 18.0003 49.5402ZM29.5003 47.0402C29.5003 48.4209 30.6196 49.5402 32.0003 49.5402C33.381 49.5402 34.5003 48.4209 34.5003 47.0402V24.9602C34.5003 23.5795 33.381 22.4602 32.0003 22.4602C30.6196 22.4602 29.5003 23.5795 29.5003 24.9602V47.0402Z" clip-rule="evenodd" fill-rule="evenodd"></path>
        <path fill="#B5BAC1" d="M2 13H48L47.6742 21.28H2.32031L2 13Z"></path>
    </svg>
    <span class="tooltip">Remover</span>
    `;
    botaoRemover.onclick = function () {
        novaListaFuncionario.remove();
        divResidencial.remove();
        divInteriores.remove();
        const funcionarioId = novaListaFuncionario.id.replace("listaFunc_", "");
        if (funcionariosOcultos.has(funcionarioId)) {
            funcionariosOcultos.delete(funcionarioId);
        }
    };

    const nomeSpan = document.createElement('span');
    nomeSpan.innerHTML = `<b>${nomeFuncionario.nome}</b>`;
    nomeSpan.style.position = 'relative';
    nomeSpan.style.left = '20px';

    novaListaFuncionario.appendChild(botaoRemover);
    novaListaFuncionario.appendChild(nomeSpan);

    document.querySelector('.listaPessoas').appendChild(novaListaFuncionario);

    const checkResidencial = document.createElement('input');
    checkResidencial.type = 'checkbox';
    checkResidencial.id = `residencial_${funcionarioSelecionadoId}`;
    checkResidencial.className = 'checkResidencial';

    const labelResidencial = document.createElement('label');
    labelResidencial.htmlFor = checkResidencial.id;

    const checkInteriores = document.createElement('input');
    checkInteriores.type = 'checkbox';
    checkInteriores.id = `interiores_${funcionarioSelecionadoId}`;
    checkInteriores.className = 'checkInteriores';

    const labelInteriores = document.createElement('label');
    labelInteriores.htmlFor = checkInteriores.id;

    const divResidencial = document.createElement('div');
    divResidencial.className = 'participacaoResidencialAuto';
    divResidencial.appendChild(checkResidencial);
    divResidencial.appendChild(labelResidencial);
    document.querySelector('.participacaoResidencial').appendChild(divResidencial);

    const divInteriores = document.createElement('div');
    divInteriores.className = 'participacaoInterioresAuto';
    divInteriores.appendChild(checkInteriores);
    divInteriores.appendChild(labelInteriores);
    document.querySelector('.participacaoInteriores').appendChild(divInteriores);
}

function fecharSelecao() {
    funcionarioSelecionadoId = null;
    alterarEstadoBotoes(funcionarioSelecionadoId);
    document.getElementById('selecaoFuncionario').style.display = "none";
}

// Funções de Pagamento de Contrato e Funcionário

async function buscarContrato() {
    const query = document.getElementById('buscarContrato').value;
    const resultados = await eel.search_Contratos(query)();
    const listaContrato = document.getElementById('listaContrato');
    listaContrato.innerHTML = '';

    if (resultados.length === 0) {
        listaContrato.innerHTML = '<p style="text-align: center;">Nenhum contrato encontrado.</p>';
    } else {
        resultados.forEach(contrato => {
            const status = (contrato.status || "").trim();

            if (status === "Pago") {
                return;
            }
            const contratoDiv = document.createElement('div');
            contratoDiv.classList.add('contrato-item');
            contratoDiv.textContent = `ID: ${contrato.id}, Nome: ${contrato.nome}, Valor: ${contrato.valor_total}`;

            contratoDiv.onclick = () => selecionarContrato(contratoDiv, contrato.id);
            listaContrato.appendChild(contratoDiv);
        });
    }
}

let contratoSelecionadoId = null;

function selecionarContrato(element, contratoId) {
    const contratos = document.querySelectorAll('.contrato-item');

    if (contratoSelecionadoId === contratoId) {
        element.classList.remove('selecionado');
        contratoSelecionadoId = null;
    } else {
        contratos.forEach(item => {
            item.classList.remove('selecionado');
        });
        if (element) {
            element.classList.add('selecionado');
        }
        contratoSelecionadoId = contratoId;
    }
}

async function editarContrato() {

    if (!contratoSelecionadoId) {
        document.getElementById('resultadoPagamento').innerText = 'Nenhum contrato selecionado!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
        }, 4000);
        return;
    }
    await carregarHtmlContrato();
    await telaEdicaoContrato();
    await eel.get_contract_details(contratoSelecionadoId)();
}

let removeuAbas = false;

async function telaEdicaoContrato() {
    const telaEdicao = document.getElementById("editarContrato");
    const dadosContratoModal = document.getElementById("dadosContratoModal");
    const descricaoContrato = document.getElementById("descricaoContrato");

    telaEdicao.style.display = "block";
    document.getElementById("attEditarContrato").style.display = "none";
    document.getElementById("iniciarPagamento").style.display = "none";

    const alturaAtual = getComputedStyle(telaEdicao).height;

    if (telaEdicao.style.width === "1255px") {
        await telaEdicao.animate([
            { width: "1255px", height: "390px", opacity: 1 },
            { width: "0px", height: "0px", opacity: 0 }
        ], { duration: 1000, fill: "forwards" }).finished;
    } else {
        await telaEdicao.animate([
            { width: "0px", height: "0px", opacity: 0 },
            { width: "1255px", height: "0px", opacity: 1 }
        ], { duration: 1000, fill: "forwards" }).finished;

        await telaEdicao.animate([
            { width: "1255px", height: "0px", opacity: 1 },
            { width: "1255px", height: "390px", opacity: 1 }
        ], { duration: 1000, fill: "forwards" }).finished;
    }

    if (removeuAbas === true) {
        if (alturaAtual !== "450px") {
            await telaEdicao.animate([
                { height: "390px" },
                { height: "450px" }
            ], { duration: 500, fill: "forwards", easing: "ease-in-out" }).finished;
        }
        descricaoContrato.style.height = "150px";
        dadosContratoModal.style.height = "440px";
    }
}

async function sairAttContrato() {
    const telaEdicao = document.getElementById("editarContrato");
    const dadosContratoModal = document.getElementById("dadosContratoModal");
    const descricaoContrato = document.getElementById("descricaoContrato");
    await telaEdicao.animate([
        { width: "1255px", height: "390px", opacity: 1 },
        { width: "0px", height: "0px", opacity: 0 }
    ], { duration: 1000, fill: "forwards" }).finished;
    dadosContratoModal.style.height = "";
    descricaoContrato.style.height = "";
    telaEdicao.style.display = "none";
    document.getElementById("attEditarContrato").style.display = "block";
    document.getElementById("iniciarPagamento").style.display = "block";
}

async function carregarHtmlContrato() {
    const telaEdicao = document.getElementById("editarContrato");

    try {
        const response = await fetch("dadosContrato.html");
        const html = await response.text();
        telaEdicao.innerHTML = html;
        await preencherDadosContrato();
    } catch (error) {
        console.error("Erro ao carregar o HTML:", error);
    }
}

async function telaEdicaoContratoPosicao() {
    const telaEdicao = document.getElementById("editarContrato");
    const dadosContratoModal = document.getElementById("dadosContratoModal");
    const descricaoContrato = document.getElementById("descricaoContrato");

    const alturaAtual = getComputedStyle(telaEdicao).height;

    if (removeuAbas === true) {
        descricaoContrato.style.height = "150px";
        dadosContratoModal.style.height = "440px";
        telaEdicao.style.height = "450px";
    } else {
        descricaoContrato.style.height = "70px";
        dadosContratoModal.style.height = "";
        telaEdicao.style.height = "390px";
    }
}

async function preencherDadosContrato() {
    if (contratoSelecionadoId !== null) {
        try {
            const contrato = await eel.get_contract_details(contratoSelecionadoId)();
            if (contrato && !contrato.error) {
                document.getElementById('contratoNome').value = contrato.nome || '';
                document.getElementById('valorTotal').value = contrato.valorTotal || '';
                document.getElementById('valorResidencial').value = contrato.valorResidencial || '';
                document.getElementById('residencialPorcent').value = contrato.porcentResidencial || '';
                document.getElementById('valorInteriores').value = contrato.valorInteriores || '';
                document.getElementById('interioresPorcent').value = contrato.porcentInteriores || '';
                document.getElementById('dataInicio').value = contrato.dataInicial || '';
                document.getElementById('dataTermino').value = contrato.dataFinal || '';
                document.getElementById('descricaoContrato').value = contrato.descricao || '';

                const tipoPagamento = contrato.tipoPagamento.trim().toLowerCase();

                if (tipoPagamento === "a vista") {
                    document.querySelector('input[name="a-vista"][id="aVista"]').checked = true;
                    marcarVista('vista');

                    const desconto = calcularDescontoVista(contrato.valorTotal, contrato.valorFinalVista);

                    if (desconto > 0) {
                        let valorTotalF = parseFloat(contrato.valorTotal.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;
                        let valorFinal = parseFloat(document.getElementById('valorFinal').textContent.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;
                        let valorFinalContrato = parseFloat(contrato.valorFinalVista.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

                        let valorDescontoReais = valorTotalF - valorFinalContrato;

                        let descontoPercentual = ((valorDescontoReais / valorTotalF) * 100).toFixed(2);

                        let valorAtualizado = 0;

                        if (["5.00", "10.00", "15.00", "20.00"].includes(descontoPercentual)) {
                            if (desconto === "5.00") {
                                document.querySelector('input[name="desconto"][value="5"]').checked = true;
                            } else {
                                document.querySelector('input[name="desconto"][value="personalizado"]').checked = true;
                                document.getElementById('descontoPersonalizado').value = descontoPercentual + "%";
                            }
                            valorAtualizado = (valorTotalF - (valorTotalF * (parseFloat(descontoPercentual) / 100)))
                                .toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
                        } else {
                            document.querySelector('input[name="desconto"][value="reais"]').checked = true;
                            document.getElementById('descontoReaisValor').value = valorDescontoReais.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
                            valorAtualizado = valorFinalContrato.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
                        }

                        document.getElementById('valorAtualizado').textContent = valorAtualizado;
                    }
                } else if (tipoPagamento === "a prazo") {
                    document.querySelector('input[name="a-prazo"][id="aPrazo"]').checked = true;
                    marcarPrazoAtt('prazo');

                    const selectParcelas = document.getElementById('parcelas');
                    let inputParcelas = document.getElementById('npQuantidade');
                    let valorParcelas = contrato.qtParcelas;

                    selectParcelas.value = contrato.qtParcelas;

                    if (valorParcelas === "personalizado" || !valorParcelas) {

                        setTimeout(() => {
                            inputParcelas = document.getElementById('npQuantidade');
                            if (!inputParcelas) {
                                console.warn("⚠️ Campo de parcelas não encontrado!");
                                return;
                            }

                            inputParcelas.value = contrato.valorParcelas.length;
                            inputParcelas.dispatchEvent(new Event('change'));
                            setTimeout(() => {
                                contrato.valorParcelas.forEach((p, i) => {
                                    const campo = document.getElementById(`parcela${i + 1}`);
                                    if (campo) {
                                        campo.value = p.valor;
                                    }
                                });
                            }, 200);
                        }, 500);
                    }
                    selectParcelas.dispatchEvent(new Event('change'));
                    setTimeout(() => {
                        contrato.valorParcelas.forEach((p, i) => {
                            const campo = document.getElementById(`parcela${i + 1}`);
                            if (campo) {
                                campo.value = p.valor;
                            }
                        });
                    }, 200);
                }

                document.querySelector('.listaPessoas').innerHTML = '';
                document.querySelector('.participacaoResidencial').innerHTML = '';
                document.querySelector('.participacaoInteriores').innerHTML = '';

                if (contrato.funcionarios && contrato.funcionarios.length > 0) {
                    for (const funcionario of contrato.funcionarios) {
                        await adicionarFuncionarioContrato(funcionario.id, funcionario.residencial, funcionario.interiores);
                    }
                }

            } else {
                console.error("Erro ao carregar detalhes do contrato:", contrato.error);
                document.getElementById('resultadoContrato').innerHTML = `Contrato não encontrado!`;
            }
        } catch (error) {
            console.error("Erro ao obter dados do contrato:", error);
            document.getElementById('resultadoContrato').innerHTML = `Erro ao obter dados do contrato!`;
        }
    } else {
        document.getElementById('resultadoContrato').innerHTML = `Selecione um contrato para editar!`;
    }
}

async function atualizarContrato() {
    const contrato = contratoSelecionadoId;
    const nome = document.getElementById("contratoNome").value;
    const valor_total = document.getElementById("valorTotal").value;
    const valor_residencial = document.getElementById("valorResidencial").value;
    const porcentResidencial = document.getElementById("residencialPorcent").value;
    const valor_interiores = document.getElementById("valorInteriores").value;
    const porcentInteriores = document.getElementById("interioresPorcent").value;
    const data_inicio = document.getElementById("dataInicio").value;
    const data_termino = document.getElementById("dataTermino").value;
    const descricao = document.getElementById("descricaoContrato").value;

    let formaPagamento = "";
    let valorAtualizado = null;
    let qtParcelas = 0;
    let valorParcelas = [];
    let funcionarios = coletarFuncionariosContrato();

    if (document.getElementById("aVista").checked) {
        formaPagamento = "A vista";
        valorAtualizado = document.getElementById("valorAtualizado").textContent;
    } else if (document.getElementById("aPrazo").checked) {
        formaPagamento = "A prazo";
        qtParcelas = document.getElementById("parcelas").value;
        valorParcelas = coletarParcelas();
    }

    if (!nome.trim() || !valor_total.trim() || !valor_residencial.trim() || !valor_interiores.trim() || !data_inicio.trim() || !data_termino.trim()) {
        document.getElementById('resultadoPagamento').innerText = "Preencha todos os campos obrigatórios!";
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            iniciarPagamento();
        }, 4000);
        return;
    }

    if (!funcionarios.length) {
        document.getElementById('resultadoPagamento').innerText = "Adicione pelo menos um funcionário!";
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            iniciarPagamento();
        }, 4000);
        return;
    }

    let resposta;

    if (formaPagamento === "A vista") {
        const novosDados = {
            nome,
            valor_total,
            valor_residencial,
            porcentResidencial,
            valor_interiores,
            porcentInteriores,
            formaPagamento,
            valorFinalVista: formaPagamento === "A vista" ? valorAtualizado : null,
            qtParcelas: formaPagamento === "A prazo" ? qtParcelas : null,
            valorParcelas: formaPagamento === "A prazo" ? valorParcelas : null,
            funcionarios,
            data_inicio,
            data_termino,
            descricao
        };
        resposta = await eel.atualizar_contrato_Vista(contrato, novosDados)();
    } else if (formaPagamento === "A prazo") {
        let contratoCompleto = await eel.get_contract_details(contratoSelecionadoId)();

        const novasParcelasNormais = coletarParcelas();

        const parcelasPendentes = contratoCompleto.valorParcelas.filter(p => p.id.startsWith("parcelaPendente_"));

        // Atualizar dados das parcelas normais já pagas
        novasParcelasNormais.forEach((nova, i) => {
            const antiga = contratoCompleto.valorParcelas.find(p => p.id === nova.id);
            if (antiga?.valorPago) {
                nova.valorPago = antiga.valorPago;
                nova.status = antiga.status;
                nova.receberResidencial = antiga.receberResidencial;
                nova.receberInteriores = antiga.receberInteriores;
                nova.dataPagamento = antiga.dataPagamento;
            }
        });

        // Mesclar normal + pendentes
        contratoCompleto.valorParcelas = [...novasParcelasNormais, ...parcelasPendentes];
        contratoCompleto.qtParcelas = novasParcelasNormais.length;


        resposta = await eel.atualizar_contrato_Pagamento_Completo(contratoCompleto.id, contratoCompleto)();
    }

    if (resposta.success) {
        document.getElementById('resultadoPagamento').innerText = `Contrato "${nome}" atualizado com sucesso!`;
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            iniciarPagamento();
        }, 4000);
    }
}

function calcularDescontoVista(valorOriginal, valorFinal) {
    let valorTotal = parseInt(valorOriginal.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;
    let valorFinalS = parseInt(valorFinal.replace("R$", "").replace(/\./g, "").replace(",", ".")) || 0;

    if (valorTotal !== valorFinalS) {
        const descontoPercentual = ((1 - (valorFinalS / valorTotal)) * 100).toFixed(2);
        return descontoPercentual;
    }
    return 0;
}

function preencherParcelas(parcelas) {
    parcelas.forEach(parcela => {
        const parcelaInput = document.getElementById(parcela.id);
        if (parcelaInput) {
            parcelaInput.value = parcela.valor;
        } else {
            console.error(`Campo com id ${parcela.id} não encontrado.`);
        }
    });
}

async function adicionarFuncionarioContrato(funcionarioId, residencial, interiores) {
    const id = parseInt(funcionarioId);
    const nomeFuncionario = await eel.obter_funcionario(id)();
    funcionariosOcultos.add(funcionarioId);

    const novaListaFuncionario = document.createElement('div');
    novaListaFuncionario.id = `listaFunc_${funcionarioId}`;
    novaListaFuncionario.className = 'listaPessoaAuto';
    novaListaFuncionario.style.display = 'flex';
    novaListaFuncionario.style.alignItems = 'center';
    novaListaFuncionario.style.justifyContent = 'stretch';

    const botaoRemover = document.createElement('button');
    botaoRemover.className = 'deleteButton';
    botaoRemover.style.left = '20px';
    botaoRemover.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 50 59" class="bin">
        <path fill="#B5BAC1" d="M0 7.5C0 5.01472 2.01472 3 4.5 3H45.5C47.9853 3 50 5.01472 50 7.5V7.5C50 8.32843 49.3284 9 48.5 9H1.5C0.671571 9 0 8.32843 0 7.5V7.5Z"></path>
        <path fill="#B5BAC1" d="M17 3C17 1.34315 18.3431 0 20 0H29.3125C30.9694 0 32.3125 1.34315 32.3125 3V3H17V3Z"></path>
        <path fill="#B5BAC1" d="M2.18565 18.0974C2.08466 15.821 3.903 13.9202 6.18172 13.9202H43.8189C46.0976 13.9202 47.916 15.821 47.815 18.0975L46.1699 55.1775C46.0751 57.3155 44.314 59.0002 42.1739 59.0002H7.8268C5.68661 59.0002 3.92559 57.3155 3.83073 55.1775L2.18565 18.0974Z" fill-rule="evenodd"></path>
    </svg>
    <span class="tooltip">Remover</span>
    `;
    botaoRemover.onclick = function () {
        novaListaFuncionario.remove();
        divResidencial.remove();
        divInteriores.remove();
        funcionariosOcultos.delete(funcionarioId);
    };

    const nomeSpan = document.createElement('span');
    nomeSpan.innerHTML = `<b>${nomeFuncionario.nome}</b>`;
    nomeSpan.style.position = 'relative';
    nomeSpan.style.left = '20px';

    novaListaFuncionario.appendChild(botaoRemover);
    novaListaFuncionario.appendChild(nomeSpan);

    document.querySelector('.listaPessoas').appendChild(novaListaFuncionario);

    const divResidencial = document.createElement('div');
    divResidencial.className = 'participacaoResidencialAuto';
    const checkResidencial = document.createElement('input');
    checkResidencial.type = 'checkbox';
    checkResidencial.id = `residencial_${funcionarioId}`;
    checkResidencial.className = 'checkResidencial';
    checkResidencial.checked = residencial;

    const labelResidencial = document.createElement('label');
    labelResidencial.htmlFor = checkResidencial.id;
    divResidencial.appendChild(checkResidencial);
    divResidencial.appendChild(labelResidencial);
    document.querySelector('.participacaoResidencial').appendChild(divResidencial);

    const divInteriores = document.createElement('div');
    divInteriores.className = 'participacaoInterioresAuto';
    const checkInteriores = document.createElement('input');
    checkInteriores.type = 'checkbox';
    checkInteriores.id = `interiores_${funcionarioId}`;
    checkInteriores.className = 'checkInteriores';
    checkInteriores.checked = interiores;

    const labelInteriores = document.createElement('label');
    labelInteriores.htmlFor = checkInteriores.id;
    divInteriores.appendChild(checkInteriores);
    divInteriores.appendChild(labelInteriores);
    document.querySelector('.participacaoInteriores').appendChild(divInteriores);
}

marcador = true;

function alternarFundo() {
    const checkbox = document.getElementById("fundo-Verde");

    if (!checkbox.checked) {
        marcador = false;
        document.getElementById("conteudo").classList.remove("esmeralda");
    } else {
        marcador = true;
        document.getElementById("conteudo").classList.add("esmeralda");
    }
}

async function iniciarPagamento() {
    if (!contratoSelecionadoId) {
        document.getElementById('resultadoPagamento').innerText = 'Nenhum contrato selecionado!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
        }, 4000);
        return;
    }

    const contrato = await eel.get_contract_details(contratoSelecionadoId)();
    const tipoPagamento = contrato.tipoPagamento.trim().toLowerCase();

    document.getElementById('campoPagamento').style.display = 'block';
    if (tipoPagamento === "a vista") {
        limpar(contrato);
        dadosAVista(contrato);
    } else {
        limpar(contrato);
        dadosAPrazo(contrato);
    }
}

function dadosAVista(contrato) {
    document.getElementById('dadosContratoPrazo').style.display = 'none';
    document.getElementById('dadosContratoVista').style.display = 'block';
    const botaovista = document.getElementById('contratoVista');
    const botaoprazo = document.getElementById('contratoPrazo');
    botaovista.style.borderRadius = "25px 0 0 0";
    botaovista.style.backgroundColor = "#c9c9c9";
    botaoprazo.style.borderRadius = "0 25px 0 0";
    botaoprazo.style.backgroundColor = "white";
    if (!contrato) {
        return;
    }

    document.getElementById('dadoValorVista').innerText = contrato.valorTotal;
    document.getElementById('dadoValorFinalVista').innerText = contrato.valorFinalVista;
    document.getElementById('dadoFormaPagamentoVista').innerText = contrato.tipoPagamento;
    document.getElementById('dadoDataInicioVista').innerText = contrato.dataInicial;
    document.getElementById('dadoDataVencimentoVista').innerText = contrato.dataFinal;
    document.getElementById('dadoValorPagamentoVista').value = contrato.valorFinalVista;
    document.getElementById("confirmarPagamentoVista").onclick = function () {
        avisoPagamentoVista(contrato);
    };
}

function formatarMoedaBR(input) {
    const valorAPagar = parseFloat(document.getElementById("dadoValorFinalVista").textContent.replace('R$', '').replace(/\./g, '').replace(',', '.'));
    let valor = input.value;
    valor = valor.replace(/\D/g, "");
    valor = parseFloat(valor) / 100;

    if (isNaN(valor)) {
        input.value = "";
        return;
    }

    input.value = "R$ " + valor.toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    if (valor < valorAPagar) {
        input.style.color = "red";
    } else if (valor > valorAPagar) {
        input.style.color = "green";
    } else {
        input.style.color = "black";
    }
}

function avisoPagamentoVista(contrato) {
    const modal = document.getElementById("modalPagamentoVista");
    const resumo = document.getElementById("resumoContratoVista");
    const valor = document.getElementById("dadoValorPagamentoVista").value;

    resumo.innerHTML = `
        Valor Final: <strong>${valor}</strong><br>
        Tipo de Pagamento: <strong>${contrato.tipoPagamento}</strong>
    `;
    modal.style.display = "block";
    document.getElementById("FinalizarPagamentoVista").onclick = function () {
        confirmarPagamentoVista(contrato);
    };
}

async function confirmarPagamentoVista(contrato) {
    const valorFinalTexto = document.getElementById("dadoValorPagamentoVista").value;
    const valorFinal = limparValor(valorFinalTexto);

    const porcentagemResidencial = parseFloat(contrato.porcentResidencial.replace('%', '')) / 100;
    const porcentagemInteriores = parseFloat(contrato.porcentInteriores.replace('%', '')) / 100;

    const receberResidencial = Math.round((valorFinal * porcentagemResidencial) * 100) / 100;
    const receberInteriores = Math.round((valorFinal * porcentagemInteriores) * 100) / 100;

    const agora = new Date();
    const dataHoraPagamento = agora.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    contrato.status = "Pago";
    contrato.valorPago = valorFinal.toFixed(2);
    contrato.receberResidencial = receberResidencial;
    contrato.receberInteriores = receberInteriores;
    contrato.dataPagamento = dataHoraPagamento;

    const atualizacoes = {
        status: "Pago",
        valorPago: valorFinal.toFixed(2),
        receberResidencial,
        receberInteriores,
        dataHoraPagamento
    };

    const resposta = await eel.atualizar_contrato_Vista(contrato.id, atualizacoes)();
    if (resposta.success) {
        fecharModalVista();
        document.getElementById('resultadoPagamento').innerText = 'Pagamento registrado com sucesso!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            contratoSelecionadoId = null;
            showScreen('atualizar_valor.html');
        }, 3000);
    }
}

function fecharModalVista() {
    document.getElementById("modalPagamentoVista").style.display = "none";
}

function dadosAPrazo(contrato) {
    document.getElementById('dadosContratoVista').style.display = 'none';
    document.getElementById('dadosContratoPrazo').style.display = 'block';
    const botaovista = document.getElementById('contratoVista');
    const botaoprazo = document.getElementById('contratoPrazo');
    botaoprazo.style.borderRadius = "0 25px 0 0";
    botaoprazo.style.backgroundColor = "#c9c9c9";
    botaovista.style.borderRadius = "25px 0 0 0";
    botaovista.style.backgroundColor = "white";
    if (!contrato) {
        return;
    }

    document.getElementById('dadoValorPrazo').innerText = contrato.valorTotal;
    document.getElementById('dadoFormaPagamentoPrazo').innerText = contrato.tipoPagamento;
    document.getElementById('dadoQtParcelas').innerText = contrato.qtParcelas;
    document.getElementById('dadoDataInicioPrazo').innerText = contrato.dataInicial;
    document.getElementById('dadoDataVencimentoPrazo').innerText = contrato.dataFinal;
    preencherParcelas(contrato.valorParcelas, contrato);
}

let parcelaPendente = false;

function preencherParcelas(parcelas, contrato) {
    const container = document.getElementById('parcelasContainerPagar');
    container.innerHTML = '';

    let total = 0;
    let totalPago = 0;
    let valorParcelasPagas = 0;

    // Busca a pendente aberta mais recente
    let pendente = contrato.valorParcelas
        .filter(p => p.id.startsWith("parcelaPendente_"))
        .find(p => p.status !== "Pago");

    // Itera pelas parcelas normais
    parcelas.forEach((parcela, index) => {

        const valorNumerico = parseFloat(
            parcela.valor.replace('R$', '').replace(/\./g, '').replace(',', '.')
        );

        if (parcela.valorPago) totalPago += parcela.valorPago;

        if (parcela.id.startsWith("parcelaPendente_")) return;

        if (parcela.status) {
            valorParcelasPagas += valorNumerico;
            return;
        }

        total += valorNumerico;

        const quadrado = document.createElement('div');
        quadrado.classList.add('quadrado');
        quadrado.innerHTML = `Parcela ${index + 1}<br><br>${parcela.valor}`;
        quadrado.addEventListener('click', () => abrirModalPagamento(parcela, index + 1));
        container.appendChild(quadrado);
    });

    // Calcula a dívida real considerando somente parcelas normais
    let dividaTotal = valorParcelasPagas - totalPago;
    if (dividaTotal < 0) dividaTotal = 0;

    if (dividaTotal > 0) {
        // Se não existe pendente aberta, cria nova
        if (!pendente) {
            parcelaPendente = true;
            const numeroPendente = contrato.valorParcelas
                .filter(p => p.id.startsWith("parcelaPendente_")).length + 1;
            pendente = {
                id: `parcelaPendente_${numeroPendente}`,
                valor: formatarValorBR(dividaTotal),
                valorNumerico: dividaTotal,
                valorPago: 0,
                valorPagoAnterior: 0,
                status: "pendente",
                receberResidencial: 0,
                receberInteriores: 0,
                dataPagamento: null
            };
            contrato.valorParcelas.push(pendente);
            eel.atualizar_contrato_Pagamento(contrato.id, contrato)();
            iniciarPagamento();
        } else {
            let pagoAnterior = pendente.valorPagoAnterior || 0;
            let novoValor = dividaTotal - pagoAnterior;
            if (novoValor < 0) novoValor = 0;

            pendente.valorNumerico = novoValor;
            pendente.valor = formatarValorBR(novoValor);

            if (pendente.status === "Pago") {
                totalPago += pendente.valorPago;
                dividaTotal -= pendente.valorPago;

                if (pendente.valorPago < pendente.valorNumerico) {
                    pendente.status = "pendente";
                    pendente.valorPagoAnterior = pendente.valorPago;

                    let diferenca = dividaTotal - pendente.valorPago;
                    if (diferenca < 0) diferenca = 0;
                    pendente.valor = formatarValorBR(diferenca);
                    pendente.valorNumerico = diferenca;
                } else {
                    pendente = null;
                    parcelaPendente = false;
                }
            }

            eel.atualizar_contrato_Pagamento(contrato.id, contrato)();
        }

        // Renderiza a pendente aberta
        if (pendente && pendente.status !== "Pago") {
            const pendenteDiv = document.createElement('div');
            pendenteDiv.classList.add('quadrado', 'pendente');
            pendenteDiv.innerHTML = `Pendente<br><br>${pendente.valor}`;
            pendenteDiv.addEventListener('click', () => abrirModalPagamento(pendente, pendente.id));
            container.appendChild(pendenteDiv);
        }
    }

    // Atualiza os campos finais da tela
    const spanTotal = document.getElementById('valorAPagar');
    if (spanTotal) spanTotal.innerText = formatarValorBR(total);

    const valorCampo = document.getElementById('valorPago');
    if (valorCampo) valorCampo.innerText = formatarValorBR(totalPago);

    const dividaCampo = document.getElementById("divida");
    if (dividaCampo) dividaCampo.innerText = formatarValorBR(dividaTotal);
}

function formatarValorBR(valor) {
    return `R$ ${(Math.round(valor * 100) / 100).toFixed(2)
        .replace('.', ',')
        .replace(/\B(?=(\d{3})+(?!\d))/g, '.')} `;
}

function abrirModalPagamento(parcela, numeroParcela) {
    let nomeFormatado = '';

    if (parcela.id.startsWith('parcelaPendente_')) {
        const numero = parcela.id.split('_')[1];
        nomeFormatado = `Pendente ${numero}`;
    } else if (parcela.id.startsWith('parcela')) {
        const numero = parcela.id.replace('parcela', '');
        nomeFormatado = `Parcela ${numero}`;
    } else {
        nomeFormatado = `Parcela ${numeroParcela}`;
    }

    document.getElementById('parcelaNomeModal').innerText = nomeFormatado;
    document.getElementById('situacao').innerText = "";
    let valor = 0;

    if (parcela.valorPago) {
        document.getElementById('valorModal').value = parcela.valor;
        valor = `R$ ${Number(parcela.valorPago).toFixed(2).replace('.', ',')}`;
        valorInteiro = parcela.valor;
        pagamentoadiantado = true;
    } else {
        document.getElementById('valorModal').value = parcela.valor;
        valor = parcela.valor;
        valorInteiro = parcela.valor;
        pagamentoadiantado = false;
    }
    parcelaTemp = valor;
    document.getElementById('modalPagamento').style.display = 'block';

    document.getElementById('fecharModal').addEventListener('click', () => {
        document.getElementById('modalPagamento').style.display = 'none';
        document.getElementById('situacao').innerText = "";
    });

    document.getElementById('confirmarPagamentoModal').addEventListener('click', () => {
        confirmarPagamentoPrazo(parcela, numeroParcela);
    });
}

let pagamentoadiantado;
let parcelaTemp;
let valorInteiro;

function formatarMoedaBRParcelas(input) {
    const valorAPagar = parseFloat(parcelaTemp.replace('R$', '').replace(/\./g, '').replace(',', '.'));

    let valor = input.value;
    valor = valor.replace(/\D/g, "");
    valor = parseFloat(valor) / 100;

    if (isNaN(valor)) {
        input.value = "";
        return;
    }

    input.value = "R$ " + valor.toFixed(2)
        .replace(".", ",")
        .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    console.log("Valor a pagar: " + valorAPagar);
    console.log("Valor escrito: " + valor);

    if (valor < valorAPagar && valorAPagar > 0) {
        input.style.color = "red";
        if (pagamentoadiantado === true) {
            if (valor < valorAPagar) {
                document.getElementById('situacao').innerText =
                    `O valor mínimo é R$ ${valorAPagar.toFixed(2).replace('.', ',')} pois parte da parcela já foi paga anteriormente.\n Você pode realizar outro adiantamento, pagar parcialmente ou pagar o valor total de R$ ${valorInteiro}`;
                document.getElementById("confirmarPagamentoModal").disabled = true;
            }
        } else {
            document.getElementById('situacao').innerText =
                `Valor mínimo: R$ ${valorAPagar.toFixed(2).replace('.', ',')}.\n O valor informado é inferior ao valor da parcela.\n Você ainda pode pagar com valor a baixo, mas entrará como pendência de pagamento!`;
            document.getElementById("confirmarPagamentoModal").disabled = false;
        }
    } else {
        input.style.color = valor > valorAPagar ? "green" : "black";
        document.getElementById('situacao').innerText = "";
        document.getElementById("confirmarPagamentoModal").disabled = false;
    }

    if (valor < valorAPagar) {
        input.style.color = "red";
    } else if (valor > valorAPagar) {
        input.style.color = "green";
    } else {
        input.style.color = "black";
    }
}

async function confirmarPagamentoPrazo(numeroParcela) {
    const inputValor = document.getElementById('valorModal');
    const valorPagoTexto = inputValor.value.replace("R$", "").replace(/\./g, "").replace(",", ".");
    const valorPago = parseFloat(valorPagoTexto);

    document.getElementById('modalPagamento').style.display = 'none';

    const contrato = await eel.get_contract_details(contratoSelecionadoId)();
    const parcelas = contrato.valorParcelas;

    const parcelaIndex = parcelas.findIndex(p => p.id === numeroParcela.id);
    if (parcelaIndex === -1) {
        console.warn("⚠️ [LOG] Parcela não encontrada!");
        return;
    }

    const valorOriginalTexto = parcelas[parcelaIndex].valor.replace("R$", "").replace(/\./g, "").replace(",", ".");
    const valorOriginal = parseFloat(valorOriginalTexto);

    let status = "Pago";
    if (!numeroParcela.id.startsWith("parcelaPendente_") && valorPago < valorOriginal) {
        status = "parcial";
    } else if (valorPago > valorOriginal) {
        status = "adiantado";
    }

    const valorInteriores = limparValor(contrato.valorInteriores);
    const valorResidencial = limparValor(contrato.valorResidencial);
    const valorTotal = limparValor(contrato.valorTotal);

    const porcentagemInterioresFinal = (valorInteriores * 100) / valorTotal / 100;
    const porcentagemResidencialFinal = (valorResidencial * 100) / valorTotal / 100;

    const valorPagoTipo = Math.min(valorPago, valorOriginal);

    const receberResidencial = Math.round((valorPagoTipo * porcentagemResidencialFinal) * 100) / 100;
    const receberInteriores = Math.round((valorPagoTipo * porcentagemInterioresFinal) * 100) / 100;

    const agora = new Date();
    const dataHoraPagamento = agora.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    const valorPagoFinal = Math.min(valorPago, valorOriginal);
    parcelas[parcelaIndex].valorPago = valorPagoFinal;
    parcelas[parcelaIndex].status = status;
    parcelas[parcelaIndex].receberResidencial = receberResidencial;
    parcelas[parcelaIndex].receberInteriores = receberInteriores;
    parcelas[parcelaIndex].dataPagamento = dataHoraPagamento;

    if (status === 'adiantado') {
        const valorOriginal = parseFloat(parcelas[parcelaIndex].valor.replace('R$', '').replace(/\./g, '').replace(',', '.'));
        const credito = valorPago - valorOriginal;

        if (credito > 0) {
            const parcelasAtualizadas = aplicarAdiantamento(parcelas, credito, contrato);
            contrato.valorParcelas = parcelasAtualizadas;
        }
    }

    const totalOriginal = limparValor(contrato.valorTotal);
    const totalPago = contrato.valorParcelas.reduce((s, p) => s + (parseFloat(p.valorPago) || 0), 0);
    const diferenca = Math.abs(totalOriginal - totalPago);
    const quitadoFinanceiramente = diferenca < 0.01;

    if (quitadoFinanceiramente) {
        contrato.status = "Pago";
        contrato.dataPagamento = dataHoraPagamento;
    }

    const resposta = await eel.atualizar_contrato_Pagamento_Completo(contrato.id, contrato)();

    if (resposta.success) {
        document.getElementById('resultadoPagamento').innerText = 'Pagamento registrado com sucesso!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            iniciarPagamento();
        }, 3000);
        if (quitadoFinanceiramente) {
            setTimeout(() => {
                contratoSelecionadoId = null;
                showScreen('atualizar_valor.html');
            }, 3000);
        }
        return;
    } else {
        document.getElementById('resultadoPagamento').innerText = 'Erro ao registrar pagamento. Tente novamente mais tarde!';
        setTimeout(() => {
            document.getElementById('resultadoPagamento').innerText = "";
            iniciarPagamento();
        }, 4000);
        return;
    }
}

function limparValor(valorStr) {
    return parseFloat(valorStr.replace("R$", "").replace(/\./g, "").replace(",", "."));
}

function aplicarAdiantamento(parcelas, credito, contrato) {
    const valorInteriores = limparValor(contrato.valorInteriores);
    const valorResidencial = limparValor(contrato.valorResidencial);
    const valorTotal = limparValor(contrato.valorTotal);

    const porcentagemInterioresFinal = (valorInteriores * 100) / valorTotal / 100;
    const porcentagemResidencialFinal = (valorResidencial * 100) / valorTotal / 100;

    for (let parcela of parcelas) {
        if (!parcela.status) {
            const valorOriginal = parseFloat(parcela.valor.replace('R$', '').replace(/\./g, '').replace(',', '.'));
            const valorPagoAtual = parcela.valorPago || 0;
            const restante = valorOriginal - valorPagoAtual;

            if (credito >= restante) {
                parcela.valorPago = valorOriginal;
                parcela.status = 'Pago';

                parcela.receberResidencial = Math.round((valorOriginal * porcentagemResidencialFinal) * 100) / 100;
                parcela.receberInteriores = Math.round((valorOriginal * porcentagemInterioresFinal) * 100) / 100;

                const agora = new Date();
                parcela.dataPagamento = agora.toLocaleString('pt-BR', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });

                credito -= restante;

            } else if (credito > 0) {
                parcela.valorPago = valorPagoAtual + credito;
                credito = 0;
                break;
            } else {
                break;
            }
        }
    }
    return parcelas;
}

function limpar(contrato) {
    const tipoPagamento = contrato.tipoPagamento.trim().toLowerCase();

    if (tipoPagamento === "a vista") {
        document.getElementById('dadoValorPrazo').innerText = '';
        document.getElementById('dadoFormaPagamentoPrazo').innerText = '';
        document.getElementById('dadoQtParcelas').innerText = '';
        document.getElementById('dadoDataInicioPrazo').innerText = '';
        document.getElementById('dadoDataVencimentoPrazo').innerText = '';
        document.getElementById('parcelasContainerPagar').innerHTML = '';
        document.getElementById("valoresPrazo").style.display = 'none';
        document.getElementById("campoDivida").style.display = 'none';
        document.getElementById("infoDetalhes").style.display = 'none';
    } else {
        document.getElementById('dadoValorVista').innerText = '';
        document.getElementById('dadoValorFinalVista').innerText = '';
        document.getElementById('dadoFormaPagamentoVista').innerText = '';
        document.getElementById('dadoDataInicioVista').innerText = '';
        document.getElementById('dadoDataVencimentoVista').innerText = '';
        document.getElementById('dadoValorPagamentoVista').value = '';
        document.getElementById("valoresPrazo").style.display = 'flex';
        document.getElementById("campoDivida").style.display = '';
        document.getElementById("infoDetalhes").style.display = 'none';
    }
}

//Visualização

async function carregarDadosContratos() {
    const totalReceber = document.getElementById("totalReceber");
    const totalAReceberFinal = document.getElementById("totalAReceberFinal");
    const totalRecebido = document.getElementById("totalRecebido");
    const contratosEmAberto = document.getElementById("contratosEmAberto");
    const contratosPagos = document.getElementById("contratosPagos");
    const parcelasAtrasadas = document.getElementById("parcelasAtrasadas");
    const totalAtrasadas = document.getElementById("totalAtrasadas");
    const totalVista = document.getElementById("totalVista");
    const totalPrazo = document.getElementById("totalPrazo");

    const contratos = await eel.load_contracts()();

    let somaTotalReceber = 0;
    let somaTotalAReceberFinal = 0;
    let somaTotalRecebido = 0;
    let countContratosAberto = 0;
    let countContratosPagos = 0;
    let countParcelasAtrasadas = 0;
    let somaTotalAtrasadas = 0;
    let somaTotalVista = 0;
    let somaTotalPrazo = 0;

    contratos.forEach(contrato => {
        const valorTotal = limparValor(contrato.valor_total || "R$ 0,00");
        const valorTVista = limparValor(contrato.valorFinalVista || "R$ 0,00");
        let valorRecebido = 0;

        if (contrato.formaPagamento === "A vista") {
            valorRecebido = parseFloat(contrato.valorPago || 0);
            if (contrato.status === "Pago") {
                countContratosPagos++;
                somaTotalReceber += valorTVista;
                somaTotalVista += valorTVista;
            } else {
                countContratosAberto++;
                somaTotalReceber += valorTVista;
                somaTotalVista += valorTVista;
            }
        } else if (contrato.formaPagamento === "A prazo") {
            const parcelas = contrato.valorParcelas || [];
            parcelas.forEach(parcela => {
                if (parcela.valorPago) {
                    valorRecebido += parseFloat(parcela.valorPago);
                }

                if (parcela.status !== "Pago") {
                    const hoje = new Date();
                    const vencimento = new Date(contrato.data_termino);
                    if (vencimento < hoje) {
                        countParcelasAtrasadas++;
                        const valorParcela = limparValor(parcela.valor || "R$ 0,00");
                        somaTotalAtrasadas += valorParcela;
                    }
                }
            });

            if (valorRecebido >= valorTotal) {
                countContratosPagos++;
                somaTotalReceber += valorTotal;
                somaTotalPrazo += valorTotal;
            } else {
                countContratosAberto++;
                somaTotalReceber += valorTotal;
                somaTotalPrazo += valorTotal;
            }
        }
        somaTotalRecebido += valorRecebido;
    });
    somaTotalAReceberFinal = somaTotalReceber - somaTotalRecebido;

    totalReceber.innerText = formatarValorBRCondicional(somaTotalReceber);
    totalAReceberFinal.innerText = formatarValorBRCondicional(somaTotalAReceberFinal);
    totalRecebido.innerText = formatarValorBRCondicional(somaTotalRecebido);
    contratosEmAberto.innerText = countContratosAberto;
    contratosPagos.innerText = countContratosPagos;
    totalVista.innerText = formatarValorBRCondicional(somaTotalVista);
    totalPrazo.innerText = formatarValorBRCondicional(somaTotalPrazo);
    parcelasAtrasadas.innerText = countParcelasAtrasadas;

    popularTabelaContratos(contratos);
}

function formatarValorBRCondicional(valor) {
    return `R$ ${valor.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

function popularTabelaContratos(contratos) {
    const tbody = document.querySelector('#tabelaSituacao tbody');
    tbody.innerHTML = '';

    contratos.forEach(contrato => {
        const tr = document.createElement('tr');

        const parcelas = contrato.valorParcelas || [];
        let valorRecebido = 0;

        if (contrato.formaPagamento === "A vista") {
            valorRecebido = parseFloat(contrato.valorPago || 0);
        } else {
            parcelas.forEach(parcela => {
                if (parcela.valorPago) {
                    valorRecebido += parseFloat(parcela.valorPago);
                }
            });
        }

        const tdId = `<td>${contrato.id}</td>`;
        const tdCliente = `<td>${contrato.nome}</td>`;
        let tdValorTotal = 'R$ 0,00';
        if (contrato.formaPagamento === "A vista") {
            tdValorTotal = `<td>${contrato.valorFinalVista || 'R$ 0,00'}</td>`;
        } else {
            tdValorTotal = `<td>${contrato.valor_total || 'R$ 0,00'}</td>`;
        }
        const tdValorRecebido = `<td>${formatarValorBR(valorRecebido)}</td>`;
        const tdStatus = `<td>${(contrato.status || 'Em Aberto')}</td>`;
        const tdVencimento = `<td>${contrato.data_termino || '-'}</td>`;
        const tdAcoes = `<td><button class="botao Verde" style="padding: 10px 20px; margin: 0; width: 55px;" onclick="visualizarContratoDetalhes('${contrato.id}')">Detalhes</button></td>`;

        tr.innerHTML = tdId + tdCliente + tdValorTotal + tdValorRecebido + tdStatus + tdVencimento + tdAcoes;
        tbody.appendChild(tr);
    });
}

async function filtrarTabela() {
    const contratos = await eel.load_contracts()();
    const filtroStatus = document.getElementById('filtroStatus').value.toLowerCase();
    const tipo = document.getElementById('tipo').value.toLowerCase();
    const nomeBusca = document.getElementById('filtroContrato').value.trim().toLowerCase();
    const dataInicio = document.getElementById('filtroDataInicio').value;
    const dataFim = document.getElementById('filtroDataFim').value;

    const hoje = new Date();

    const filtrados = contratos.filter(contrato => {
        const status = (contrato.status || '').toLowerCase();
        const nomeContrato = (contrato.nome || '').toLowerCase();
        const tipoPagamento = (contrato.formaPagamento || '').toLowerCase();

        const statusFormatado = status === '' ? 'aberto' : status;

        let statusCondicao = true;

        if (filtroStatus === 'atrasado') {
            const fim = contrato.data_termino ? new Date(contrato.data_termino) : null;

            statusCondicao =
                fim &&
                fim <= hoje &&
                status !== "pago";

        } else {
            statusCondicao = filtroStatus === '' || statusFormatado === filtroStatus;
        }
        const nomeCondicao = nomeBusca === '' || nomeContrato.includes(nomeBusca);
        const tipoCondicao = tipo === '' || tipoPagamento === tipo;

        let dataCondicao = true;

        const dataContrato = contrato.data_inicio || contrato.data_termino || '';

        if (dataContrato) {
            const dataContratoObj = new Date(dataContrato);
            if (dataInicio) {
                const inicio = new Date(dataInicio);
                if (dataContratoObj < inicio) dataCondicao = false;
            }
            if (dataFim) {
                const fim = new Date(dataFim);
                if (dataContratoObj > fim) dataCondicao = false;
            }
        }

        return statusCondicao && nomeCondicao && tipoCondicao && dataCondicao;
    });

    popularTabelaContratos(filtrados);
    atualizarIndicadoresComContratos(filtrados);
}

function atualizarIndicadoresComContratos(contratos) {
    const totalReceber = document.getElementById("totalReceber");
    const totalAReceberFinal = document.getElementById("totalAReceberFinal");
    const totalRecebido = document.getElementById("totalRecebido");
    const contratosEmAberto = document.getElementById("contratosEmAberto");
    const contratosPagos = document.getElementById("contratosPagos");
    const parcelasAtrasadas = document.getElementById("parcelasAtrasadas");
    const totalVista = document.getElementById("totalVista");
    const totalPrazo = document.getElementById("totalPrazo");

    const dataInicio = new Date(document.getElementById('filtroDataInicio').value);
    const dataFim = new Date(document.getElementById('filtroDataFim').value);

    let somaTotalReceber = 0;
    let somaTotalAReceberFinal = 0;
    let somaTotalRecebido = 0;
    let countContratosAberto = 0;
    let countContratosPagos = 0;
    let countParcelasAtrasadas = 0;
    let somaTotalAtrasadas = 0;
    let somaTotalVista = 0;
    let somaTotalPrazo = 0;

    contratos.forEach(contrato => {
        const dataContrato = new Date(contrato.data_inicio);
        if ((isNaN(dataInicio) || dataContrato >= dataInicio) && (isNaN(dataFim) || dataContrato <= dataFim)) {
            const valorTotal = limparValor(contrato.valor_total || "R$ 0,00");
            const valorTVista = limparValor(contrato.valorFinalVista || "R$ 0,00");
            let valorRecebido = 0;

            if (contrato.formaPagamento === "A vista") {
                valorRecebido = parseFloat(contrato.valorPago || 0);
                if (contrato.status === "Pago") {
                    countContratosPagos++;
                    somaTotalReceber += valorTVista;
                    somaTotalVista += valorTVista;
                } else {
                    countContratosAberto++;
                    somaTotalReceber += valorTVista;
                    somaTotalVista += valorTVista;
                }
            } else if (contrato.formaPagamento === "A prazo") {
                const parcelas = contrato.valorParcelas || [];
                parcelas.forEach(parcela => {
                    if (parcela.valorPago) {
                        valorRecebido += parseFloat(parcela.valorPago);
                    }

                    if (parcela.status !== "Pago") {
                        const hoje = new Date();
                        const vencimento = new Date(contrato.data_termino);
                        if (vencimento < hoje) {
                            countParcelasAtrasadas++;
                            const valorParcela = limparValor(parcela.valor || "R$ 0,00");
                            somaTotalAtrasadas += valorParcela;
                        }
                    }
                });

                if (valorRecebido >= valorTotal) {
                    countContratosPagos++;
                    somaTotalReceber += valorTotal;
                    somaTotalPrazo += valorTotal;
                } else {
                    countContratosAberto++;
                    somaTotalReceber += valorTotal;
                    somaTotalPrazo += valorTotal;
                }
            }

            somaTotalRecebido += valorRecebido;
        }
    });
    somaTotalAReceberFinal = somaTotalReceber - somaTotalRecebido;

    totalReceber.innerText = formatarValorBRCondicional(somaTotalReceber);
    totalAReceberFinal.innerText = formatarValorBRCondicional(somaTotalAReceberFinal);
    totalRecebido.innerText = formatarValorBRCondicional(somaTotalRecebido);
    contratosEmAberto.innerText = countContratosAberto;
    contratosPagos.innerText = countContratosPagos;
    totalVista.innerText = formatarValorBRCondicional(somaTotalVista);
    totalPrazo.innerText = formatarValorBRCondicional(somaTotalPrazo);
    parcelasAtrasadas.innerText = countParcelasAtrasadas;
}

async function visualizarContratoDetalhes(contratoId) {
    document.getElementById("modalDetalhes").style.display = "flex";
    const contrato = await eel.get_contract_details_all(parseInt(contratoId))();
    let valorRecebido = 0;

    document.getElementById('detalheId').innerText = contrato.id || '-';
    document.getElementById('detalheNome').innerText = contrato.nome || '-';
    document.getElementById('detalheTipoPagamento').innerText = contrato.tipoPagamento || 'R$ 0,00';
    if (contrato.tipoPagamento.toLowerCase() === "a vista") {
        document.getElementById('detalheValorTotal').innerText = contrato.valorFinalVista || 'R$ 0,00';
        document.getElementById('detalheRecebido').innerText = formatarMoeda(parseFloat(contrato.valorPago)) || 'R$ 0,00';
    } else if (contrato.tipoPagamento.toLowerCase() === "a prazo") {
        document.getElementById('detalheValorTotal').innerText = contrato.valorTotal || 'R$ 0,00';
        const parcelas = contrato.valorParcelas || [];
        parcelas.forEach(parcela => {
            if (parcela.valorPago) {
                valorRecebido += parseFloat(parcela.valorPago);
            }
        });
        document.getElementById('detalheRecebido').innerText = formatarMoeda(parseFloat(valorRecebido)) || 'R$ 0,00';
    }
    document.getElementById("detalheResidencial").innerText = contrato.valorResidencial || 'R$ 0,00';
    document.getElementById("detalheInterior").innerText = contrato.valorInteriores || 'R$ 0,00';
    document.getElementById('detalheStatus').innerText = contrato.status || 'Aberto';
    document.getElementById('detalheDataInicio').innerText = contrato.dataInicial || '-';
    document.getElementById('detalheVencimento').innerText = contrato.dataFinal || '-';
    document.getElementById('detalheDescricao').innerText = contrato.descricao || '-';

    const parcelasEl = document.getElementById('detalheParcelas');
    const parcelasContainer = parcelasEl.parentElement;

    if (contrato.tipoPagamento.toLowerCase() === "a vista") {
        parcelasContainer.style.display = 'none';
    } else if (contrato.tipoPagamento.toLowerCase() === "a prazo") {
        parcelasContainer.style.display = 'block';
        parcelasEl.innerText = contrato.qtParcelas || '0';
    } else {
        parcelasContainer.style.display = 'none';
    }

    const AbrirPdf = document.getElementById('AbrirPdf');
    const semArquivo = document.getElementById('detalheSemArquivo');

    if (contrato.arquivoContrato) {
        AbrirPdf.style.display = 'inline-block';
        semArquivo.style.display = 'none';

        AbrirPdf.onclick = async () => {
            const resposta = await eel.abrir_arquivo_pdf(contrato.arquivoContrato)();

            if (!resposta.success) {
                document.getElementById('resultadoDetalhes').innerText = 'Erro ao abrir Arquivo!';
                setTimeout(() => {
                    document.getElementById('resultadoDetalhes').innerText = "";
                }, 4000);
            }
        };
    } else {
        AbrirPdf.style.display = 'none';
        semArquivo.style.display = 'inline';
    }

    dragElement(document.getElementById("modalContentDetalhes"), document.querySelector("#corpoModalDetalhes"));

}

function fecharModalDetalhes() {
    document.getElementById("modalDetalhes").style.display = "none";
}

function mudarTipoStatus() {
    document.getElementById("pagina").style.height = "auto";
    document.getElementById("verFuncionario").style.display = "block";
    document.getElementById("tipoStatus").style.display = "none";
    document.getElementById("tipoStatusOculto").style.display = "block";
    dadosFuncionarios();
}

function mudarTipoStatusOculto() {
    document.getElementById("pagina").style.height = "100vh";
    document.getElementById("verFuncionario").style.display = "none";
    document.getElementById("tipoStatus").style.display = "block";
    document.getElementById("tipoStatusOculto").style.display = "none";
}

async function dadosFuncionarios() {
    const funcionarios = await eel.load_funcionarios()();
    const contratos = await eel.load_contracts()();

    const container = document.getElementById("cardsFuncionarioContainer");
    container.innerHTML = '';

    const mapaGanhos = {};
    let totalResidencial = 0;
    let totalInterior = 0;

    contratos.forEach(contrato => {
        const forma = (contrato.formaPagamento || '').toLowerCase();
        const lista = contrato.funcionarios || [];

        if (forma === 'a vista') {
            const res = contrato.receberResidencial || 0;
            const int = contrato.receberInteriores || 0;

            const resIDs = lista.filter(f => f.residencial).map(f => parseInt(f.id));
            const intIDs = lista.filter(f => f.interiores).map(f => parseInt(f.id));

            const valorPorRes = resIDs.length ? res / resIDs.length : 0;
            const valorPorInt = intIDs.length ? int / intIDs.length : 0;

            resIDs.forEach(id => {
                mapaGanhos[id] = (mapaGanhos[id] || 0) + valorPorRes;
                totalResidencial += valorPorRes;
            });

            intIDs.forEach(id => {
                mapaGanhos[id] = (mapaGanhos[id] || 0) + valorPorInt;
                totalInterior += valorPorInt;
            });
        }

        if (forma === 'a prazo') {
            (contrato.valorParcelas || []).forEach(parcela => {
                const res = parcela.receberResidencial || 0;
                const int = parcela.receberInteriores || 0;

                const resIDs = lista.filter(f => f.residencial).map(f => parseInt(f.id));
                const intIDs = lista.filter(f => f.interiores).map(f => parseInt(f.id));

                const valorPorRes = resIDs.length ? res / resIDs.length : 0;
                const valorPorInt = intIDs.length ? int / intIDs.length : 0;

                resIDs.forEach(id => {
                    mapaGanhos[id] = (mapaGanhos[id] || 0) + valorPorRes;
                    totalResidencial += valorPorRes;
                });

                intIDs.forEach(id => {
                    mapaGanhos[id] = (mapaGanhos[id] || 0) + valorPorInt;
                    totalInterior += valorPorInt;
                });
            });
        }
    });

    funcionarios.forEach(funcionario => {
        const ganho = mapaGanhos[funcionario.id] || 0;

        const card = document.createElement('div');
        card.className = 'card-funcionario';

        card.innerHTML = `
            <p><strong>Nome:</strong> ${funcionario.nome || ''}</p>
            <p><strong>Cargo:</strong> ${funcionario.cargo || ''}</p>
            <p><strong>ID:</strong> ${funcionario.id || ''}</p>
            <p><strong>CPF:</strong> ${funcionario.cpf || ''}</p>
            <p><strong>Ganhos Totais:</strong> ${formatarMoeda(ganho)}</p>
        `;

        card.onclick = () => abrirDetalhesFuncionario(funcionario, contratos);
        container.appendChild(card);
    });

    document.getElementById("totalResidencial").innerText = formatarMoeda(totalResidencial);
    document.getElementById("totalInterior").innerText = formatarMoeda(totalInterior);
}

function abrirDetalhesFuncionario(funcionario, contratos) {
    document.getElementById('modalNome').innerText = funcionario.nome;
    document.getElementById('modalCargo').innerText = funcionario.cargo;
    document.getElementById('modalID').innerText = funcionario.id;
    document.getElementById('modalCPF').innerText = funcionario.cpf;

    const lista = document.getElementById('listaGanhos');
    lista.innerHTML = '';

    let total = 0;

    contratos.forEach(contrato => {
        const forma = (contrato.formaPagamento || '').toLowerCase();
        const atribuicoes = contrato.funcionarios || [];
        const atribuicao = atribuicoes.find(f => parseInt(f.id) === funcionario.id);

        if (!atribuicao) return;

        if (forma === 'a vista') {
            let ganho = 0;

            if (atribuicao.residencial && contrato.receberResidencial !== undefined) {
                const totalRes = parseValor(contrato.receberResidencial);
                const count = atribuicoes.filter(f => f.residencial).length;
                ganho += count ? totalRes / count : 0;
            }

            if (atribuicao.interiores && contrato.receberInteriores !== undefined) {
                const totalInt = parseValor(contrato.receberInteriores);
                const count = atribuicoes.filter(f => f.interiores).length;
                ganho += count ? totalInt / count : 0;
            }

            if (ganho > 0) {
                total += ganho;
                lista.innerHTML += `<li>${contrato.nome || 'Sem nome'} (à vista): ${formatarMoeda(ganho)}</li>`;
            }
        }
        if (forma === 'a prazo') {
            let ganhoContrato = 0;

            (contrato.valorParcelas || []).forEach((parcela, index) => {
                let ganhoParcela = 0;

                if (atribuicao.residencial && parcela.receberResidencial !== undefined) {
                    const totalRes = parseValor(parcela.receberResidencial);
                    const count = atribuicoes.filter(f => f.residencial).length;
                    ganhoParcela += count ? totalRes / count : 0;
                }

                if (atribuicao.interiores && parcela.receberInteriores !== undefined) {
                    const totalInt = parseValor(parcela.receberInteriores);
                    const count = atribuicoes.filter(f => f.interiores).length;
                    ganhoParcela += count ? totalInt / count : 0;
                }

                ganhoContrato += ganhoParcela;
            });

            if (ganhoContrato > 0) {
                total += ganhoContrato;
                lista.innerHTML += `<li>${contrato.nome || 'Sem nome'} (a prazo): ${formatarMoeda(ganhoContrato)}</li>`;
            }
        }
    });

    document.getElementById('modalTotal').innerText = formatarMoeda(total);
    document.getElementById('detalhesFuncionarioModal').style.display = 'block';
}

function parseValor(valor) {
    if (valor === undefined || valor === null) return 0;
    if (typeof valor === 'string') {
        return parseFloat(valor.replace(/[^\d,.-]/g, '').replace(',', '.')) || 0;
    }
    return valor || 0;
}

function fecharModalFuncionario() {
    document.getElementById('detalhesFuncionarioModal').style.display = 'none';
}

// Função para arrastar elementos
function dragElement(elmnt, headerEl) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    headerEl.onmousedown = dragMouseDown;

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;

        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;

        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
