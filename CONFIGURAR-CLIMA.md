# 🌤️ COMO CONFIGURAR A API DE CLIMA E HORA

## ✅ **FUNCIONA AGORA MESMO (sem configurar)**

O display de clima **JÁ FUNCIONA** no modo demonstração:
- ✅ Relógio em tempo real
- ✅ Temperatura simulada (entre 22°C e 32°C)

**Para ver temperatura REAL do Rio de Janeiro**, siga os passos abaixo.

---

## 🔑 OBTER CHAVE DA API (5 minutos - GRÁTIS)

### Passo 1: Criar Conta na WeatherAPI

1. **Acesse:** https://www.weatherapi.com/
2. Clique em **"Sign Up Free"** (canto superior direito)
3. Preencha o formulário:
   - Nome
   - Email
   - Senha (mínimo 8 caracteres)
   - Marque "I agree to terms"
4. Clique em **"Sign Up"**
5. Confirme seu email (verifique a caixa de entrada)

---

### Passo 2: Copiar sua API Key

1. **Faça login:** https://www.weatherapi.com/login.aspx
2. Você será redirecionado para o **Dashboard**
3. Procure a seção **"Your API Key"**
4. Verá algo como:
   ```
   API Key: a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
   ```
5. **COPIE** essa chave (clique no botão de copiar)

---

### Passo 3: Colar no Código

1. Abra o arquivo: **`js/api-tempo-real.js`**
2. Procure a **linha 47** que está assim:
   ```javascript
   const WEATHER_API_KEY = 'SUA_CHAVE_WEATHERAPI';
   ```
3. Substitua por (cole sua chave):
   ```javascript
   const WEATHER_API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
   ```
4. **Salve o arquivo** (Ctrl + S)

---

### Passo 4: Testar

1. Abra (ou recarregue) o arquivo **`index.html`** no navegador
2. Aguarde 3-5 segundos
3. ✅ No canto superior do mapa, você verá:
   ```
   🕐 21:30:45  🌡️ 28°C
   ```
4. Passe o mouse sobre a temperatura para ver mais detalhes:
   - Condição do tempo (ex: "Céu limpo")
   - Sensação térmica
   - Velocidade do vento
   - Umidade

---

## 📊 O QUE VOCÊ VAI VER

### Antes (Demo):
```
🕐 21:30:45  🌡️ 26°C (demo)
```

### Depois (Real):
```
🕐 21:30:45  🌡️ 28°C
```
*(passe o mouse para ver: "Céu limpo - Sensação: 30°C")*

---

## ❓ PERGUNTAS FREQUENTES

### 1. A API é gratuita?
✅ **SIM!** O plano gratuito oferece:
- 1.000.000 de chamadas por mês
- Atualização a cada 5 minutos
- Sem custo, sem cartão de crédito

### 2. Preciso renovar?
❌ **NÃO!** A chave é permanente e gratuita.

### 3. A hora é do Rio de Janeiro?
✅ **SIM!** A WeatherAPI retorna a hora local do Rio automaticamente.

### 4. Funciona offline?
⚠️ **NÃO**, mas se a internet cair:
- O relógio continua funcionando (usa hora do sistema)
- A temperatura fica congelada no último valor

### 5. Posso usar OpenWeatherMap em vez de WeatherAPI?
✅ **SIM**, mas WeatherAPI é melhor porque:
- Retorna hora local (OpenWeatherMap não retorna)
- Interface mais simples
- Limite maior no plano grátis

---

## 🔍 TROUBLESHOOTING (Resolver Problemas)

### Problema: "Temperatura continua mostrando (demo)"

**Possíveis causas:**

1. **Não colou a chave corretamente**
   - ✅ Verifique se removeu as aspas `'SUA_CHAVE_WEATHERAPI'`
   - ✅ Certifique-se de que não tem espaços antes/depois
   
2. **Não salvou o arquivo**
   - ✅ Salve `api-tempo-real.js` (Ctrl + S)
   - ✅ Recarregue a página (Ctrl + F5)

3. **Chave incorreta**
   - ✅ Verifique se copiou a chave completa
   - ✅ Não deve ter quebras de linha

---

### Problema: "Nada aparece no display"

**Solução:**

1. Abra o Console do navegador (F12)
2. Procure por erros em vermelho
3. Se aparecer:
   ```
   Failed to fetch
   ```
   - ✅ Verifique sua conexão com a internet
   - ✅ Aguarde alguns segundos e recarregue

---

## 📍 ONDE ESTÁ O DISPLAY?

O display de clima e hora fica no **header** (cabeçalho) do mapa:

```
┌──────────────────────────────────────────────────────┐
│  MAPA HISTÓRICO DO RIO                               │
│                                                      │
│  🕐 21:30:45  🌡️ 28°C  │ Início │ Família │ ...   │
│  └─ AQUI! ─┘                                         │
└──────────────────────────────────────────────────────┘
```

---

## 🎨 PERSONALIZAÇÃO (Avançado)

### Mudar frequência de atualização

No arquivo `api-tempo-real.js`, **linha 58**:

```javascript
// Atualiza a cada 5 minutos (padrão)
setInterval(atualizarClimaEHora, 5 * 60 * 1000);

// Para atualizar a cada 10 minutos (economia de chamadas):
setInterval(atualizarClimaEHora, 10 * 60 * 1000);

// Para atualizar a cada 2 minutos (mais atualizações):
setInterval(atualizarClimaEHora, 2 * 60 * 1000);
```

---

## 📞 SUPORTE

**Desenvolvedor:** Carlos Antonio de Oliveira Piquet  
**Email:** carlospiquet.projetos@gmail.com  
**CNPJ:** 27.658.099/0001-70

---

## 🎯 RESUMO RÁPIDO

```
1. Acesse: https://www.weatherapi.com/
2. Crie conta grátis
3. Copie sua API Key
4. Cole em: js/api-tempo-real.js (linha 47)
5. Salve e recarregue a página
6. ✅ Pronto!
```

---

**Última atualização:** Novembro 2024  
**© 2024 - Todos os direitos reservados**
