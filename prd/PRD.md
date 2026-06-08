# PRD — Preenchimento de Atributos via AWC Custom Extension

**Versão:** 1.0  
**Data:** 2026-06-08  
**Autor:** Andre Sousa  
**Projeto:** Customização AWC — Preenchimento de Atributos de Itens Teamcenter

---

## 1. Visão do Problema

### Problema Atual
Usuários do Teamcenter 2406 precisam preencher múltiplos atributos de documentos/itens de forma manual e repetitiva. O processo é:
- Abrir o item no AWC
- Clicar em "Editar" ou acessar abas de propriedades
- Preencher campo por campo manualmente
- Salvar e confirmar

### Impacto
- **Perda de tempo** — ação repetitiva que poderia ser automatizada
- **Erros de digitação** — preenchimento manual propenso a erros
- **Inconsistência de dados** — valores podem variar entre usuários

### Oportunidade
- Utilizar dados de **LOVs (List of Values)** consultadas em bancos externos (PostgreSQL, Oracle)
- Preenchimento **semi-automatizado** com valores sugeridos
- Interface **moderna e intuitiva** via React (seguindo padrão do AWC 6.2)

---

## 2. Objetivos

### Objetivo Principal
Desenvolver uma **extensão customizada para o AWC (Active Workspace Client)** que, ao clicar num botão dedicado, abre um formulário para preenchimento rápido de atributos de itens abertos no Teamcenter.

### Objetivos Específicos
1. **Botão de ação** visível na interface do AWC ao abrir itens específicos
2. **Formulário dinâmico** com campos baseados no tipo do item
3. **LOVs consultadas** em tempo real de bancos PostgreSQL e Oracle
4. **Atualização via API** — integração com API REST existente do cliente
5. **Feedback visual** — sucesso/erro واضح para o usuário

---

## 3. Usuários

### Usuários Primários
- **Engenheiros de produto** — preenchem atributos de itens técnicos
- **Analistas de configuração** — gerenciam dados de itens no PLM
- **Técnicos de documentação** — atualizam documentos de procedimento

### Personas
| Persona | Frequência | Atributos mais usados |
|---------|-----------|---------------------|
| Engenheiro de Produto | Alta | Descrição, revisão, status |
| Analista de Configuração | Média | Atributos de configuração, LOVs |
| Técnico de Documentação | Alta | Metadados de documento |

---

## 4. Requisitos Funcionais

### RF-01: Botão de Ação no AWC
- Botão visível na barra de ferramentas ou painel lateral ao abrir um item
- Posicionamento configurável via Style Sheet (SS)
- Ícone e texto customizáveis
- **Comportamento:** Ao clicar, abre modal/painel com formulário

### RF-02: Formulário de Preenchimento
- **Campos fixos:** Alguns atributos são comuns a todos os itens
- **Campos dinâmicos:** Baseados no tipo do item (Document, ItemRev, etc.)
- **LOVs:** Valores buscados em tempo real de PostgreSQL/Oracle
- **Validação:** Campos obrigatórios, formatos, ranges

### RF-03: Integração com API Existente
- API REST rodando em `http://100.99.210.110:8100`
- Endpoints de interesse:
  - `GET /items/{item_id}` — buscar dados atuais do item
  - `POST /items/{item_id}/attributes` — atualizar atributos
  - `GET /lookups/{lov_name}` — buscar valores de LOV
- Autenticação via token ou sessão integrada

### RF-04: Atualização de Atributos no Teamcenter
- Após preenchimento e confirmação, atributos são atualizados via API
- API faz proxy para Teamcenter SOA/REST
- Refresh automático no AWC após update bem-sucedido

### RF-05: Feedback ao Usuário
- **Sucesso:** Mensagem "Atributos atualizados com sucesso"
- **Erro:** Mensagem clara do erro (validação, conexão, etc.)
- **Loading:** Indicador visual durante processamento

---

## 5. Requisitos Não-Funcionais

### RNF-01: Performance
- Formulário deve carregar em < 2 segundos
- LOVs devem responder em < 1 segundo
- Atualização deve completar em < 3 segundos

### RNF-02: Segurança
- Autenticação via API existente (não criar novo auth)
- HTTPS preferível (se servidor suportar)
- Sem exposição de credenciais no frontend

### RNF-03: Compatibilidade
- Teamcenter 2406 (AWC 6.2 com React)
- Browsers suportados: Chrome, Edge (baseados em Chromium)
- Responsivo: funcionar em telas de desktop e notebooks

### RNF-04: Manutenibilidade
- Código documentado
- Estrutura modular (extensão React + FastAPI backend)
- Logs de erro para troubleshooting

---

## 6. Arquitetura da Solução

```
┌────────────────────────────────────────────────────────────────┐
│                        AWC 6.2 (React)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Teamcenter 2406 — Active Workspace Client               │   │
│  │                                                          │   │
│  │  [Item Aberto] ── Redux ──> [Custom Extension]          │   │
│  │                            │                             │   │
│  │                            ▼                             │   │
│  │  ┌─────────────────────────────────────────────────┐   │   │
│  │  │  • Lê Item ID da URL/Redux                      │   │   │
│  │  │  • Exibe botão na toolbar                      │   │   │
│  │  │  • Abre formulário modal                      │   │   │
│  │  │  • Consulta LOVs via API                      │   │   │
│  │  │  • Submete updates via API                   │   │   │
│  │  └─────────────────────────────────────────────────┘   │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP REST
                              ▼
┌────────────────────────────────────────────────────────────────┐
│                    Servidor de Aplicação                        │
│                                                                │
│  ┌─────────────────────┐    ┌─────────────────────────────┐   │
│  │  FastAPI (Python)   │    │  PostgreSQL / Oracle         │   │
│  │  Porto: 8100        │    │  Tabelas de LOVs            │   │
│  │                     │◄───│  Queries de referência      │   │
│  │  Endpoints:         │    │                             │   │
│  │  • GET /items/{id}  │    └─────────────────────────────┘   │
│  │  • POST /items/{id} │                                      │
│  │  • GET /lookups/    │                                      │
│  └─────────────────────┘                                      │
│           │                                                    │
│           │ SOA/REST (Teamcenter)                              │
│           ▼                                                    │
│  ┌─────────────────────┐                                       │
│  │  Teamcenter Server  │                                       │
│  │  TC 2406           │                                       │
│  └─────────────────────┘                                       │
└────────────────────────────────────────────────────────────────┘
```

---

## 7. Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|--------|-----------|---------------|
| **Frontend (AWC Extension)** | React + TypeScript | Padrão AWC 6.2, linguagem do usuário |
| **Estado** | Redux (do AWC) | Padrão AWC 6.2 |
| **Backend API** | FastAPI (Python) | Já existente no servidor do cliente |
| **Banco de Dados** | PostgreSQL + Oracle | Já existentes, hospedam dados de LOVs |
| **Integração TC** | REST/SOA via API | Proxya para Teamcenter |
| **Build** | npm/yarn + Vite | Padrão React moderno |

---

## 8. Fluxo de Usuário

### Fluxo Principal
```
1. Usuário abre item no AWC (Document, ItemRev, etc.)
         │
         ▼
2. AWC exibe item com toolbar/painel customizado
         │
         ▼
3. Usuário clica no botão "Preencher Atributos"
         │
         ▼
4. Extension abre modal com formulário
         │
         ▼
5. Extension busca dados atuais do item via API
         │
         ▼
6. Extension busca LOVs (se houver) via API
         │
         ▼
7. Usuário preenche/atualiza campos
         │
         ▼
8. Usuário clica "Confirmar"
         │
         ▼
9. Extension envia atualização via API
         │
         ▼
10. API atualiza item no Teamcenter
         │
         ▼
11. Extension exibe feedback (sucesso/erro)
         │
         ▼
12. Modal fecha e AWC refresh mostra dados atualizados
```

### Fluxo Alternativo (Erro)
```
10a. API retorna erro
         │
         ▼
11a. Extension exibe mensagem de erro com detalhes
         │
         ▼
12a. Modal permanece aberto para correção
```

---

## 9. Endpoints da API (a serem documentados)

> ⚠️ **PENDENTE:** Aguardando acesso ao Swagger para documentar endpoints específicos.

### Endpoints Planejados

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/items/{item_id}` | Busca dados do item no Teamcenter |
| POST | `/items/{item_id}/attributes` | Atualiza atributos do item |
| GET | `/lookups/{lov_name}` | Busca valores de LOV |
| GET | `/health` | Health check da API |

### Autenticação
- Tipo: Bearer Token (a confirmar com base no Swagger)
- Header: `Authorization: Bearer <token>`

---

## 10. Critérios de Aceite

### CA-01: Botão Visível
- [ ] Botão aparece na interface ao abrir itens do tipo configurado
- [ ] Botão tem ícone e texto identificáveis
- [ ] Botão está posicionado conforme especificado

### CA-02: Formulário Carrega
- [ ] Modal abre ao clicar no botão
- [ ] Dados atuais do item são carregados e exibidos
- [ ] Campos são renderizados corretamente

### CA-03: LOVs Funcionam
- [ ] LOVs são consultadas em tempo real
- [ ] Valores são exibidos em dropdowns/comboboxes
- [ ] LOVs de PostgreSQL e Oracle funcionam

### CA-04: Atualização Funciona
- [ ] Campos preenchidos são enviados via API
- [ ] API atualiza item no Teamcenter
- [ ] AWC exibe dados atualizados após refresh

### CA-05: Feedback Visual
- [ ] Loading indicator durante processamento
- [ ] Mensagem de sucesso após atualização
- [ ] Mensagem de erro em caso de falha

### CA-06: Documentação
- [ ] PRD completo documentado
- [ ] Docs de customização AWC criados
- [ ] Passo a passo de instalação e uso disponível

---

## 11. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|---------|-----------|
| Acesso ao Swagger bloqueado | Alta | Média | Export manual do JSON; fallback para documentação manual |
| Autenticação API diferente do esperado | Média | Alta | Verificar com cliente antes de implementar |
| LOVs com queries complexas | Média | Baixa | Implementar cache local; queries otimizadas |
| Teamcenter com restrições de CORS | Média | Alta | Configurar proxy no FastAPI |
| Performance de LOVs em rede | Baixa | Média | Cache inteligente; timeout configurável |

---

## 12. Próximos Passos

1. [ ] Obter acesso ao Swagger da API
2. [ ] Documentar endpoints específicos
3. [ ] Confirmar método de autenticação
4. [ ] Definir tipos de itens-alvo
5. [ ] Criar protótipo da extensão React
6. [ ] Implementar backend FastAPI (se necessário)
7. [ ] Testar integração com Teamcenter
8. [ ] Deploy em ambiente de homologação
9. [ ] Treinamento de usuários
10. [ ] Deploy em produção

---

## 13. Anexos

- [ ] Screenshots da interface atual do AWC
- [ ] Export do Swagger (pendente)
- [ ] Mapeamento de atributos por tipo de item
- [ ] Queries SQL de LOVs (PostgreSQL/Oracle)

---

**Documento em construção — a ser atualizado conforme informações forem coletadas.**
