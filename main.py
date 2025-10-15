import json
import os
import eel
import platform
import subprocess
import base64
import socket

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


def get_data_path(filename):
    # Pasta de dados do usuário
    if platform.system() == "Windows":
        base = os.path.join(os.environ["APPDATA"], "MeuApp")
    else:
        base = os.path.join(os.path.expanduser("~"), ".meuapp")

    # Cria a pasta se não existir
    if not os.path.exists(base):
        os.makedirs(base)

    path = os.path.join(base, filename)

    # Se for a primeira execução, copia os modelos do diretório do programa
    modelo_path = os.path.join(BASE_DIR, filename)
    if not os.path.exists(path) and os.path.exists(modelo_path):
        with open(modelo_path, "r", encoding="utf-8") as f:
            with open(path, "w", encoding="utf-8") as fw:
                fw.write(f.read())

    return path


# Aqui você já pode usar
DATA_FILE = get_data_path("data.json")
FUNCIONARIO_FILE = get_data_path("funcionario.json")
CONTRACTS_FILE = get_data_path("contracts.json")
FILES_DIR = os.path.join(get_data_path(""), "Arquivos")
if not os.path.exists(FILES_DIR):
    os.makedirs(FILES_DIR)

WEB_DIR = os.path.join(BASE_DIR, 'web')

eel.init(WEB_DIR)

# Funções para Clientes ------------------------------------------

# Função para carregar clientes do arquivo JSON


@eel.expose
def load_clients():
    if not os.path.exists(DATA_FILE):
        print("Arquivo JSON não encontrado, criando novo.")
        return []
    with open(DATA_FILE, 'r') as f:
        return json.load(f)

# Função para salvar clientes no arquivo JSON


def save_clients(clients):
    with open(DATA_FILE, 'w') as f:
        json.dump(clients, f, indent=4)

# Função para adicionar um cliente com ID único


@eel.expose
def add_task(cliente):
    clients = load_clients()
    if clients:
        last_id = max(client['id'] for client in clients)
        cliente['id'] = last_id + 1
    else:
        cliente['id'] = 1

    clients.append(cliente)
    save_clients(clients)
    return cliente

# Função para buscar clientes pelo nome, CPF ou CNPJ


@eel.expose
def search_clients(query):
    clients = load_clients()
    query_id = None
    try:
        query_id = int(query)
    except ValueError:
        query_id = None

    # Filtra clientes com base na consulta
    results = [
        client for client in clients if (
            (query_id is not None and client.get('id') == query_id) or
            query.lower() in client.get('nome', '').lower() or
            query.lower() in client.get('sobrenome', '').lower() or
            query in client.get('cpf', '') or
            query.lower() in client.get('nomeFantasia', '').lower() or
            query.lower() in client.get('razaoSocial', '').lower() or
            query in client.get('cnpj', '')
        )
    ]
    return results


@eel.expose
def excluir_cliente(cliente_id):
    try:
        clientes = load_clients()

        clientes = [
            cliente for cliente in clientes if cliente['id'] != cliente_id]

        with open(DATA_FILE, "w") as file:
            json.dump(clientes, file, indent=4, ensure_ascii=False)

        return {"success": True}
    except Exception as e:
        print("Erro ao excluir cliente:", e)
        return {"success": False}


@eel.expose
def obter_cliente(cliente_id):
    try:
        clientes = load_clients()

        for cliente in clientes:
            if cliente['id'] == cliente_id:
                return cliente

        return None
    except Exception as e:
        print("Erro ao obter cliente:", e)
        return None


@eel.expose
def salvar_cliente(cliente):
    try:
        clientes = load_clients()

        cliente_atualizado = False
        for idx, cliente_existente in enumerate(clientes):
            if cliente_existente['id'] == cliente['id']:
                clientes[idx] = cliente
                cliente_atualizado = True
                break

        if not cliente_atualizado:
            print(
                f"Cliente com ID {cliente['id']} não encontrado para atualização.")
            return {"success": False, "message": "Cliente não encontrado."}

        with open(DATA_FILE, "w") as file:
            json.dump(clientes, file, indent=4)

        return {"success": True}
    except Exception as e:
        print("Erro ao atualizar cliente:", e)
        return {"success": False, "message": str(e)}

# Funções para Funcionários ------------------------------------------

# Função para carregar funcionários do arquivo JSON


@eel.expose
def load_funcionarios():
    if not os.path.exists(FUNCIONARIO_FILE):
        print("Arquivo JSON de funcionários não encontrado, criando novo.")
        return []
    with open(FUNCIONARIO_FILE, 'r') as f:
        return json.load(f)

# Função para salvar funcionários no arquivo JSON


def save_funcionarios(funcionarios):
    with open(FUNCIONARIO_FILE, 'w') as f:
        json.dump(funcionarios, f, indent=4)

# Função para obter a lista de todos os funcionários


@eel.expose
def get_funcionarios():
    return load_funcionarios()

# Função para adicionar um funcionário com ID único


@eel.expose
def add_funcionario(funcionario):
    funcionarios = load_funcionarios()
    if funcionarios:
        last_id = max(f['id'] for f in funcionarios)
        funcionario['id'] = last_id + 1
    else:
        funcionario['id'] = 1

    funcionarios.append(funcionario)
    save_funcionarios(funcionarios)
    return funcionario

# Função para buscar funcionários pelo nome ou CPF


@eel.expose
def search_funcionarios(query):
    funcionarios = load_funcionarios()
    query_id = None
    try:
        query_id = int(query)
    except ValueError:
        query_id = None

    results = [
        f for f in funcionarios if (
            (query_id is not None and f.get('id') == query_id) or
            query.lower() in f.get('nome', '').lower() or
            query in f.get('cpf', '')
        )
    ]
    return results

# Função para excluir funcionário pelo ID


@eel.expose
def excluir_funcionario(funcionario_id):
    try:
        funcionarios = load_funcionarios()
        funcionarios = [f for f in funcionarios if f['id'] != funcionario_id]

        save_funcionarios(funcionarios)
        return {"success": True}
    except Exception as e:
        print("Erro ao excluir funcionário:", e)
        return {"success": False}

# Função para obter dados de um funcionário pelo ID


@eel.expose
def obter_funcionario(funcionario_id):
    try:
        funcionarios = load_funcionarios()
        for f in funcionarios:
            if f['id'] == funcionario_id:
                return f
        return None
    except Exception as e:
        print("Erro ao obter funcionário:", e)
        return None

# Função para atualizar os dados de um funcionário


@eel.expose
def salvar_funcionario(funcionario):
    try:
        funcionarios = load_funcionarios()
        funcionario_atualizado = False
        for idx, f_existente in enumerate(funcionarios):
            if f_existente['id'] == funcionario['id']:
                funcionarios[idx] = funcionario
                funcionario_atualizado = True
                break

        if not funcionario_atualizado:
            print(
                f"Funcionário com ID {funcionario['id']} não encontrado para atualização.")
            return {"success": False, "message": "Funcionário não encontrado."}

        save_funcionarios(funcionarios)
        return {"success": True}
    except Exception as e:
        print("Erro ao atualizar funcionário:", e)
        return {"success": False, "message": str(e)}


# Contratos e Funções ---------------------------------------

@eel.expose
def load_contracts():
    if not os.path.exists(CONTRACTS_FILE):
        return []
    with open(CONTRACTS_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

# Função para salvar contratos no arquivo JSON


def save_contracts(contracts):
    with open(CONTRACTS_FILE, 'w', encoding='utf-8') as f:
        json.dump(contracts, f, ensure_ascii=False, indent=4)

# Função para adicionar um novo contrato


@eel.expose
def add_contract(nome, valor_total, valor_residencial, porcentResidencial, valor_interiores,
                 porcentInteriores, formaPagamento, valorFinalVista, qtParcelas, valorParcelas,
                 funcionarios, data_inicio, data_termino, descricao, cliente_id):
    contracts = load_contracts()

    if contracts:
        last_id = max(contract['id'] for contract in contracts)
        contract_id = last_id + 1
    else:
        contract_id = 1

    contrato = {
        "id": contract_id,
        "nome": nome,
        "valor_total": valor_total,
        "valor_residencial": valor_residencial,
        "porcentResidencial": porcentResidencial,
        "valor_interiores": valor_interiores,
        "porcentInteriores": porcentInteriores,
        "formaPagamento": formaPagamento,
        "valorFinalVista": valorFinalVista,
        "qtParcelas": qtParcelas,
        "valorParcelas": valorParcelas,
        "funcionarios": funcionarios,
        "data_inicio": data_inicio,
        "data_termino": data_termino,
        "descricao": descricao,
        "cliente_id": cliente_id,
    }

    contracts.append(contrato)
    save_contracts(contracts)

    return contrato

# Função para salvar o arquivo de contrato


@eel.expose
def save_contract_file(contract_id, file_data):
    try:
        if not os.path.exists(FILES_DIR):
            os.makedirs(FILES_DIR)

        if isinstance(file_data, str):
            file_content = base64.b64decode(file_data)
            file_path = os.path.join(FILES_DIR, f"{contract_id}_contrato.pdf")

            with open(file_path, 'wb') as f:
                f.write(file_content)

            return {"success": True, "path": file_path}
        else:
            return {"success": False, "message": "Arquivo não enviado corretamente."}
    except Exception as e:
        print(f"Erro ao salvar arquivo: {e}")
        return {"success": False, "message": str(e)}

# Função para buscar Contratos


@eel.expose
def search_Contratos(query):
    contratos = load_contracts()
    query_id = None
    try:
        query_id = int(query)
    except ValueError:
        query_id = None

    results = [
        f for f in contratos if (
            (query_id is not None and f.get('id') == query_id) or
            query.lower() in f.get('nome', '').lower() or
            query.lower() in f.get('valor_total', '').lower() or
            query in f.get('funcionarios', '')
        )
    ]
    return results


@eel.expose
def get_contract_details(contract_id):
    contratos = load_contracts()

    contrato = next((c for c in contratos if c['id'] == contract_id), None)

    if not contrato:
        return {"error": "Contrato não encontrado."}

    detalhes_contrato = {
        "id": contrato["id"],
        "nome": contrato["nome"],
        "valorTotal": contrato["valor_total"],
        "tipoPagamento": contrato["formaPagamento"],
        "valorFinalVista": contrato["valorFinalVista"],
        "valorResidencial": contrato["valor_residencial"],
        "porcentResidencial": contrato["porcentResidencial"],
        "valorInteriores": contrato["valor_interiores"],
        "porcentInteriores": contrato["porcentInteriores"],
        "dataInicial": contrato["data_inicio"],
        "dataFinal": contrato["data_termino"],
        "qtParcelas": contrato["qtParcelas"],
        "valorParcelas": contrato["valorParcelas"],
        "descricao": contrato["descricao"],
        "cliente_id": contrato["cliente_id"],
        "funcionarios": contrato["funcionarios"],
        "arquivoContrato": os.path.join(FILES_DIR, f"{contrato['id']}_contrato.pdf") if os.path.exists(FILES_DIR) else None
    }

    return detalhes_contrato


@eel.expose
def get_contract_details_all(contract_id):
    contratos = load_contracts()

    contrato = next((c for c in contratos if c['id'] == contract_id), None)

    if not contrato:
        return {"error": "Contrato não encontrado."}

    arquivo_path = os.path.join(FILES_DIR, f"{contrato['id']}_contrato.pdf")

    arquivo_contrato = arquivo_path if os.path.exists(arquivo_path) else None

    detalhes_contrato = {
        "id": contrato["id"],
        "nome": contrato["nome"],
        "valorTotal": contrato["valor_total"],
        "tipoPagamento": contrato["formaPagamento"],
        "valorFinalVista": contrato["valorFinalVista"],
        "valorResidencial": contrato["valor_residencial"],
        "porcentResidencial": contrato["porcentResidencial"],
        "valorInteriores": contrato["valor_interiores"],
        "porcentInteriores": contrato["porcentInteriores"],
        "dataInicial": contrato["data_inicio"],
        "dataFinal": contrato["data_termino"],
        "qtParcelas": contrato["qtParcelas"],
        "valorParcelas": contrato["valorParcelas"],
        "descricao": contrato["descricao"],
        "cliente_id": contrato["cliente_id"],
        "funcionarios": contrato["funcionarios"],
        "status": contrato.get("status", "Em Aberto"),
        "valorPago": contrato.get("valorPago", 0),
        "receberResidencial": contrato.get("receberResidencial", 0),
        "receberInteriores": contrato.get("receberInteriores", 0),
        "dataHoraPagamento": contrato.get("dataHoraPagamento", ""),
        "arquivoContrato": arquivo_contrato
    }
    return detalhes_contrato


@eel.expose
def abrir_arquivo_pdf(caminho_arquivo):
    if not os.path.exists(caminho_arquivo):
        return {"success": False, "message": "Arquivo não encontrado."}

    sistema = platform.system()
    try:
        if sistema == 'Windows':
            os.startfile(caminho_arquivo)
        elif sistema == 'Darwin':
            subprocess.run(['open', caminho_arquivo])
        else:
            subprocess.run(['xdg-open', caminho_arquivo])
        return {"success": True}
    except Exception as e:
        return {"success": False, "message": str(e)}


@eel.expose
def atualizar_contrato(contrato_id, novos_dados):
    contratos = load_contracts()

    for i, contrato in enumerate(contratos):
        if contrato["id"] == contrato_id:
            novos_dados["id"] = contrato_id
            novos_dados["cliente_id"] = contrato["cliente_id"]
            contratos[i] = novos_dados
            break

    save_contracts(contratos)

    return {"success": True, "message": "Contrato atualizado com sucesso."}


@eel.expose
def atualizar_contrato_Vista(contrato_id, novos_dados):
    contratos = load_contracts()

    for i, contrato in enumerate(contratos):
        if contrato["id"] == contrato_id:
            contrato.update(novos_dados)
            contratos[i] = contrato
            break

    save_contracts(contratos)

    return {"success": True, "message": "Contrato atualizado com sucesso."}


@eel.expose
def atualizar_contrato_Pagamento(contrato_id, novos_dados_ui):
    contratos = load_contracts()

    for i, contrato in enumerate(contratos):
        if contrato["id"] == contrato_id:
            contrato_atualizado = {
                "id": contrato_id,
                "nome": novos_dados_ui.get("nome"),
                "valor_total": novos_dados_ui.get("valorTotal"),
                "formaPagamento": novos_dados_ui.get("tipoPagamento"),
                "valorFinalVista": novos_dados_ui.get("valorFinalVista"),
                "valor_residencial": novos_dados_ui.get("valorResidencial"),
                "porcentResidencial": novos_dados_ui.get("porcentResidencial"),
                "valor_interiores": novos_dados_ui.get("valorInteriores"),
                "porcentInteriores": novos_dados_ui.get("porcentInteriores"),
                "data_inicio": novos_dados_ui.get("dataInicial"),
                "data_termino": novos_dados_ui.get("dataFinal"),
                "qtParcelas": novos_dados_ui.get("qtParcelas"),
                "valorParcelas": novos_dados_ui.get("valorParcelas"),
                "descricao": novos_dados_ui.get("descricao"),
                "cliente_id": contrato.get("cliente_id"),
                "funcionarios": novos_dados_ui.get("funcionarios")
            }

            contratos[i] = contrato_atualizado
            save_contracts(contratos)

            return {"success": True, "message": "Contrato atualizado com sucesso."}

    return {"error": "Contrato não encontrado."}


@eel.expose
def atualizar_contrato_Pagamento_Completo(contrato_id, novos_dados_ui):
    contratos = load_contracts()

    for i, contrato in enumerate(contratos):
        if contrato["id"] == contrato_id:
            contrato_atualizado = {
                "id": contrato_id,
                "nome": novos_dados_ui.get("nome"),
                "valor_total": novos_dados_ui.get("valorTotal"),
                "formaPagamento": novos_dados_ui.get("tipoPagamento"),
                "valorFinalVista": novos_dados_ui.get("valorFinalVista"),
                "valor_residencial": novos_dados_ui.get("valorResidencial"),
                "porcentResidencial": novos_dados_ui.get("porcentResidencial"),
                "valor_interiores": novos_dados_ui.get("valorInteriores"),
                "porcentInteriores": novos_dados_ui.get("porcentInteriores"),
                "data_inicio": novos_dados_ui.get("dataInicial"),
                "data_termino": novos_dados_ui.get("dataFinal"),
                "qtParcelas": novos_dados_ui.get("qtParcelas"),
                "valorParcelas": novos_dados_ui.get("valorParcelas"),
                "descricao": novos_dados_ui.get("descricao"),
                "cliente_id": contrato.get("cliente_id"),
                "funcionarios": novos_dados_ui.get("funcionarios"),
                "status": novos_dados_ui.get("status", contrato.get("status")),
                "dataPagamento": novos_dados_ui.get("dataPagamento", contrato.get("dataPagamento"))
            }

            contratos[i] = contrato_atualizado
            save_contracts(contratos)
            return {"success": True, "message": "Contrato atualizado com sucesso."}

    return {"error": "Contrato não encontrado."}


@eel.expose
def sair_do_app():
    eel.sleep(1)
    os._exit(0)


def porta_disponivel(porta_inicial=8000):
    porta = porta_inicial
    while True:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            if sock.connect_ex(('localhost', porta)) != 0:
                return porta
            porta += 1


if __name__ == "__main__":
    porta = porta_disponivel(8000)

    try:
        eel.start('index.html', size=(1920, 1080), block=True, port=porta)
    except Exception as e:
        print(f"Erro ao iniciar o Eel na porta {porta}: {e}")
        os._exit(1)
