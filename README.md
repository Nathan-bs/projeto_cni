# Controle de Solicitações - Avaliação Técnica

Este projeto é um sistema Full-stack para controle de solicitações, desenvolvido como parte da avaliação técnica para estágio em Automação de Processos. O sistema permite cadastrar, listar, filtrar e alterar o status de solicitações, contando também com um painel de resumo dinâmico em tempo real.

---

## 🛠️ Tecnologias e Decisões Arquiteturais

* **Back-end:** C# com ASP.NET Core (Minimal APIs) para endpoints rápidos e código enxuto.
* **Banco de Dados:** SQLite com Entity Framework Core. Os dados são persistidos localmente em um arquivo `.db`. O banco é gerado automaticamente na primeira execução, dispensando a necessidade de rodar *migrations* manuais.
* **Front-end:** React criado via Vite, utilizando JavaScript e gestão de estados (`useState`, `useEffect`).
* **Estilização:** CSS puro (Vanilla) utilizando *Grid Layout* e *Flexbox*.
* **Diferenciais Implementados:** 1. Resumo dinâmico que calcula e exibe as tarefas "Pendentes" e "Concluídas" em tempo real.  
  2. Validações de regras de negócio (impedindo envios vazios) tanto no Front-end quanto no Back-end.  

---

## 🚀 Como rodar a aplicação localmente

### Pré-requisitos
Certifique-se de ter instalado em sua máquina:
* [SDK do .NET 8.0](https://dotnet.microsoft.com/download/dotnet/8.0) (ou superior)
* [Node.js](https://nodejs.org/) (versão LTS recomendada)

### Passo 1: Iniciando o Back-end (API C#)

1. Abra o seu terminal.
2. Navegue até a pasta do back-end do projeto:
   ```bash
   cd backend
    ```

3. Execute o comando abaixo para baixar as dependências e compilar a aplicação:
    ```bash
    dotnet build
    ```


4. Inicie o servidor:
    ```bash
    dotnet run
    ```


5. A API estará rodando e escutando requisições estritamente na porta 5000.
* **URL da API:** `http://localhost:5000`
* **Nota:** O arquivo do banco de dados (`solicitacoes.db`) será criado automaticamente na pasta raiz do back-end no momento em que a aplicação subir.


6. **Mantenha este terminal aberto** rodando em segundo plano para que o Front-end consiga se comunicar com a API.

### Passo 2: Iniciando o Front-end (React)

1. Abra uma **nova janela ou aba** de terminal.
2. Navegue até a pasta do front-end do projeto:
    ```bash
    cd frontend
    ```


3. Instale todas as dependências do Node:
    ```bash
    npm install
    ```


4. Inicie o servidor de desenvolvimento do Vite:
    ```bash
    npm run dev
    ```


5. O terminal exibirá um link local (`http://localhost:5173`). Segure a tecla `Ctrl` (ou `Cmd` no Mac) e clique no link para abrir a aplicação no seu navegador padrão.

---

## 📌 Como utilizar o sistema

* **Cadastrar:** Preencha o Título (obrigatório), informe o Solicitante, escolha o Status (obrigatório) e clique em "+ Salvar solicitação".
* **Visualizar e Filtrar:** Todas as solicitações aparecerão na tabela. Use o seletor "Filtrar" no canto superior direito da tabela para visualizar apenas as "Pendentes" ou "Concluídas".
* **Atualizar Status:** Na coluna "Ações" da tabela, clique no botão para alternar o status da solicitação entre concluída e pendente. O painel superior atualizará a contagem instantaneamente.
