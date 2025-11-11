# 🎨 Layout dos Novos Botões - APIs em Tempo Real

## 📱 Menu Principal (Header)

### Desktop e Mobile

```
┌─────────────────────────────────────────────────────────────┐
│                    MAPA HISTÓRICO DO RIO                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  🌤 Clima Agora  │  🏠 Início  │  👑 Família Imperial  │ ... │
│     (NOVO!)      │             │                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Ordem dos botões:**
1. 🌤 **Clima Agora** ← NOVO! (antes de Início)
2. 🏠 Início
3. 👑 Família Imperial
4. 📸 Memória
5. 🏛️ História do Rio de Janeiro
6. 📚 SALA DE AULA
7. 🖥️ Tela Cheia

---

## 🎯 Filtros Inteligentes (Sidebar)

```
┌──────────────────────────────────┐
│   🔍 Filtros Inteligentes        │
├──────────────────────────────────┤
│                                  │
│  1. 🌍 Todos                     │
│  2. 🚍 Transporte    ← NOVO!     │
│  3. 🎭 Eventos Agora ← NOVO!     │
│  4. 🏛️ Museus                    │
│  5. ⛪ Igrejas                   │
│  6. 👑 Palácios                  │
│  7. 🗿 Monumentos                │
│  8. 🎭 Cultura                   │
│  9. 📚 Bibliotecas               │
│ 10. 🏛️ Praças                    │
│ 11. 🛡️ Bunker                    │
│ 12. ⚖️ Direito                   │
│ 13. 🚶 Tour 360°                 │
│ 14. 🗺️ Legenda                   │
│                                  │
└──────────────────────────────────┘
```

---

## 🎬 Funcionalidades de Cada Botão

### 🌤 Clima Agora
**Localização:** Menu principal, antes do botão "Início"

**Função:**
- Exibe popup no mapa com clima atual do Centro Histórico
- Mostra temperatura, sensação térmica, umidade e vento
- Apresenta dicas personalizadas (ex: "Leve guarda-chuva!")

**API Usada:** OpenWeatherMap

**Status:** ✅ Implementado (requer configuração de API Key)

---

### 🚍 Transporte
**Localização:** Filtros Inteligentes, 2º lugar (logo após "Todos")

**Função:**
- Exibe marcadores de transporte público no mapa
- Mostra estações de VLT, Metrô e pontos de Barcas
- Indica proximidade aos locais históricos
- Exemplo: "Próximo VLT em 5 min para ir ao Mosteiro de São Bento"

**API Usada:** GTFS Rio (Dados Abertos)

**Pontos Exibidos:**
- 📍 Praça XV (VLT + Barcas)
- 📍 Cinelândia (Metrô + VLT)
- 📍 Carioca (Metrô + VLT)
- 📍 Uruguaiana (Metrô + VLT)

**Status:** ✅ Implementado (funciona com dados estáticos, pode ser configurado para tempo real)

---

### 🎭 Eventos Agora
**Localização:** Filtros Inteligentes, 3º lugar (após "Transporte")

**Função:**
- Mostra eventos culturais acontecendo AGORA ou em breve
- Exibe marcadores nos locais com eventos
- Informações de horário, descrição e local
- Exemplo: "Show no Circo Voador hoje às 20h"

**APIs Sugeridas:** 
- Eventbrite API
- Sympla API

**Eventos Exemplo:**
- 🎵 Show no Circo Voador (20h)
- 🎨 Exposição no CCBB (até 18h)
- 🎭 Ópera no Theatro Municipal (19h)

**Status:** ✅ Implementado (funciona com dados exemplo, pode ser configurado para dados reais)

---

## 💻 Código de Integração

### Arquivo: `js/api-tempo-real.js`

**Funções Principais:**

```javascript
// Clima
toggleClima()      // Ativa/desativa clima
mostrarClima()     // Busca dados da API
esconderClima()    // Remove do mapa

// Transporte
toggleTransporte()   // Ativa/desativa transporte
mostrarTransporte()  // Exibe pontos no mapa
esconderTransporte() // Remove do mapa

// Eventos
toggleEventos()      // Ativa/desativa eventos
mostrarEventos()     // Busca eventos
esconderEventos()    // Remove do mapa
```

---

## 🎨 Estilo Visual

### Marcadores no Mapa

**Transporte (🚍):**
- Ícone: `fa-bus`
- Cor: Azul (#2196F3)
- Fundo: Círculo branco com sombra

**Eventos (🎭):**
- Ícone: `fa-ticket-alt`
- Cor: Vermelho (#FF5722)
- Fundo: Círculo branco com sombra

**Clima (🌤):**
- Popup customizado
- Cores: Azul (#1976D2)
- Dicas com fundo amarelo claro

---

## 📊 Comparação: Antes e Depois

### ANTES
```
Menu:     Início | Família | Memória | História | Sala de Aula

Filtros:  Todos | Museus | Igrejas | Palácios | ...
```

### DEPOIS
```
Menu:     🌤 CLIMA | Início | Família | Memória | História | Sala de Aula

Filtros:  Todos | 🚍 TRANSPORTE | 🎭 EVENTOS | Museus | Igrejas | ...
```

---

## 📱 Responsividade

### Desktop
- Botões no header em linha horizontal
- Todos visíveis simultaneamente

### Mobile
- Menu hamburger
- Botões em lista vertical no dropdown
- Mesma ordem mantida

### Tablet
- Layout híbrido
- Adaptação automática

---

## ✅ Checklist de Implementação

- [x] Botão Clima Agora no menu principal (desktop)
- [x] Botão Clima Agora no menu mobile
- [x] Botão Transporte nos filtros (posição 2)
- [x] Botão Eventos nos filtros (posição 3)
- [x] Arquivo api-tempo-real.js criado
- [x] Funções JavaScript implementadas
- [x] Estilos CSS adicionados
- [x] Documentação completa (GUIA-APIS-TEMPO-REAL.md)
- [ ] Configurar API Key OpenWeatherMap
- [ ] Configurar API GTFS Rio (opcional)
- [ ] Configurar API Eventbrite/Sympla (opcional)

---

## 🚀 Como Testar

1. **Abra o arquivo `index.html` no navegador**

2. **Teste o botão "Clima Agora":**
   - Clique no botão no menu superior
   - Deve aparecer uma mensagem sobre configuração da API
   - (Configure a API Key para ver dados reais)

3. **Teste o botão "Transporte":**
   - Vá até a sidebar "Filtros Inteligentes"
   - Clique no 2º botão (🚍 Transporte)
   - Deve aparecer 4 marcadores azuis no mapa
   - Clique em cada marcador para ver informações

4. **Teste o botão "Eventos Agora":**
   - Clique no 3º botão (🎭 Eventos Agora)
   - Deve aparecer 3 marcadores vermelhos no mapa
   - Clique para ver detalhes dos eventos

---

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte: `GUIA-APIS-TEMPO-REAL.md`
- Email: carlospiquet.projetos@gmail.com

---

**Desenvolvido por:** Carlos Antonio de Oliveira Piquet  
**CNPJ:** 27.658.099/0001-70  
**Data:** Novembro 2024
