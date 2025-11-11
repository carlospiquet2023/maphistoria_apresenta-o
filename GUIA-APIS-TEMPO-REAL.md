# 🌐 Guia de APIs em Tempo Real

## 📋 Visão Geral

Este guia explica como configurar e utilizar as integrações de APIs públicas que enriquecem o Mapa Histórico do Rio de Janeiro com informações em tempo real.

---

## 🌤 1. OpenWeatherMap (Clima em Tempo Real)

### O que faz
Exibe informações climáticas atualizadas do Centro Histórico do Rio de Janeiro, ajudando visitantes a se prepararem adequadamente para o passeio.

### Impacto na Experiência
- **Temperatura atual** e sensação térmica
- **Condições do tempo** (sol, chuva, nublado, etc.)
- **Umidade e vento**
- **Dicas personalizadas** baseadas no clima (ex: "Leve guarda-chuva!")

### Como Configurar

1. **Obtenha sua chave de API gratuita:**
   - Acesse: https://openweathermap.org/api
   - Crie uma conta gratuita
   - Gere uma API Key na seção "API Keys"

2. **Configure no código:**
   - Abra o arquivo `js/api-tempo-real.js`
   - Localize a linha 48:
   ```javascript
   const apiKey = 'SUA_API_KEY_OPENWEATHERMAP';
   ```
   - Substitua `'SUA_API_KEY_OPENWEATHERMAP'` pela sua chave

3. **Teste:**
   - Abra o mapa no navegador
   - Clique no botão **"Clima Agora"** no menu superior
   - Verifique se as informações aparecem no popup

### Exemplo de Uso
```javascript
// A API retorna dados como:
{
  "main": {
    "temp": 28.5,
    "feels_like": 30.2,
    "humidity": 75
  },
  "weather": [{
    "description": "poucas nuvens"
  }],
  "wind": {
    "speed": 3.5
  }
}
```

---

## 🚍 2. GTFS Rio (Transporte Público em Tempo Real)

### O que faz
Mostra pontos de transporte público próximos aos locais históricos, facilitando o deslocamento dos visitantes.

### Impacto na Experiência
- **Localização de estações** de VLT, Metrô e Barcas
- **Pontos de ônibus** estratégicos
- **Informações de acesso** aos principais locais
- **Estimativa de proximidade** (quando API configurada)

### Como Configurar

1. **Acesse os dados públicos:**
   - Portal Data.Rio: https://www.data.rio/
   - Documentação GTFS Rio: https://www.data.rio/datasets/gtfs

2. **Implementação atual:**
   - O sistema já exibe **4 pontos principais**:
     - Praça XV (VLT + Barcas)
     - Cinelândia (Metrô + VLT)
     - Carioca (Metrô + VLT)
     - Uruguaiana (Metrô + VLT)

3. **Para dados em tempo real (avançado):**
   - Configure integração com API GTFS Realtime
   - Edite a função `mostrarTransporte()` em `js/api-tempo-real.js`
   - Adicione chamadas à API para obter posições de veículos

### Como Usar
- Clique no filtro **"Transporte"** após o botão "Todos"
- Marcadores azuis 🚍 aparecerão no mapa
- Clique em cada marcador para ver detalhes

---

## 🎭 3. Eventbrite/Sympla (Eventos Culturais)

### O que faz
Exibe eventos culturais acontecendo AGORA ou em breve nos locais históricos do Rio.

### Impacto na Experiência
- **Shows e apresentações** em tempo real
- **Exposições** nos museus e centros culturais
- **Teatro e ópera** no Theatro Municipal
- **Eventos especiais** no CCBB, Circo Voador, etc.

### Como Configurar

#### Opção 1: Eventbrite API

1. **Obtenha chave de API:**
   - Acesse: https://www.eventbrite.com.br/platform/api
   - Crie uma conta de desenvolvedor
   - Gere um Token de acesso

2. **Configure no código:**
   ```javascript
   // Em js/api-tempo-real.js, função mostrarEventos()
   const eventbriteToken = 'SUA_CHAVE_EVENTBRITE';
   const response = await fetch(
     `https://www.eventbriteapi.com/v3/events/search/?location.address=Rio de Janeiro, Centro&token=${eventbriteToken}`
   );
   ```

#### Opção 2: Sympla API

1. **Documentação:** https://developers.sympla.com.br/
2. **Processo similar** ao Eventbrite

### Implementação Atual
- Exibe **3 eventos exemplo** fictícios:
  - Show no Circo Voador
  - Exposição no CCBB
  - Apresentação no Theatro Municipal

### Como Usar
- Clique no filtro **"Eventos Agora"** após o botão "Transporte"
- Marcadores vermelhos 🎭 aparecerão no mapa
- Clique para ver detalhes do evento

---

## 🎯 Localização dos Botões

### Menu Principal (Desktop e Mobile)
- **🌤 Clima Agora** → Antes do botão "Início"

### Filtros Inteligentes (Sidebar)
1. 🌍 Todos
2. 🚍 **Transporte** (NOVO)
3. 🎭 **Eventos Agora** (NOVO)
4. 🏛️ Museus
5. ⛪ Igrejas
6. ... (demais categorias)

---

## 💡 Dicas de Uso

### Para Desenvolvedores

1. **Teste sem API Keys primeiro:**
   - O sistema funciona com dados fictícios/exemplo
   - Útil para desenvolvimento e demonstração

2. **Rate Limits:**
   - OpenWeatherMap gratuito: 60 chamadas/minuto
   - Implemente cache para evitar excesso de requisições

3. **Tratamento de Erros:**
   - Todas as funções têm try/catch
   - Mensagens informativas para o usuário

### Para Usuários Finais

1. **Clima Agora:**
   - Clique antes de sair para o passeio
   - Veja dicas personalizadas

2. **Transporte:**
   - Use para planejar sua rota
   - Combine VLT + Metrô para mais mobilidade

3. **Eventos:**
   - Descubra atividades culturais próximas
   - Planeje visitas combinadas

---

## 🔧 Solução de Problemas

### "API Key inválida"
- Verifique se copiou a chave corretamente
- Confirme que a chave está ativa no painel do provedor

### "Dados não aparecem"
- Abra o Console do navegador (F12)
- Verifique erros de CORS ou rede
- Confirme que o arquivo `api-tempo-real.js` está carregado

### "Botões não funcionam"
- Limpe o cache do navegador
- Recarregue a página (Ctrl+F5)
- Verifique se todos os scripts estão carregados

---

## 📞 Suporte

**Desenvolvedor:** Carlos Antonio de Oliveira Piquet  
**Email:** carlospiquet.projetos@gmail.com  
**CNPJ:** 27.658.099/0001-70

---

## 📄 Licença

© 2024 - Todos os direitos reservados.  
Uso não autorizado é expressamente proibido.

---

## 🎉 Próximas Melhorias

- [ ] Integração com API de trânsito em tempo real
- [ ] Notificações push para eventos próximos
- [ ] Previsão do tempo para os próximos dias
- [ ] Rotas otimizadas entre locais históricos
- [ ] Integração com Uber/99 para transporte direto
