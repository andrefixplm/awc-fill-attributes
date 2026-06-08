# Documentação — Customização AWC: Preenchimento de Atributos

**Projeto:** Preenchimento de Atributos de Itens Teamcenter via AWC Custom Extension  
**Versão:** 1.0  
**Data:** 2026-06-08

---

## 📚 Índice da Documentação

| # | Documento | Descrição |
|---|-----------|-----------|
| 01 | [Conceitos AWC](./01-conceitos-awc.md) | O que é AWC, terminologia, arquitetura |
| 02 | [Arquitetura AWC 6.2](./02-arquitetura.md) | Como funciona (React/Redux, padrão MVC) |
| 03 | [Preparação do Ambiente](./03-preparacao-ambiente.md) | Setup dev (Node, Git, ferramentas) |
| 04 | [Criando uma Extensão](./04-criando-extensao.md) | Passo a passo criar extensão do zero |
| 05 | [Estrutura de Arquivos](./05-estrutura-arquivos.md) | Command, ViewModel, View — explained |
| 06 | [Integração com API Externa](./06-integracao-api-externa.md) | Como conectar FastAPI/backend |
| 07 | [Deploy em Produção](./07-deploy-producao.md) | Build e deploy |
| 08 | [Troubleshooting](./08-troubleshooting.md) | Problemas comuns e soluções |
| 09 | [Referências](./09-referencias.md) | Links úteis, documentação Siemens |

---

## 🎯 Visão Geral do Projeto

Este projeto desenvolve uma **extensão customizada** para o Active Workspace Client (AWC) do Teamcenter 2406 que permite aos usuários preencher atributos de itens de forma rápida e eficiente.

### O que será implementado:

1. **Botão customizado** na interface do AWC
2. **Formulário modal** para preenchimento de atributos
3. **Integração com LOVs** consultadas de bancos externos (PostgreSQL/Oracle)
4. **Atualização via API** — comunicação com Teamcenter via SOA

### Tecnologias:

- **Frontend:** React + TypeScript (padrão AWC 6.2)
- **Estado:** Redux (padrão AWC 6.2)
- **Backend:** FastAPI (já existente no servidor do cliente)
- **Bancos:** PostgreSQL + Oracle (dados de LOVs)

---

## 🔗 Pré-Requisitos

Antes de começar, tenha certeza de ter:

- [ ] Acesso ao servidor do Teamcenter (ambiente dev)
- [ ] Acesso ao Swagger da API em `http://100.99.210.110:8100/docs`
- [ ] Node.js 18+ instalado
- [ ] Git instalado
- [ ] Acesso ao diretório `%STAGE%` do Teamcenter (para customizações AWC)

---

## 📝 Como Usar Esta Documentação

1. **Se você é novo em customização AWC:** Comece pelo documento [01-conceitos-awc.md](./01-conceitos-awc.md)
2. **Se você já conhece AWC:** Vá direto para [04-criando-extensao.md](./04-criando-extensao.md)
3. **Para troubleshooting:** Consulte [08-troubleshooting.md](./08-troubleshooting.md)

---

## ⚠️ Aviso Importante

Esta documentação foi criada com base em conhecimento acumulado e pesquisa. Como a customização AWC pode variar conforme a versão do Teamcenter, **sempre valide as informações** com a documentação oficial da Siemens antes de implementar em produção.

---

**Última atualização:** 2026-06-08  
**Próxima revisão planejada:** Após acesso ao Swagger da API
