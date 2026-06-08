# 03 — Preparação do Ambiente de Desenvolvimento

**Objetivo:** Configurar todas as ferramentas necessárias para desenvolver customizações AWC.

---

## Pré-Requisitos de Sistema

### Hardware Mínimo

| Recurso | Mínimo | Recomendado |
|---------|--------|-------------|
| RAM | 8 GB | 16 GB |
| CPU | 4 cores | 8 cores |
| Disco | 20 GB livres | 50 GB SSD |
| Browser | Chrome/Edge atualizado | Chrome/Edge最新版 |

### Software Necessário

| Software | Versão | Onde Baixar |
|----------|--------|-------------|
| **Node.js** | 18.x LTS+ | [nodejs.org](https://nodejs.org/) |
| **Git** | 2.x+ | [git-scm.com](https://git-scm.com/) |
| **Visual Studio Code** | Latest | [code.visualstudio.com](https://code.visualstudio.com/) |
| **Chrome** ou **Edge** | Latest | — |
| **Redux DevTools** | Latest | [Chrome Web Store](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd) |

---

## Instalação do Node.js

### Windows

1. Acesse [https://nodejs.org/](https://nodejs.org/)
2. Baixe o instalador **LTS** (versão 18.x)
3. Execute o instalador
4. Verifique: `node --version`

### Linux (Ubuntu/Debian)

```bash
# Usando nvm (recomendado)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 18
nvm use 18

# Verificar
node --version  # deve mostrar v18.x.x
npm --version   # deve mostrar 9.x.x
```

### Linux (RHEL/CentOS)

```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Verificar
node --version
npm --version
```

---

## Instalação do Git

### Windows

1. Baixe em [git-scm.com](https://git-scm.com/)
2. Execute o instalador
3. **Importante:** Selecione "Use Git from the Windows Command Prompt"
4. Verifique: `git --version`

### Linux

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install git

# RHEL/CentOS
sudo yum install git

# Verificar
git --version
```

---

## Instalação do Visual Studio Code

### Windows/Mac

1. Baixe em [code.visualstudio.com](https://code.visualstudio.com/)
2. Execute o instalador

### Linux

```bash
# Ubuntu/Debian
sudo snap install --classic code

# RHEL/CentOS (via RPM)
sudo rpm --import https://packages.microsoft.com/keys/microsoft.asc
sudo sh -c 'echo -e "[code]\nname=VS Code\nbaseurl=https://packages.microsoft.com/yumrepos/vscode\nenabled=1\ngpgcheck=1\ngpgkey=https://packages.microsoft.com/keys/microsoft.asc" > /etc/yum.repos.d/vscode.repo'
sudo yum check-update
sudo yum install code
```

### Extensões Recomendadas para VS Code

Instale estas extensões no VS Code:

| Extensão | ID | Para que serve |
|----------|-----|----------------|
| ESLint | `dbaeumer.vscode-eslint` | Linting JavaScript/TypeScript |
| Prettier | `esbenp.prettier-vscode` | Formatação de código |
| React DevTools | `reactjsdevtools.react-developer-tools` | Debug React |
| Thunder Client | `rangavladthongs.thunder-client` | Testar APIs REST |
| GitLens | `eamodio.gitlens` | Git integrado |

**Como instalar extensões:**
1. Abra VS Code
2. Pressione `Ctrl+Shift+X`
3. Pesquise pelo nome da extensão
4. Clique em "Install"

---

## Configuração do Ambiente — Visão Geral

```
┌─────────────────────────────────────────────────────────────────┐
│                    Seu Computador (Dev)                         │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  VS Code + Extensões + Node.js + Git                    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                            │                                   │
│                            │ Dev Mode (HTTP)                  │
│                            ▼                                   │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  Teamcenter Development Server                          │  │
│  │  • AWC (localhost:8080 ou porta configurada)             │  │
│  │  • Custom Extensions carregadas                         │  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Acesso ao Teamcenter Development Server

### O que você precisa

1. **IP/URL do servidor de desenvolvimento TC**
2. **Credenciais de acesso**
3. **Acesso ao diretório `%STAGE%`**

### Configuração de Hosts (se necessário)

Se o servidor usa nome ao invés de IP:

**Windows:** `C:\Windows\System32\drivers\etc\hosts`
**Linux/Mac:** `/etc/hosts`

```
# Adicione esta linha (exemplo)
100.99.210.110  tc-dev.yourcompany.com
```

---

## Verificando Acesso ao AWC

### 1. Teste no Browser

1. Abra o Chrome/Edge
2. Acesse a URL do AWC (ex: `http://tc-dev.yourcompany.com:8080`)
3. Faça login
4. Verifique se o AWC carrega corretamente

### 2. Verifique Redux DevTools

1. Com AWC aberto, pressione F12
2. Vá na aba "Redux" (ou instale a extensão)
3. Verifique se consegue ver o estado

### 3. Teste API Directamente

```bash
# Exemplo - buscar dados de um item
curl -X GET "http://100.99.210.110:8100/items/ITEMID:1" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

## Clonando o Repositório do Projeto

### 1. Obtenha a URL do Repositório

Peça ao líder do projeto a URL do repositório Git.

### 2. Clone o Repositório

```bash
# Clone o repositório
git clone https://github.com/your-org/awc-fill-attributes.git

# Entre na pasta
cd awc-fill-attributes

# Lista os arquivos
ls -la
```

### 3. Instale as Dependências

```bash
# Instala todas as dependências do projeto
npm install

# Verifica se tudo foi instalado
npm --version
```

---

## Estrutura do Projeto (após clone)

```
awc-fill-attributes/
├── package.json          # Dependências e scripts
├── tsconfig.json         # Configuração TypeScript
├── vite.config.ts        # Configuração Vite (build tool)
├── src/
│   ├── components/       # Componentes React
│   ├── viewmodels/      # Lógica de negócio
│   ├── services/        # Chamadas API
│   ├── types/           # Tipos TypeScript
│   └── App.tsx          # Componente principal
├── public/
│   └── index.html       # HTML base
└── docs/                # Esta documentação
```

---

## Scripts Disponíveis

No `package.json`, você terá scripts como:

| Script | Comando | Descrição |
|--------|---------|-----------|
| `dev` | `npm run dev` | Inicia servidor de desenvolvimento |
| `build` | `npm run build` | Gera arquivos para produção |
| `lint` | `npm run lint` | Verifica código com ESLint |
| `test` | `npm run test` | Executa testes unitários |

### Executando o Projeto

```bash
# development
npm run dev

# production build
npm run build

# lint
npm run lint
```

---

## Configurações de Ambiente

### Arquivo `.env`

Crie um arquivo `.env` na raiz do projeto:

```env
# API do Teamcenter (backend FastAPI)
VITE_API_BASE_URL=http://100.99.210.110:8100

# AWC Server
VITE_AWC_URL=http://tc-dev.yourcompany.com:8080

# Ambiente (development, staging, production)
VITE_ENV=development
```

### Carregando Variáveis de Ambiente

As variáveis são carregadas automaticamente pelo Vite. Acesse no código:

```javascript
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
const awcUrl = import.meta.env.VITE_AWC_URL;
```

---

## Configuração do Browser para Dev

### Chrome

1. Abra DevTools (F12)
2. Settings (⚙️) → "Open source in editor"
3. Habilite "Local overrides" para debugging

### Redux DevTools

1. Instale a extensão [Redux DevTools](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
2. Abra o AWC
3. DevTools → aba "Redux"
4. Explore o estado

---

## Testando se Tudo Está Funcionando

### 1. Inicie o Servidor de Dev

```bash
npm run dev
```

Você deve ver algo como:

```
VITE v5.0.0 ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.100:5173/
```

### 2. Acesse no Browser

```
http://localhost:5173/
```

### 3. Verifique no Console

Abra DevTools (F12) → Console. Não deve haver erros vermelhos.

---

## Próximos Passos

Ambiente configurado! Agora você está pronto para:

➡️ **[04-criando-extensao.md](./04-criando-extensao.md)** — Criar sua primeira extensão passo a passo

---

## Troubleshooting

### Problema: `npm command not found`

**Solução:** Reinicie o terminal ou instale o Node.js corretamente.

```bash
# Verifique
which npm
npm --version
```

### Problema: `EACCES permission denied`

**Solução:** Não use `sudo` com npm. Use um gerenciador de versão como `nvm`.

### Problema: Porta já está em uso

**Solução:** Pare o processo ou mude a porta:

```bash
# Matar processo na porta 5173
lsof -i :5173 | awk 'NR>1 {print $2}' | xargs kill -9

# Ou use outra porta
PORT=5174 npm run dev
```

---

## Referências

- [Node.js Download](https://nodejs.org/)
- [Vite — Getting Started](https://vitejs.dev/guide/)
- [React — Quick Start](https://react.dev/learn)
- [Redux — Getting Started](https://redux.js.org/tutorials/fundamentals/part-1-concepts-tutorial)
