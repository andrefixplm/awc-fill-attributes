# SPEC — AWC Fill Attributes

**Versão:** 1.0  
**Data:** 2026-06-08  
**Projeto:** AWC Fill Attributes — Custom Extension

---

## 1. Visão Geral

Extensão customizada para o AWC (Active Workspace Client) do Teamcenter 2406 que permite preenchimento rápido de atributos de itens através de formulário inteligente com LOVs.

---

## 2. Stack Tecnológica

### Frontend (AWC Extension)
- **React 19** + TypeScript
- **Vite** (build tool)
- **Tailwind CSS** (styling)
- **Zustand** (estado — leve, sem Redux boilerplate)
- **React Router** (navegação)
- **Axios** (chamadas HTTP)

### Backend (API Existente)
- **FastAPI** (Python)
- **PostgreSQL** (LOVs)
- **Oracle** (LOVs)
- **Teamcenter SOA/REST** (integração)

---

## 3. Modelos de Dados

### 3.1 ItemContext

```typescript
interface ItemContext {
  itemId: string;           // UID do item no Teamcenter
  itemType: string;        // Tipo do item (Document, ItemRev, etc.)
  itemName: string;        // Nome do item
  revision: string;        // Revisão atual
  attributes: Attribute[]; // Lista de atributos atuais
}
```

### 3.2 Attribute

```typescript
interface Attribute {
  name: string;           // Nome técnico do atributo
  displayName: string;   // Nome amigável para exibição
  value: any;            // Valor atual
  type: 'string' | 'number' | 'date' | 'boolean' | 'lov';
  required: boolean;     // Se é obrigatório
  lovName?: string;      // Nome da LOV (se aplicável)
  options?: LOVOption[]; // Opções da LOV (carregadas via API)
}
```

### 3.3 LOVOption

```typescript
interface LOVOption {
  value: string;         // Valor para submit
  displayValue: string;   // Valor para exibição
}
```

### 3.4 AttributeUpdate

```typescript
interface AttributeUpdate {
  itemId: string;
  attributes: {
    name: string;
    value: any;
  }[];
}
```

---

## 4. Componentes Frontend

### 4.1 FillAttributesButton

**Descrição:** Botão na toolbar do AWC que abre o formulário.

**Props:** nenhuma ( singleton via Redux context)

**Visual:** Ícone + texto "Preencher Atributos"

**Estados:**
- Default: habilitado quando item válido selecionado
- Loading: quando buscando dados do item
- Disabled: quando nenhum item selecionado

### 4.2 FillAttributesModal

**Descrição:** Modal com formulário de preenchimento.

**Props:**
```typescript
interface FillAttributesModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemId: string;
}
```

**Seções:**
1. Header — título + botão fechar
2. Form — campos do formulário
3. Footer — botões Cancelar/Confirmar

### 4.3 AttributeField

**Descrição:** Campo individual do formulário.

**Props:**
```typescript
interface AttributeFieldProps {
  attribute: Attribute;
  onChange: (value: any) => void;
  loading?: boolean;
}
```

**Tipos:**
- TextInput — para strings
- NumberInput — para números
- DatePicker — para datas
- BooleanToggle — para booleanos
- LOVSelect — para LOVs (dropdown)

### 4.4 LOVSelect

**Descrição:** Dropdown para seleção de valores de LOV.

**Props:**
```typescript
interface LOVSelectProps {
  lovName: string;
  value: string;
  onChange: (value: string) => void;
  loading: boolean;
  options: LOVOption[];
}
```

**Comportamento:**
- Carrega opções via API ao abrir
- Exibe loading enquanto busca
- Mostra erro se falhar com opção de retry

---

## 5. API Endpoints (A confirmar com Swagger)

### 5.1 GET /items/{item_id}

Busca dados atuais do item.

**Response:**
```json
{
  "itemId": "ITEMID:1",
  "itemType": "Document",
  "itemName": "Meu Documento",
  "revision": "A",
  "attributes": [
    {
      "name": "description",
      "displayName": "Descrição",
      "value": "Texto descritivo",
      "type": "string",
      "required": true
    }
  ]
}
```

### 5.2 POST /items/{item_id}/attributes

Atualiza atributos do item.

**Request:**
```json
{
  "attributes": [
    { "name": "description", "value": "Novo texto" },
    { "name": "status", "value": "RELEASED" }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Atributos atualizados com sucesso"
}
```

### 5.3 GET /lookups/{lov_name}

Busca valores de LOV.

**Response:**
```json
{
  "lovName": "status_lov",
  "options": [
    { "value": "DRAFT", "displayValue": "Rascunho" },
    { "value": "RELEASED", "displayValue": "Liberado" },
    { "value": "OBSOLETE", "displayValue": "Obsoleto" }
  ]
}
```

---

## 6. Fluxo de Dados

### 6.1 Abrir Modal

```
1. Usuário clica no botão "Preencher Atributos"
2. Extension extrai itemId da URL/Redux
3. Extension mostra modal (estado: loading)
4. Extension faz GET /items/{itemId}
5. Extension faz GET /lookups/{lovName} para cada LOV
6. Extension renderiza formulário com dados
```

### 6.2 Submeter Formulário

```
1. Usuário preenche campos e clica "Confirmar"
2. Extension valida campos obrigatórios
3. Extension faz POST /items/{itemId}/attributes
4. Se sucesso: exibe toast + fecha modal + refresh AWC
5. Se erro: exibe mensagem de erro no modal
```

---

## 7. Estado Redux/Zustand

```typescript
interface FillAttributesState {
  // Status do modal
  isModalOpen: boolean;
  
  // Dados do item atual
  currentItem: ItemContext | null;
  
  // LOVs carregadas (cache)
  lovCache: Record<string, LOVOption[]>;
  
  // Loading states
  loadingItem: boolean;
  loadingLOVs: boolean;
  submitting: boolean;
  
  // Erros
  error: string | null;
  
  // Ações
  openModal: (itemId: string) => Promise<void>;
  closeModal: () => void;
  submitAttributes: (updates: AttributeUpdate) => Promise<void>;
}
```

---

## 8. Estilos

### 8.1 Cores (seguindo padrão AWC)

```css
:root {
  --color-primary: #2563EB;
  --color-primary-hover: #1D4ED8;
  --color-background: #0F172A;
  --color-surface: #1E293B;
  --color-border: #334155;
  --color-text-primary: #F8FAFC;
  --color-text-secondary: #94A3B8;
  --color-success: #22C55E;
  --color-error: #EF4444;
}
```

### 8.2 Tipografia

- Font: Inter (mesma do AWC)
- Hierarquia: H1 > H2 > H3 > body > caption

---

## 9. Testes

### 9.1 Testes Unitários (Vitest)

```bash
npm run test
```

### 9.2 Testes de Integração

Testes que verificam:
- Carregamento de item via API mockada
- Renderização de formulários
- Validação de campos

### 9.3 Testes E2E (Playwright)

```bash
npm run test:e2e
```

---

## 10. Deployment

### 10.1 Build

```bash
cd frontend
npm run build
```

Output em `frontend/dist/` — listo para deploy no servidor web.

### 10.2 Configuração do AWC

A extensão precisa ser registrada no AWC via:

1. **Style Sheet (SS)** — para posicionamento do botão
2. **Command** — definição do comando customizado
3. **ViewModel** — lógica do modal

### 10.3 Registro no Teamcenter

Arquivos de configuração em XML que devem ser importados no BMIDE.

---

## 11. Checklist de Implementação

- [ ] Estrutura base do projeto
- [ ] Componente FillAttributesButton
- [ ] Componente FillAttributesModal
- [ ] Componente AttributeField (todos os tipos)
- [ ] Store Zustand
- [ ] Service de API (axios)
- [ ] Integração com API existente
- [ ] Loading states
- [ ] Error handling
- [ ] Toast notifications
- [ ] Validação de campos
- [ ] Testes unitários
- [ ] Documentação

---

## 12. Glossário

| Termo | Definição |
|-------|-----------|
| **AWC** | Active Workspace Client — interface web do Teamcenter |
| **LOV** | List of Values — lista de valores válidos para um campo |
| **Extension** | Componente customizado que estende o AWC |
| **Style Sheet (SS)** | Arquivo XML de configuração visual do AWC |
| **Command** | Definição de um comando/ação no AWC |
| **ViewModel** | Lógica de negócio entre View e Model |
