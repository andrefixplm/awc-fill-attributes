# 01 — Conceitos de Customização AWC

**Objetivo:** Entender o básico do Active Workspace Client antes de começar a customizar.

---

## O que é o AWC?

O **Active Workspace Client (AWC)** é a interface web moderna do Siemens Teamcenter. A partir do TC 2406 (AWC 6.2), foi migrado de **AngularJS para React**.

### Características principais:

| Aspecto | Descrição |
|---------|-----------|
| **Tecnologia** | React + TypeScript + Redux |
| **Cliente** | Web browser (Chrome, Edge) |
| **Comunicação** | REST/SOA com Teamcenter Server |
| **Estilo** | Declarativo via React components |

---

## Terminologia Essencial

### AWC vs RAC

| Sigla | Significado | Descrição |
|-------|-----------|-----------|
| **AWC** | Active Workspace Client | Interface web moderna do Teamcenter |
| **RAC** | Rich Application Client | Cliente desktop tradicional (Java/Eclipse) |
| **TC** | Teamcenter | Sistema PLM completo |
| **SOA** | Service Oriented Architecture | Arquitetura de comunicação do TC |

### Conceitos de Customização

| Termo | Significado |
|-------|-----------|
| **Extension** | Customização do AWC (pode ser command, view, etc.) |
| **Command** | Ação declaradas via XML no Style Sheet |
| **ViewModel** | Lógica de dados e estado (JavaScript) |
| **View** | Template HTML/React do componente |
| **Style Sheet (SS)** | XML de configuração que define commands, placements, etc. |
| **Anchor** | Ponto de inserção na interface (ex: `aw_toolsAndInfo`) |
| **LOV** | List of Values — lista de valores válidos para um campo |
| **%STAGE%** | Diretório de customização do Teamcenter |

---

## Arquitetura de Customização AWC

### Padrão Command + ViewModel + View

Toda customização AWC segue este padrão:

```
┌─────────────────────────────────────────────────────────────┐
│                        COMMAND                              │
│  • Define ação (o que acontece quando clicado)             │
│  • Define ícone e texto                                    │
│  • Define onde aparece (anchor)                            │
│  • Declarado no Style Sheet (XML)                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      VIEW MODEL                              │
│  • Lógica de negócio e estado                              │
│  • Comunicação com APIs                                     │
│  • Validação de dados                                      │
│  • JavaScript/TypeScript                                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                         VIEW                                │
│  • Template visual (HTML/React)                            │
│  • Exibe dados do ViewModel                                 │
│  • Captura interações do usuário                            │
└─────────────────────────────────────────────────────────────┘
```

### Onde Each Parte Fica

| Parte | Tipo de Arquivo | Localização Típica |
|-------|----------------|-------------------|
| Command | `commandsViewModel.json` | `stage/src/commands/` |
| ViewModel | `NomeViewModel.json` | `stage/src/viewmodels/` |
| View | `NomeView.html` | `stage/src/views/` |
| Style Sheet | `*.xml` | `stage/extensions/` |

---

## Arquitetura de Pastas (TC 2406)

A partir do TC 2406, a estrutura de customização mudou. O diretório `%STAGE%` agora é organizado assim:

```
%STAGE%/
├── extensions/           # Style Sheets e configurações
│   └── *.xml           # Arquivos SS (Style Sheet)
├── src/                # Código fonte das extensões
│   ├── commands/       # Commands
│   ├── viewmodels/     # ViewModels
│   ├── views/          # Views HTML/React
│   └── images/         # Ícones e imagens
├── dist/               # Arquivos compilados (build output)
└── war/                # WAR file para deploy
```

---

## Fluxo de Carregamento de uma Extensão

```
1. Teamcenter Server inicia
         │
         ▼
2. AWC Client carrega no browser
         │
         ▼
3. Extensions são carregadas (arquivos listados no SS)
         │
         ▼
4. Commands são registrados no sistema
         │
         ▼
5. Commands aparecem na interface nos seus anchors
         │
         ▼
6. Usuário interage → ViewModel é executado → View é renderizada
```

---

## Style Sheet (XML de Configuração)

O Style Sheet é o arquivo XML que conecta tudo. Exemplo simplificado:

```xml
<寄生>
  <commands>
    <command name="FillAttributes"
             anchor="aw_toolsAndInfo"
             icon="cmdFillAttributes"
             enabled="true">
      <action>FillAttributesAction</action>
    </command>
  </commands>
</寄生>
```

### Elementos Principais do SS

| Elemento | Descrição |
|----------|-----------|
| `<command>` | Define um command com nome, anchor, ícone |
| `anchor` | Posição na interface (ex: `aw_toolsAndInfo`) |
| `<action>` | Nome da ação JavaScript executada |
| `<visibility>` | Condição para mostrar/esconder |

---

## Redux — Estado no AWC 6.2

No AWC 6.2 (TC 2406), o estado é gerenciado pelo **Redux** (não mais pelo AngularJS `appCtxService`).

### O que é o Redux?

Redux é um gerenciador de estado global que:
- Armazena o estado atual da aplicação
- Permite que componentes leiam/escrevam dados
- É acessível via browser extension (Redux DevTools)

### Estado Relevante para Customização

| Dado | Onde Encontrar no Redux |
|------|------------------------|
| Item selecionado | `context.selectedItem` |
| Usuário logado | `context.user` |
| Preferências | `preferences.*` |
| Localização atual | `location.*` |

### Acessando o Redux (Browser DevTools)

1. Instale a extensão **Redux DevTools** no Chrome/Edge
2. Abra o AWC no browser
3. Abra as DevTools (F12)
4. Aba "Redux" — você verá todo o estado

---

## Próximos Passos

Agora que você entende os conceitos básicos, vá para:

➡️ **[02-arquitetura.md](./02-arquitetura.md)** — Entender a arquitetura React/Redux em detalhes

---

## Referências

- [Siemens Documentation — AWC Extensions](https://docs.sw.siemens.com/en-US/doc/282219420/)
- [Active Workspace Extensions GitHub](https://activeworkspaceextensions.github.io/)
- [Beyond AngularJS Transition Guide](https://docs.sw.siemens.com/en-US/doc/282219420/PL20220523330405661.beyondangularjs_transitionguide/intro)
