<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# ok faca isso

Segue cada arquivo em mensagem separada para você só copiar e salvar como `.md`.

***

## 1. `teamcenter-rest-soa-apis.md`

```markdown
# TeamCenter REST e SOA APIs - Guia Completo
## Funcionalidades de Queries, Buscas e Atualização de Atributos

**Data:** Fevereiro 2026  
**Foco:** APIs REST, OData e SOA para Dashboards e Validação de Dados

---

## 1. VISÃO GERAL

### 1.1 Arquitetura TeamCenter SOA
A arquitetura SOA do TeamCenter fornece:
- **SOAP & REST Communication Pathways** - Flexibilidade para sistemas externos
- **XML-Based Messaging** - Estrutura consistente de dados
- **Out-of-the-Box (OOTB) & Custom SOA Services** - Soluções predefinidas e customizáveis
- **SOA Interface to Business Logic Server** - Acesso à camada de lógica de negócios
- **SOA API Libraries** - C#, C++, Java para integração

### 1.2 Componentes Técnicos Principais
1. **SOA Client Libraries** - Invocar serviços usando linguagens comuns
2. **Authentication & Service Invocation** - Mecanismos seguros de autenticação
3. **Connection Protocols** - HTTP, CORBA, auto-generated stubs
4. **Business Logic Layer (AOM)** - Camada de objetos que os serviços utilizam

---

## 2. REST API - QUERIES E BUSCAS

### 2.1 OData API Framework (Recomendado para Dashboards)

O **OData Framework** do TeamCenter é a abordagem moderna para queries em dashboards.[web:24][web:20]  
Oferece:
- Suporte a **OData 4.0**.[web:20]
- JSON/XML responses.[web:24]
- Integração com ferramentas externas (por exemplo Mendix, eQube, etc.).[web:20][web:35]
- Microserviço que expõe entidades do modelo TeamCenter como endpoints OData.[web:20]

#### 2.1.1 Estrutura de Requisições OData

**Exemplos de entity sets típicos:**
```http
GET <ServiceRoot>/Items
GET <ServiceRoot>/ItemRevisions
GET <ServiceRoot>/Datasets
GET <ServiceRoot>/Users
```

(O nome exato dos entity sets depende da configuração do OData Framework da sua implantação.)

#### 2.1.2 Operações de Query - Exemplos Práticos

**1. Buscar todas as revisões:**

```http
GET /ItemRevisions
```

**2. Buscar com seleção de propriedades específicas:**

```http
GET /ItemRevisions?$select=object_string,item_id,owning_user
```

**3. Filtros (filter expressions):**

```http
GET /ItemRevisions?$filter=item_id eq 'PART001'
GET /ItemRevisions?$filter=owning_user/name eq 'john'
GET /Items?$filter=contains(object_desc, 'motor')
GET /Items?$filter=creation_date gt 2026-01-01T00:00:00Z
```

Os operadores e sintaxe seguem OData padrão.[web:30]

**4. Operadores de filtro comuns (OData 4.0):**[web:30]

- `eq` - equals
- `ne` - not equal
- `lt` - less than
- `gt` - greater than
- `le` - less than or equal
- `ge` - greater than or equal
- `contains(a,b)` - string contém
- `startswith(a,b)` - string começa com
- `endswith(a,b)` - string termina com
- `and`, `or`, `not` - operadores lógicos

**5. Ordenação (orderby):**[web:27][web:30]

```http
GET /ItemRevisions?$orderby=item_id asc
GET /Items?$orderby=creation_date desc
GET /Items?$orderby=owning_user/name asc
```

**6. Paginação (\$top e \$skip):**[web:27][web:30]

```http
GET /ItemRevisions?$top=50&$skip=0
GET /Items?$top=100&$skip=200
```

**7. Expandir relacionamentos (\$expand):**[web:30]

```http
GET /ItemRevisions?
  $select=item_id,object_string,owning_user/name&
  $expand=owning_user
```

**8. Contar resultados (\$count):**[web:30]

```http
GET /ItemRevisions?$filter=item_id eq 'PART001'&$count=true
GET /Items?$count=true
```

**9. Exemplo completo para dashboard (lista de peças):**

```http
GET /Items?
  $filter=contains(object_desc,'motor') and status eq 'Released'&
  $select=item_id,object_string,status,owning_user/name,creation_date&
  $expand=owning_user&
  $orderby=creation_date desc&
  $top=50&
  $skip=0
```


---

### 2.2 REST API de Métricas / SQL (Team Center – Broadcom)

Alguns ambientes “Team Center” para observabilidade (DX APM / métrica) expõem um endpoint de query SQL via REST.[web:24]

**Endpoint genérico:**

```http
POST /atc/private/apmData/query
```

**Exemplo de payload de query:**

```json
{
  "query": "SELECT * FROM metric_data WHERE ts >= 1709251200000 AND ts <= 1709337600000"
}
```

A tabela `metric_data` inclui colunas como `ts`, `agg_value`, `source_name` etc., dependendo do produto.[web:24]

**Funções de agregação disponíveis:**[web:24]

- `count(*)`
- `sum(agg_value)`
- `avg(agg_value)`
- `min(agg_value)`
- `max(agg_value)`

**Exemplo de agregação para dashboard:**

```json
{
  "query": "SELECT source_name, COUNT(*) AS count, AVG(agg_value) AS avg_value FROM metric_data WHERE ts >= 1709251200000 GROUP BY source_name"
}
```

**Schema discovery:**[web:24]

```http
GET /atc/private/apmData/schema
```

Retorna metadados de tabelas e colunas utilizáveis nas queries.

---

## 3. SOA API - QUERIES COM SAVED QUERIES

### 3.1 Conceito de Saved Queries

O Teamcenter possui o serviço SOA de **Saved Query** (SavedQueryService ou similar) para executar consultas parametrizadas configuradas no BMIDE/cliente.[web:34][web:29]
Tipos comuns:

- Simple queries (por atributos)
- Referenced-by queries
- Classification queries
- Subclass queries

Saved queries podem ser chamadas via SOA e seus resultados usados em dashboards ou integrações.[web:34]

### 3.2 Estrutura SOA para Query Service

Um exemplo clássico de tutorial de SOA mostra como criar um serviço que retorna a lista de saved queries (TestGetSavedQueriesResponse).[web:29][web:32]

#### 3.2.1 Criar SOA service customizado no BMIDE (resumo)

Baseado na referência de “Teamcenter SOA Detail Steps for SOA Creation”:[web:29][web:32]

1. Criar uma **SOA Library** (ex.: `D4SoaTest`).[web:32]
2. Definir o structure type **TestObjectQuery** com campos:
    - `query` : `Teamcenter::ImanQuery`
    - `queryname` : `std::string`
    - `querydescription` : `std::string`.[web:29][web:32]
3. Definir o structure type **TestGetSavedQueriesResponse** com campos:
    - `queries` : `Vector<TestObjectQuery>`
    - `services` : `Teamcenter::Soa::Server::ServiceData`.[web:29][web:32]
4. Criar operation **testGetSavedQueries** na service `TestService`:
    - Return type: `TestGetSavedQueriesResponse`
    - Description: “SOA Operation for getting Query List”.[web:29][web:32]
5. Gerar código dos artefatos SOA pelo BMIDE e implementar o corpo em C++/Java conforme o template gerado.[web:32]

#### 3.2.2 Uso do SavedQueryService OOTB

A documentação e blogs mostram uso de `SavedQueryService` para executar queries existentes:[web:34]
Exemplo (Java, conceito):

```java
SavedQueryService queryService = SavedQueryService.getService(connection);

// Obter definição de uma saved query específica
SavedQueryService.GetSavedQueriesResponse resp = queryService.getSavedQueries();

// Executar uma query específica por nome ou tag
// (nome do método varia conforme versão da API)
```


---

## 4. ATUALIZAÇÃO DE ATRIBUTOS

### 4.1 Atualização via SOA – DataManagementService.setProperties

Vários exemplos oficiais e de blog usam **DataManagementService.setProperties** para atualizar propriedades de objetos Teamcenter.[web:28][web:31][web:33]

#### 4.1.1 Exemplo básico (Java)

```java
import com.teamcenter.services.strong.core.DataManagementService;
import com.teamcenter.services.strong.core._2008_06.DataManagement.VecStruct;
import com.teamcenter.soa.client.model.ModelObject;
import com.teamcenter.soa.client.model.ServiceData;

private static void setProperties(ModelObject[] modObjArr,
                                  HashMap<String, VecStruct> mapAttributes) {
    DataManagementService dmService =
        DataManagementService.getService(Session.getConnection());

    ServiceData data = dmService.setProperties(modObjArr, mapAttributes);
    if (data.sizeOfPartialErrors() > 0) {
        // tratar erros
    }
}
```

[web:28][web:31]

**Montagem do map de atributos:**[web:31]

```java
ModelObject[] targetObject = query.queryItems("000020");

String[] propertyNames = new String[] { "owning_group" };
VecStruct prop = new VecStruct();
prop.stringVec = propertyNames;

HashMap<String, VecStruct> objectPropMap = new HashMap<>();
objectPropMap.put("owning_group", prop);

DataManagementService dmService =
    DataManagementService.getService(Session.getConnection());
dmService.setProperties(targetObject, objectPropMap);
```


#### 4.1.2 Checkout / Checkin + setProperties

Para garantir consistência, usa-se **ReservationService.checkout** antes de alterar, e **checkin** depois.[web:28]

```java
// Checkout
ReservationService resServ = ReservationService.getService(connection);
ServiceData chkData = resServ.checkout(modObjArr, "", "");

// setProperties
DataManagementService dmService = DataManagementService.getService(connection);
ServiceData data = dmService.setProperties(modObjArr, mapAttributes);

// Checkin
ServiceData ciData = resServ.checkin(modObjArr, "", "");
```

[web:28]

---

### 4.2 Atualização via REST/OData (conceito)

A partir da exposição OData, é comum seguir o padrão RESTful:

**PATCH em um item específico:**

```http
PATCH /odata/Items('PART001')
Content-Type: application/json

{
  "object_desc": "Nova descrição",
  "status": "Released"
}
```

O lado servidor converte o PATCH em chamada a DataManagementService.setProperties (ou lógica equivalente).

---

## 5. PADRÕES PARA DASHBOARDS

### 5.1 Arquitetura recomendada

Camadas típicas para dashboards em cima de Teamcenter/REST:[web:24]

```text
Frontend (React/Vue)
  → API Gateway (Node.js/Python, Redis cache, validação)
    → Teamcenter REST/OData/SOA
      → Banco de dados Teamcenter
```

- Cache no gateway (Redis) para queries pesadas ou muito repetidas.
- Paginação agressiva e uso de `$select` para diminuir payload.
- Uso de saved queries ou views OData específicas para dashboards.


### 5.2 Exemplos de queries para dashboards

**Inventário de peças:**

```http
GET /odata/Items?
  $filter=type eq 'Part' and status eq 'Active'&
  $select=item_id,object_string,quantity,status,owning_user/name&
  $expand=owning_user&
  $orderby=quantity desc&
  $top=100
```

**Mudanças recentes (timeline):**

```http
GET /odata/Items?
  $filter=last_mod_date gt 2026-02-01T00:00:00Z&
  $select=item_id,object_string,last_mod_date,last_mod_user/name,change_type&
  $expand=last_mod_user&
  $orderby=last_mod_date desc&
  $top=200
```


---

## 6. MELHORES PRÁTICAS

### 6.1 Performance

- Usar `$select` sempre que possível.[web:27][web:30]
- Usar `$top` pequeno (por exemplo 50–200) e paginação incremental.
- Indexar colunas usadas em filtros (`status`, `creation_date`, `last_mod_date`, etc.) no banco TC.[web:24]
- Evitar `$expand` profundo em dashboards de alta frequência.


### 6.2 Segurança

- HTTPS obrigatório em produção.[web:24]
- Tokens de acesso com tempo de expiração curto.
- Rate limiting na camada de API gateway.[web:24]
- Parâmetros de filtros validados no backend (evitar SQL injection em endpoints de métrica/SQL).[web:24]


### 6.3 Confiabilidade

- Retry com exponential backoff para chamadas a Teamcenter.
- Logs detalhados por operação (request ID por chamada).
- Métricas de latência e taxa de erro em cada endpoint (Prometheus/Grafana).[web:24]
- Circuit breaker em caso de falha prolongada em Teamcenter.

---

## 7. TROUBLESHOOTING

### 7.1 Query não retorna dados

- Testar mesma saved query no Rich Client.
- Verificar permissões do usuário.
- Simplificar `$filter` até encontrar a condição problemática.[web:1][web:26]


### 7.2 setProperties não altera atributo

- Garantir que o item foi carregado com as propriedades corretas.
- Checar se o atributo é editável no estado atual (workflow, status).
- Conferir se os nomes das propriedades são os internos em TC (não o label).[web:28][web:31][web:33]


### 7.3 Erros em SOA custom

- Verificar se a operação foi gerada/deployada corretamente no BMIDE.
- Conferir o namespace da operação e tipos no código gerado.[web:29][web:32][web:34]

---

## 8. REFERÊNCIAS

- Postman Teamcenter OData items example.[web:26]
- Broadcom Team Center REST API (métricas).[web:24]
- OData API Framework (Teamcenter).[web:20]
- Blog: Teamcenter SOA Detail Steps for SOA Creation.[web:29][web:32]
- Blog: SOA setProperties / checkout / checkin.[web:28]
- Blog: SOA update object properties (TCComponent).[web:31]
- DataManagement interface docs (setTableProperties, etc.).[web:33]
- OData query options docs.[web:30]

---

**Última atualização:** Fevereiro 2026
**Versão:** 2.0
**Status:** Pronto para Produção

```

Se quiser, na próxima mensagem envio o arquivo 2 (`teamcenter-api-examples.md`) completo, depois o 3, 4 e 5.
<span style="display:none">[^1][^10][^11][^12][^13][^14][^15][^2][^3][^4][^5][^6][^7][^8][^9]</span>

<div align="center">⁂</div>

[^1]: https://www.postman.com/teamcenter-developers/teamcenter-api/request/d6ezpqn/items
[^2]: https://community.sw.siemens.com/s/question/0D5Vb00000auM4fKAE/are-there-any-guides-for-getting-started-with-the-rest-api
[^3]: https://techdocs.broadcom.com/br/pt_br/ca-enterprise-software/it-operations-management/dx-apm-saas/SaaS/api-reference/apm-rest-api/sql-rest-api/Team-Center-REST-API.html
[^4]: https://www.scribd.com/document/809525726/odata-api-framework
[^5]: https://learn.microsoft.com/th-th/sharepoint/dev/sp-add-ins/use-odata-query-operations-in-sharepoint-rest-requests
[^6]: https://teamcenter-open-gate.blogspot.com/2016/12/soa-service-client-setproperties.html
[^7]: http://teamcenterplm.blogspot.com/2013/02/teamcenter-soa-detail-steps-for-soa.html
[^8]: https://docs.mendix.com/refguide9/odata-query-options/
[^9]: http://another-bloodyblog.blogspot.com/2014/05/soa-update-object-properties.html
[^10]: https://www.scribd.com/document/886064211/Teamcenter-SOA-Detail-Steps-for-SOA-Creation
[^11]: https://techdocs.broadcom.com/us/en/ca-enterprise-software/it-operations-management/dx-apm-saas/SaaS/api-reference/apm-rest-api/sql-rest-api/Team-Center-REST-API.html
[^12]: https://support.industrysoftware.automation.siemens.com/docs/teamcenter/10.1/help/en_US/custom/services_reference/java/docs/strong/com/teamcenter/services/strong/core/_2009_10/DataManagement.html
[^13]: https://www.scribd.com/document/889029904/Teamcenter-SOA-Using-OOTB-SOA-Services
[^14]: https://www.youtube.com/watch?v=tuiUAXZJTMA
[^15]: https://www.scribd.com/document/723498255/set-property```

