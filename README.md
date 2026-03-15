# 🛍️ Catálogo Interativo Mobile

Aplicativo mobile responsivo desenvolvido com **React Native + Expo** para listagem de produtos por categoria, com navegação e consumo de API REST real.

---

## 📋 Funcionalidades

- ✅ **Tela de Login** com validação de campos (e-mail e senha)
- ✅ **Listagem de Produtos** organizada por abas: Masculino e Feminino
- ✅ **Filtros por Subcategoria** via chips horizontais rolantes
- ✅ **Tela de Detalhes** com imagens, preço, desconto, avaliações e informações
- ✅ **Logout** com confirmação e limpeza de sessão
- ✅ **Tratamento de erros** e estados de carregamento
- ✅ **Redux Toolkit** para gerenciamento de estado de autenticação

---

## 🏗️ Estrutura do Projeto

```
CatalogoApp/
├── App.js                        # Entry point — Provider + Navigator
├── app.json                      # Configuração Expo
├── babel.config.js
├── package.json
└── src/
    ├── navigation/
    │   └── AppNavigator.js       # Navegação condicional: Login ↔ App
    ├── screens/
    │   ├── LoginScreen.js        # Tela de login com validação
    │   ├── ProductListScreen.js  # Listagem com abas e chips
    │   └── ProductDetailScreen.js# Detalhes do produto
    ├── components/
    │   └── ProductCard.js        # Card reutilizável de produto
    ├── services/
    │   └── api.js                # Configuração Axios + funções de API
    └── store/
        ├── index.js              # Configuração do Redux store
        └── authSlice.js          # Slice de autenticação
```

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go no celular (iOS ou Android)

### Instalação

```bash
# Clonar o repositório
git clone <url-do-projeto>
cd CatalogoApp

# Instalar dependências
npm install

# Iniciar o projeto
npx expo start
```

Escaneie o QR Code com o app **Expo Go** para rodar no seu celular.

---

## 📡 API Utilizada

**DummyJSON** — https://dummyjson.com

| Endpoint | Uso |
|---|---|
| `/products/category/{categoria}` | Lista produtos por categoria |
| `/products/{id}` | Detalhes de um produto específico |

### Categorias

**Masculinas:**
- `mens-shirts` — Camisas
- `mens-shoes` — Calçados
- `mens-watches` — Relógios

**Femininas:**
- `womens-bags` — Bolsas
- `womens-dresses` — Vestidos
- `womens-jewellery` — Joias
- `womens-shoes` — Calçados
- `womens-watches` — Relógios

---

## 🧰 Tecnologias

| Tecnologia | Uso |
|---|---|
| React Native | Framework mobile |
| Expo | Ambiente de desenvolvimento |
| Axios | Requisições HTTP |
| Redux Toolkit | Gerenciamento de estado (auth) |
| React Navigation | Navegação entre telas |

---

## 🎨 Design

- Paleta escura (dark theme): `#1a1a2e`, `#16213e`, `#0f3460`
- Cor de destaque: `#e94560` (vermelho coral)
- Tipografia clara com hierarquia visual definida
- Badges de desconto, avaliações e estoque nos cards

---

## 🔄 Fluxo de Navegação

```
[LoginScreen]
     │ (login válido)
     ▼
[ProductListScreen]
   │ Tab: Masculino/Feminino
   │ Chips: Subcategorias
     │ (clique no produto)
     ▼
[ProductDetailScreen]
     │ (botão Voltar)
     └── [ProductListScreen]

[Logout] ──► [LoginScreen]
```

---

## 📐 Boas Práticas Aplicadas

### Separação de responsabilidades
- `services/api.js` — Lógica de requisição isolada
- `store/authSlice.js` — Estado global separado da UI
- `components/ProductCard.js` — Componente reutilizável
- `screens/` — Apenas renderização e coordenação

### Tratamento de estados
```js
// Sempre três estados na listagem:
if (loading) return <ActivityIndicator />;
if (error)   return <ErrorView onRetry={loadProducts} />;
return <FlatList data={products} />;
```

### Validação de formulário
- Campo vazio
- Formato de e-mail (`regex`)
- Tamanho mínimo de senha (6 caracteres)
- Feedback visual de erro por campo

### Performance
- `FlatList` com `numColumns={2}` para grid de produtos
- `useFocusEffect` para recarregar ao voltar de tela
- `keyExtractor` com ID único dos produtos

---

## 💡 Respostas às Questões Norteadoras

**Desafios do consumo de API:**
Tratar estados intermediários (loading, erro, dados vazios) e garantir que a UI nunca fique travada esperando uma resposta que pode nunca chegar. Solução: `try/catch` com `finally` para sempre resetar o `loading`.

**Navegação intuitiva:**
Hierarquia clara: Login → Lista (com tabs e chips) → Detalhe. O usuário sempre sabe onde está. O header nativo do React Navigation facilita o "voltar".

**Tratamento de erros:**
Cada requisição tem bloco `try/catch`, com mensagem amigável e botão de retry. O usuário nunca vê a tela em branco sem explicação.

**Boas práticas em React Native:**
`SafeAreaView` para notch, `KeyboardAvoidingView` no login, `FlatList` no lugar de `ScrollView+map`, separação entre lógica e apresentação.

**Separação de responsabilidades:**
- Dados: `services/api.js`
- Estado global: `store/`
- Estilo: `StyleSheet` isolado por arquivo
- Renderização: `screens/` e `components/`
