# AWC Fill Attributes — Custom Extension para Teamcenter 2406

**Versão:** 1.0  
**Data:** 2026-06-08  
**Autor:** Andre Sousa  
**Repositório:** GitHub (a definir após primeiro push)

---

## 📋 Descrição do Projeto

Extensão customizada para o **AWC (Active Workspace Client)** do Teamcenter 2406 que permite preenchimento rápido de atributos de itens através de um formulário inteligente com LOVs (List of Values) consultadas em tempo real de bancos PostgreSQL e Oracle.

### 🎯 Problema Resolvido

Usuários do Teamcenter precisam preencher múltiplos atributos manualmente — processo lento e propenso a erros. Esta extensão automatiza o preenchimento com valores sugeridos via LOVs.

### ✅ Benefícios

- **Rapidez** — Preenchimento em segundos ao invés de minutos
- **Precisão** — LOVs consultadas em tempo real eliminam erros de digitação
- **Consistência** — Dados padronizados via valores de referência
- **UX** — Interface moderna integrada ao AWC 6.2 (React)

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────────────────────┐
│                        AWC 6.2 (React)                          │
│  [Item Aberto] ── Redux ──> [Custom Extension]                  │
│                            │                                    │
│                            ├── Exibe botão na toolbar           │
│                            ├── Abre formulário modal            │
│                            ├── Consulta LOVs via API             │
│                            └── Submete updates via API          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP REST (API Existente)
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Servidor de Aplicação                        │
│  FastAPI (Python) ── Porto 8100 ──► PostgreSQL + Oracle (LOVs)   │
│           │                                                      │
│           └────────────────► Teamcenter (via SOA/REST)           │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 Estrutura do Projeto

```
awc-fill-attributes/
├── prd/                          # Product Requirements Document
├── docs/                         # Documentação técnica
│   ├── 01-conceitos-awc.md
│   ├── 02-arquitetura.md
│   └── 03-preparacao-ambiente.md
├── spec/                         # Especificação técnica
├── src/                          # Código fonte
│   ├── frontend/                 # Extensão React para AWC
│   │   ├── src/
│   │   │   ├── components/      # Componentes React
│   │   │   ├── hooks/           # Custom hooks
│   │   │   ├── stores/          # Estado (Zustand/Redux)
│   │   │   ├── services/        # Chamadas API
│   │   │   └── types/          # Tipos TypeScript
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── backend/                  # Backend FastAPI (se necessário)
│       ├── app/
│       │   ├── routers/
│       │   ├── services/
│       │   ├── models/
│       │   └── main.py
│       └── requirements.txt
├── tests/                        # Testes automatizados
├── docs/                         # Documentação adicional
└── README.md
```

---

## 🔧 Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|--------|------------|---------------|
| **Frontend (AWC Extension)** | React 19 + TypeScript + Vite | Padrão AWC 6.2 |
| **Estado** | Zustand (ou Redux do AWC) | Leve e performático |
| **Backend API** | FastAPI (Python) | Já existente no servidor |
| **Banco de Dados** | PostgreSQL + Oracle | Dados de LOVs |
| **Integração TC** | REST/SOA via API | Proxy para Teamcenter |

---

## 🌐 URLs e Conexões

| Recurso | URL | Observação |
|---------|-----|------------|
| **AWC Server** | `http://tc-server:8080` | Teamcenter 2406 |
| **API Backend** | `http://100.99.210.110:8100` | API existente |
| **PostgreSQL** | (mesmo servidor) | LOVs |
| **Oracle** | (mesmo servidor) | LOVs |

---

## 🚀 Começando

### Pré-requisitos

- Node.js 18+
- Python 3.11+
- Acesso ao servidor Teamcenter
- Acesso à API em `http://100.99.210.110:8100`
- Git

### Instalação

```bash
# Clonar repositório
git clone https://github.com/andrefixplm/awc-fill-attributes.git
cd awc-fill-attributes

# Instalar dependências frontend
cd src/frontend
npm install

# Instalar dependências backend
cd ../backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Configurar ambiente
cp .env.example .env
# Editar .env com suas credenciais
```

### Executando em Desenvolvimento

```bash
# Terminal 1 - Backend
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8100

# Terminal 2 - Frontend
cd frontend
npm run dev
```

---

## 📖 Documentação

- [PRD — Product Requirements Document](./prd/PRD.md)
- [01 — Conceitos AWC](./docs/01-conceitos-awc.md)
- [02 — Arquitetura AWC 6.2](./docs/02-arquitetura.md)
- [03 — Preparação do Ambiente](./docs/03-preparacao-ambiente.md)
- [SPEC — Especificação Técnica](./spec/SPEC.md)

---

## 🔐 Segurança

- Autenticação via token da API existente
- Sem exposição de credenciais no frontend
- HTTPS recomendado para ambiente de produção
- Variáveis de ambiente para dados sensíveis

---

## 🤝 Contribuição

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Crie um Pull Request

---

## 📝 Licença

Proprietário — Todos os direitos reservados

---

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no GitHub ou entre em contato com o time de desenvolvimento.
