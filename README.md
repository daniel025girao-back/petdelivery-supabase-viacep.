# PetDelivery - Amigo Fiel 🐾

Sistema de gestão de atendimentos em domicílio para petshops, com validação de endereço via API ViaCEP e persistência de dados no Supabase.

## 🚀 Como rodar o projeto
1. Clone este repositório ou baixe os arquivos.
2. Abra o arquivo `index.html` no VS Code.
3. Certifique-se de substituir as constantes `SUPABASE_URL` e `SUPABASE_KEY` no script pelas suas credenciais do projeto Supabase.
4. Utilize a extensão **Live Server** do VS Code para abrir o projeto no navegador ou simplesmente abra o arquivo `index.html` diretamente.

## 🛠️ Tecnologias e Dependências
Este projeto foi desenvolvido utilizando "Vanilla JavaScript" (JS Puro), sem a necessidade de instalação de pacotes externos via NPM, facilitando a portabilidade.

* **HTML5 / CSS3** (Interface Profissional com CSS Grid e Flexbox).
* **JavaScript (ES6+)** para lógica e requisições.
* **ViaCEP API**: Utilizada para busca e validação de endereços.
* **Supabase REST API (PostgREST)**: Utilizada para persistência de dados (Tabelas: clientes, enderecos_clientes e agendamentos).
* **Fetch API**: Para comunicação assíncrona entre o front-end e as APIs.

## 📋 Regras de Negócio Implementadas
- Validação de CEP automático ao cadastrar cliente.
- Bloqueio de cadastro para cidades não atendidas (Ex: Diferentes de Rio de Janeiro).
- Filtro dinâmico de agendamentos por tipo de serviço.
- Limpeza automática de agendamentos com datas passadas.