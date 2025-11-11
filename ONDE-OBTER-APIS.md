# 🔑 ONDE OBTER AS CHAVES DAS APIS - GUIA RÁPIDO

## ⚡ Guia Passo-a-Passo Simplificado

---

## 🌤 1. API DE CLIMA - OpenWeatherMap (GRÁTIS!)

### 🎯 O que faz:
Mostra o clima em tempo real no Centro Histórico do Rio:
- Temperatura atual: "28°C"
- Sensação térmica: "30°C"  
- Condição: "Sol com poucas nuvens"
- Dicas: "Dia perfeito para conhecer o Centro Histórico!"

### 📍 COMO OBTER (5 minutos):

#### Passo 1: Criar Conta
```
🌐 Acesse: https://openweathermap.org/api
```

1. Clique em **"Sign Up"** (Criar Conta)
2. Preencha:
   - Nome
   - Email
   - Senha
   - Marque "Concordo com os termos"
3. Clique em **"Create Account"**
4. Confirme seu email (verifique a caixa de entrada)

#### Passo 2: Pegar a Chave de API
```
🔐 Acesse: https://home.openweathermap.org/api_keys
```

1. Faça login
2. Você verá uma seção **"API Keys"**
3. Haverá uma chave padrão já criada (algo como: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)
4. **COPIE essa chave!**

#### Passo 3: Colar no Código
```
📂 Abra: js/api-tempo-real.js
📍 Linha 48
```

**ANTES:**
```javascript
const apiKey = 'SUA_API_KEY_OPENWEATHERMAP';
```

**DEPOIS:**
```javascript
const apiKey = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6'; // Cole sua chave aqui
```

#### ✅ Pronto! Teste:
1. Abra `index.html` no navegador
2. Clique em **"🌤 Clima Agora"** (menu superior)
3. Deve aparecer o clima real do Rio!

---

## 🚍 2. API DE TRANSPORTE - GTFS Rio (JÁ FUNCIONA!)

### 🎯 O que faz:
Mostra pontos de transporte próximos aos locais históricos:
- "Praça XV - VLT + Barcas"
- "Cinelândia - Metrô + VLT"
- "Próximo VLT em 5 min para ir ao Mosteiro de São Bento"

### ✅ **JÁ ESTÁ FUNCIONANDO!**

Não precisa fazer nada! O botão **"🚍 Transporte"** já funciona com 4 pontos mapeados.

#### 🔍 Como usar:
1. Abra `index.html`
2. Na sidebar, clique em **"🚍 Transporte"** (2º botão dos filtros)
3. Veja os marcadores azuis aparecerem no mapa
4. Clique nos marcadores para ver detalhes

#### 💡 Para dados em TEMPO REAL (avançado/opcional):
```
🌐 Portal de Dados Abertos do Rio: https://www.data.rio/
📊 Datasets GTFS: https://www.data.rio/datasets/gtfs
```

Você pode baixar os dados GTFS e integrar com a API para mostrar:
- Localização de ônibus em tempo real
- Tempo de chegada estimado
- Rotas otimizadas

---

## 🎭 3. API DE EVENTOS - Eventbrite/Sympla (JÁ FUNCIONA!)

### 🎯 O que faz:
Mostra eventos culturais acontecendo AGORA nos locais históricos:
- "🎵 Show no Circo Voador hoje às 20h"
- "🎨 Exposição no CCBB até 18h"
- "🎭 Ópera no Theatro Municipal hoje às 19h"

### ✅ **JÁ ESTÁ FUNCIONANDO!**

O botão **"🎭 Eventos Agora"** já funciona com eventos de exemplo!

#### 🔍 Como usar:
1. Abra `index.html`
2. Na sidebar, clique em **"🎭 Eventos Agora"** (3º botão dos filtros)
3. Veja os marcadores vermelhos 🎭 aparecerem no mapa
4. Clique nos marcadores para ver detalhes do evento

#### 💡 Para eventos REAIS (avançado/opcional):

**Opção A - Eventbrite:**
```
🌐 API Eventbrite: https://www.eventbrite.com.br/platform/api
```

1. Crie conta no Eventbrite
2. Acesse o Portal de Desenvolvedores
3. Crie um App e gere um Token
4. Use a API para buscar eventos no Rio:
```javascript
https://www.eventbriteapi.com/v3/events/search/?location.address=Rio de Janeiro&token=SEU_TOKEN
```

**Opção B - Sympla:**
```
🌐 Developers Sympla: https://developers.sympla.com.br/
```

1. Crie conta corporativa
2. Solicite acesso à API
3. Use endpoints para buscar eventos

---

## 📊 RESUMO VISUAL - O QUE FUNCIONA AGORA

```
┌─────────────────────────────────────────────────────────────┐
│  FUNCIONALIDADE          STATUS        PRECISA CONFIGURAR?  │
├─────────────────────────────────────────────────────────────┤
│  🌤 Clima Agora          ⚠️ Precisa    ✅ Sim (5 min)      │
│  🚍 Transporte           ✅ Funciona   ❌ Não               │
│  🎭 Eventos Agora        ✅ Funciona   ❌ Não               │
└─────────────────────────────────────────────────────────────┘
```

### ✅ O que JÁ funciona SEM configurar:
- ✅ **Transporte**: Mostra 4 pontos principais (VLT, Metrô, Barcas)
- ✅ **Eventos**: Mostra 3 eventos culturais de exemplo

### ⚠️ O que precisa configurar:
- ⚠️ **Clima**: Precisa de API Key da OpenWeatherMap (grátis, 5 minutos)

---

## 🎯 LOCALIZAÇÃO DOS BOTÕES NO MAPA

### Menu Superior (Header):
```
┌──────────────────────────────────────────────────────────┐
│  🌤 Clima Agora │ 🏠 Início │ 👑 Família │ 📸 Memória   │
│     (NOVO!)                                               │
└──────────────────────────────────────────────────────────┘
```

### Filtros Inteligentes (Sidebar):
```
┌────────────────────────────┐
│  Filtros Inteligentes      │
├────────────────────────────┤
│  1. 🌍 Todos               │
│  2. 🚍 Transporte (NOVO!)  │ ← Clique aqui
│  3. 🎭 Eventos Agora (NOVO!)│ ← Clique aqui  
│  4. 🏛️ Museus              │
│  5. ⛪ Igrejas             │
│  ... (demais categorias)   │
└────────────────────────────┘
```

---

## 🚀 TESTE AGORA - PASSO A PASSO

### Teste 1: Transporte (JÁ FUNCIONA!)
```
1. Abra index.html no navegador
2. Procure a sidebar à esquerda
3. Encontre "Filtros Inteligentes"
4. Clique no botão "🚍 Transporte" (2º botão)
5. ✅ Devem aparecer 4 marcadores AZUIS no mapa
6. Clique em cada marcador para ver detalhes
```

### Teste 2: Eventos (JÁ FUNCIONA!)
```
1. Ainda na sidebar "Filtros Inteligentes"
2. Clique no botão "🎭 Eventos Agora" (3º botão)
3. ✅ Devem aparecer 3 marcadores VERMELHOS no mapa
4. Clique para ver: Circo Voador, CCBB, Theatro Municipal
```

### Teste 3: Clima (Precisa configurar primeiro)
```
1. Configure a API Key da OpenWeatherMap (veja acima)
2. No menu superior, clique em "🌤 Clima Agora"
3. ✅ Deve aparecer um popup com temperatura, umidade, etc.
```

---

## ❓ PROBLEMAS COMUNS

### Problema: "Clima não aparece"
**Solução:**
1. Você configurou a API Key?
2. Abra o Console do navegador (F12)
3. Procure por erros vermelhos
4. Verifique se colou a chave corretamente em `js/api-tempo-real.js` linha 48

### Problema: "Transporte/Eventos não aparecem"
**Solução:**
1. Verifique se o arquivo `js/api-tempo-real.js` está carregado
2. Abra o Console (F12) e veja se há erros
3. Certifique-se de que está clicando nos botões corretos na sidebar

### Problema: "Botões não estão aparecendo"
**Solução:**
1. Limpe o cache do navegador (Ctrl + Shift + Delete)
2. Recarregue a página (Ctrl + F5)
3. Verifique se todos os arquivos estão na pasta correta

---

## 📁 ESTRUTURA DOS ARQUIVOS

```
mapa_historia_rj_atual-master/
│
├── index.html                      ← Página principal (BOTÕES AQUI)
│
├── js/
│   ├── script.js                   ← Lógica principal
│   └── api-tempo-real.js          ← APIS (Configure linha 48!)
│
├── GUIA-APIS-TEMPO-REAL.md        ← Documentação completa
├── LAYOUT-NOVOS-BOTOES.md         ← Layout visual
└── ONDE-OBTER-APIS.md             ← Este arquivo
```

---

## 📞 AJUDA E SUPORTE

**Email:** carlospiquet.projetos@gmail.com  
**CNPJ:** 27.658.099/0001-70

---

## 🎉 RESUMO FINAL

### ✅ O que você TEM que fazer:
1. **CLIMA**: Pegar API Key da OpenWeatherMap (5 min)
   - Site: https://openweathermap.org/api
   - Colar em: `js/api-tempo-real.js` linha 48

### ✅ O que NÃO precisa fazer:
2. **TRANSPORTE**: Já funciona! Só clicar no botão
3. **EVENTOS**: Já funciona! Só clicar no botão

---

**Desenvolvido em:** Novembro 2024  
**© 2024 - Todos os direitos reservados**
