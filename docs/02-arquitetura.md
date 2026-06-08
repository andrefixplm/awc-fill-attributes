# 02 — Arquitetura AWC 6.2 (React + Redux)

**Objetivo:** Entender como o AWC 6.2 funciona internamente para fazer customizações eficientes.

---

## Visão Geral da Arquitetura

O AWC 6.2 (Teamcenter 2406) é uma aplicação **React** com gerenciamento de estado via **Redux**.

```
┌─────────────────────────────────────────────────────────────────┐
│                     AWC Client (Browser)                        │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    React Application                       │ │
│  │                                                            │ │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    │ │
│  │  │   Header    │    │    Main     │    │   Sidebar   │    │ │
│  │  │  Component  │    │  Component  │    │  Component  │    │ │
│  │  └─────────────┘    └─────────────┘    └─────────────┘    │ │
│  │         │                │                │               │ │
│  │         └────────────────┼────────────────┘               │ │
│  │                          │                               │ │
│  │                    ┌─────▼─────┐                         │ │
│  │                    │   Redux   │                         │ │
│  │                    │   Store   │                         │ │
│  │                    └───────────┘                         │ │
│  └───────────────────────────────────────────────────────────┘ │
│                          │                                    │
│                          │ HTTP REST / SOA                    │
└──────────────────────────┼────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Teamcenter Server                             │
│  • Data Management                                              │
│  • Workflow Engine                                              │
│  • Business Logic                                              │
│  • SOA Services                                                │
└─────────────────────────────────────────────────────────────────┘
```

---

## React — Componentes

### O que é React?

React é uma biblioteca JavaScript para construção de interfaces de usuário baseado em **componentes**.

### Componentes Principais no AWC

| Componente | Descrição |
|------------|-----------|
| `App` | Componente raiz da aplicação |
| `PrimaryArea` | Área principal de conteúdo |
| `Toolbar` | Barra de ferramentas superior |
| `SidePanel` | Painel lateral |
| `ItemDetail` | Exibição de detalhes de item |
| `Modal` | Componente de modal/popup |

### Exemplo de Componente React

```jsx
import React from 'react';

function FillAttributesButton({ onClick }) {
  return (
    <button className="btn-fill-attributes" onClick={onClick}>
      <Icon name="fillAttributes" />
      <span>Preencher Atributos</span>
    </button>
  );
}

export default FillAttributesButton;
```

---

## Redux — Estado Global

### Conceitos Fundamentais

| Conceito | Descrição |
|----------|-----------|
| **Store** | Container único que guarda todo o estado |
| **State** | Dados readonly que representam o estado atual |
| **Action** | Objeto que descreve uma intenção de mudança |
| **Reducer** | Função que transforma estado baseado em actions |
| **Dispatch** | Função para enviar actions ao store |

### Fluxo Redux

```
User Action → Action Dispatched → Reducer → New State → UI Update
     ▲                                                       │
     └───────────────────────────────────────────────────────┘
```

### Estado Relevante no AWC

O Redux no AWC mantém dados como:

```javascript
{
  // Contexto do item selecionado
  context: {
    selectedItem: {
      uid: "ITEMID:1",
      type: "Document",
      name: "Meu Documento",
      attributes: { ... }
    },
    user: {
      uid: "user123",
      name: "João Silva"
    }
  },
  
  // Localização/navegação
  location: {
    pathname: "/item/ITEMID:1",
    query: { }
  },
  
  // Preferências do sistema
  preferences: {
    "your_company_preference": "value"
  }
}
```

### Acessando o Redux no Browser

1. Instale **Redux DevTools** no Chrome/Edge
2. Abra o AWC
3. Pressione F12 → aba "Redux"
4. Explore o estado atual

---

## ViewModel — Padrão AWC

### O que é?

O ViewModel é a camada de lógica entre a View (UI) e o Model (dados). No AWC 6.2, ViewModels são implementados como **React Hooks** ou **classes JavaScript**.

### Padrão Antigo (AngularJS) vs Novo (React)

**Antigo (AngularJS):**
```javascript
define(['app'], function(app) {
    'use strict';
    var exports = {};
    exports.myViewModel = {
        data: { myProperty: null },
        actions: { myAction: function() { ... } }
    };
    return exports;
});
```

**Novo (React Hooks):**
```javascript
import { useState, useEffect } from 'react';

function useFillAttributes(itemId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadItemData(itemId);
  }, [itemId]);

  async function loadItemData(id) {
    setLoading(true);
    const response = await fetch(`/api/items/${id}`);
    const result = await response.json();
    setData(result);
    setLoading(false);
  }

  return { data, loading, loadItemData };
}

export default useFillAttributes;
```

---

## Comunicação com APIs

### Padrão de Chamada

```javascript
// Exemplo de chamada API no AWC
async function fetchItemData(itemId, token) {
  try {
    const response = await fetch(`/api/items/${itemId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erro ao buscar dados do item:', error);
    throw error;
  }
}
```

### Autenticação

O AWC usa autenticação via **cookie de sessão** ou **Bearer token**. O token geralmente é obtido via login e armazenado no Redux ou localStorage.

---

## Componentes Customizados

### Estrutura de uma Extensão

```
stage/src/
├── commands/
│   └── FillAttributesCommand.json    # Command definition
├── viewmodels/
│   └── FillAttributesViewModel.json  # ViewModel definition
├── views/
│   └── FillAttributesView.html      # Template HTML/React
└── images/
    └── fillAttributes.svg            # Ícone
```

### Command (JSON)

```json
{
  "name": "FillAttributesCommand",
  "displayName": "Preencher Atributos",
  "icon": "fillAttributes",
  "anchor": "aw_toolsAndInfo",
  "enabled": true,
  "visible": true
}
```

### ViewModel (JavaScript/React)

```javascript
import React, { useState, useEffect } from 'react';

export const useFillAttributesViewModel = (itemId) => {
  const [attributes, setAttributes] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (itemId) {
      loadItemAttributes(itemId);
    }
  }, [itemId]);

  async function loadItemAttributes(id) {
    setLoading(true);
    try {
      const data = await fetchItemData(id);
      setAttributes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function updateAttributes(newAttributes) {
    setLoading(true);
    try {
      await submitAttributes(itemId, newAttributes);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  }

  return { attributes, loading, error, updateAttributes };
};
```

### View (React Component)

```javascript
import React from 'react';
import { useFillAttributesViewModel } from '../viewmodels/FillAttributesViewModel';

function FillAttributesView({ itemId, onClose }) {
  const { attributes, loading, error, updateAttributes } = useFillAttributesViewModel(itemId);

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newAttributes = Object.fromEntries(formData);
    
    const success = await updateAttributes(newAttributes);
    if (success) {
      onClose();
    }
  }

  if (loading) return <div>Carregando...</div>;
  if (error) return <div>Erro: {error}</div>;

  return (
    <div className="fill-attributes-modal">
      <h2>Preencher Atributos</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Descrição:
          <input name="description" defaultValue={attributes.description} />
        </label>
        <label>
          Status:
          <select name="status" defaultValue={attributes.status}>
            <option value="DRAFT">Rascunho</option>
            <option value="RELEASED">Liberado</option>
          </select>
        </label>
        <div className="actions">
          <button type="button" onClick={onClose}>Cancelar</button>
          <button type="submit">Confirmar</button>
        </div>
      </form>
    </div>
  );
}

export default FillAttributesView;
```

---

## Integração com Teamcenter

### Via SOA (Service Oriented Architecture)

O Teamcenter expõe serviços via SOA. A extensão pode:

1. **Chamar diretamente** — se estiver no mesmo domínio
2. **Usar proxy** — via backend FastAPI existente

### Via REST API (Recomendado)

O backend FastAPI (`http://100.99.210.110:8100`) faz o proxy:

```
AWC Extension → FastAPI (8100) → Teamcenter SOA
```

---

## Próximos Passos

Agora que você entende a arquitetura:

➡️ **[03-preparacao-ambiente.md](./03-preparacao-ambiente.md)** — Configurar ambiente de desenvolvimento

---

## Referências

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [AWC 6.2 Transition Guide](https://docs.sw.siemens.com/en-US/doc/282219420/PL20220523330405661.beyondangularjs_transitionguide/intro)
