# 📋 GUIA RÁPIDO DE MANUTENÇÃO
## Mapa Histórico do Rio de Janeiro

---

## ✅ O QUE FOI FEITO (Refatoração Concluída)

### 🗑️ Arquivos Removidos (Código Morto)
- `css/premium-features.css`
- `js/premium-features.js` 
- `css/imperial-cursor.css`

**Resultado:** -1,200 linhas de código não utilizado removidas

---

### 🔧 Funções Consolidadas (Eliminação de Duplicação)

#### ❌ REMOVIDAS (duplicadas):
```javascript
loadA11yState()        → Use: loadAccessibilityState()
saveA11yState()        → Use: saveAccessibilityState()
applyA11yState()       → Use: applyAccessibilityState()
setFontScale() [local] → Use: setFontScale() [global]
```

#### ✅ MANTIDAS (únicas e otimizadas):
```javascript
loadAccessibilityState()
saveAccessibilityState()
applyAccessibilityState()
setFontScale() [versão completa]
```

---

## 📁 ESTRUTURA ATUAL DO PROJETO

```
prototipo_mapahistorico-main/
├── index.html                          # Página principal
├── manifest.json                        # Configuração PWA
├── service-worker.js                    # Service Worker para offline
├── REFATORACAO.md                       # 📝 Documentação completa da refatoração
├── GUIA-MANUTENCAO.md                  # 📋 Este arquivo
│
├── css/                                 # 🎨 Estilos (6 arquivos)
│   ├── style.css                       # ⭐ Estilos principais (5,339 linhas)
│   ├── galeria-auto-scroll.css         # Galeria com scroll automático
│   ├── galeria-memoria.css             # Galeria de memórias
│   ├── popup-styles.css                # Estilos de popups
│   ├── mobile-responsive.css           # Responsividade mobile
│   ├── desktop-optimized.css           # Otimizações desktop
│   └── pergaminho-acessibilidade.css   # Painel de acessibilidade
│
├── js/                                  # 💻 Scripts (2 arquivos)
│   └── script.js                       # ⭐ Lógica principal (~4,289 linhas)
│
├── html/                                # 📄 Páginas secundárias
│   ├── cart.html
│   ├── eventos.html
│   ├── galeria-memoria.html
│   ├── legal.html
│   ├── login.html
│   ├── real.html
│   └── saladeaula.html
│
├── subtitles/                           # 📝 Legendas de vídeo
│   ├── pt-br.vtt
│   └── descriptions-pt-br.vtt
│
└── docs/                                # 📚 Documentação
    └── doc/
        ├── DOCUMENTACAO.md
        ├── GUIA-TOUR-360.md
        ├── LICENCA-PROPRIETARIA.md
        └── ...
```

---

## 🛠️ COMO ADICIONAR NOVAS FUNCIONALIDADES

### 1️⃣ Gerenciar Configurações de Acessibilidade

```javascript
// ✅ CORRETO - Ler configurações
const estado = loadAccessibilityState();
console.log(estado.fontScale); // 1.0, 1.1, 1.2, etc.

// ✅ CORRETO - Salvar configurações
const novoEstado = loadAccessibilityState();
novoEstado.highContrast = true;
saveAccessibilityState(novoEstado);

// ❌ ERRADO - Não use mais estas funções (foram removidas)
const estado = loadA11yState();  // ❌ NÃO EXISTE MAIS
saveA11yState(estado);            // ❌ NÃO EXISTE MAIS
```

### 2️⃣ Ajustar Tamanho da Fonte

```javascript
// ✅ CORRETO - Usar função global
setFontScale(1.2); // Aumenta fonte para 120%

// A função já gerencia:
// - Salvar no localStorage
// - Atualizar UI dos botões
// - Aplicar no document.documentElement
// - Desabilitar botões nos limites (0.8 - 1.3)
```

### 3️⃣ Debug em Desenvolvimento

```javascript
// ✅ CORRETO - Para erros críticos
try {
    // código que pode falhar
} catch (error) {
    console.error('Erro crítico:', error);
}

// ⚠️ EVITAR - Logs de debug em produção
console.log('Debug info'); // Remover antes de publicar

// 💡 DICA: Use um flag de desenvolvimento
const DEV_MODE = false; // mudar para true durante desenvolvimento
if (DEV_MODE) console.log('Debug info');
```

---

## 📊 PRINCIPAIS MÓDULOS DO SISTEMA

### 🎬 Módulo de Vídeo Intro
**Arquivo:** `js/script.js` (linhas ~44-240)
**Função Principal:** `initVideoIntro()`

**Responsabilidades:**
- Reprodução do vídeo de introdução
- Controle de som (especialmente em mobile)
- Legendas customizadas
- Detecção de mobile vs desktop

### ♿ Módulo de Acessibilidade
**Arquivo:** `js/script.js` (linhas ~340-936)
**Função Principal:** `initAccessibility()`

**Recursos:**
- Alto contraste
- Fonte para dislexia
- Redução de movimento
- Ajuste de tamanho de fonte (80% - 150%)
- Leitor de tela
- Leitura automática

**Funções-chave:**
```javascript
loadAccessibilityState()    // Carregar preferências
saveAccessibilityState()    // Salvar preferências
applyAccessibilityState()   // Aplicar configurações
setFontScale(scale)         // Ajustar fonte
toggleScreenReader(active)  // Leitor de tela
```

### 🗺️ Módulo de Mapa
**Arquivo:** `js/script.js` (linhas ~1,679-2,100)
**Função Principal:** `initMap()`

**Recursos:**
- Mapa interativo com Leaflet.js
- Marcadores de pontos históricos
- Popups com informações
- Filtros por categoria
- Busca de locais

### 🖼️ Módulo de Galeria
**Arquivo:** `js/script.js` (linhas ~1,874-2,023)
**Funções Principais:**
- `gerarGaleriaImagens()`
- `abrirImagemGaleria()`
- `navegarGaleria()`

---

## 🚨 PROBLEMAS COMUNS E SOLUÇÕES

### ❓ Configurações de acessibilidade não salvam

**Problema:** localStorage bloqueado ou desabilitado

**Solução:**
```javascript
// As funções já têm tratamento de erro
try {
    localStorage.setItem('test', 'test');
    localStorage.removeItem('test');
} catch (e) {
    console.warn('localStorage não disponível');
    // Usar fallback (variáveis em memória)
}
```

### ❓ Vídeo não toca em mobile

**Problema:** Políticas de autoplay dos navegadores

**Solução:**
- Vídeo sempre inicia mudo em mobile
- Som só ativa após interação do usuário
- Código já implementa isso em `initVideoIntro()`

### ❓ Mapa não carrega

**Problemas possíveis:**
1. Leaflet.js não carregou
2. Container do mapa com altura 0
3. Coordenadas inválidas

**Debug:**
```javascript
// Verificar se Leaflet carregou
console.log(typeof L); // Deve retornar 'object'

// Verificar tamanho do container
const mapEl = document.getElementById('map');
console.log(mapEl.offsetHeight); // Deve ser > 0
```

---

## 📝 CHECKLIST ANTES DE PUBLICAR

### ✅ Código
- [ ] Remover todos console.log() de debug
- [ ] Verificar se não há funções duplicadas
- [ ] Comentários explicativos em código complexo
- [ ] Nomes de variáveis descritivos

### ✅ Performance
- [ ] Imagens otimizadas
- [ ] CSS minificado (considerar)
- [ ] JavaScript minificado (considerar)
- [ ] Service Worker atualizado

### ✅ Acessibilidade
- [ ] Todas as imagens têm alt text
- [ ] Botões têm aria-label apropriados
- [ ] Contraste de cores adequado
- [ ] Navegação por teclado funciona

### ✅ Testes
- [ ] Testar em Chrome, Firefox, Safari
- [ ] Testar em mobile (iOS e Android)
- [ ] Testar todas funcionalidades de acessibilidade
- [ ] Testar modo offline (PWA)

---

## 🔄 PRÓXIMAS MELHORIAS SUGERIDAS

### 📦 Alta Prioridade

**1. Modularizar `script.js` (4,289 linhas)**
```
Criar arquivos separados:
├── js/
│   ├── modules/
│   │   ├── video.js         (~200 linhas)
│   │   ├── accessibility.js (~600 linhas)
│   │   ├── map.js           (~1,500 linhas)
│   │   ├── gallery.js       (~200 linhas)
│   │   └── utils.js         (~100 linhas)
│   └── main.js               (~50 linhas - orquestrador)
```

**2. Sistema de Build**
- Webpack ou Vite
- Minificação automática
- Source maps para debug
- Hot reload em desenvolvimento

**3. TypeScript** (Opcional mas recomendado)
- Prevenir erros de tipo
- Melhor IntelliSense
- Refatoração mais segura

---

## 📞 SUPORTE

**Desenvolvedor:** Carlos Antonio de Oliveira Piquet  
**Email:** carlospiquet.projetos@gmail.com  
**CNPJ:** 27.658.099/0001-70

---

## 📚 DOCUMENTAÇÃO ADICIONAL

- `REFATORACAO.md` - Detalhes completos da refatoração realizada
- `docs/doc/DOCUMENTACAO.md` - Documentação geral do projeto
- `docs/doc/GUIA-TOUR-360.md` - Guia do tour virtual

---

**Última atualização:** 05/11/2025  
**Versão:** 2.0 (Refatorado)
