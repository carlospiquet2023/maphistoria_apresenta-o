/*
==========================================================================
🌐 INTEGRAÇÕES DE APIS EM TEMPO REAL
==========================================================================

📝 DESCRIÇÃO:
   Integrações com APIs públicas para enriquecer a experiência do mapa
   histórico com informações em tempo real

🎯 APIs INTEGRADAS:
   - 🌤 WeatherAPI: Clima e Hora em tempo real (display automático)
   - 🚍 GTFS Rio: Transporte público próximo aos pontos
   - 🎭 Eventbrite/Sympla: Eventos culturais acontecendo agora

👨‍💻 AUTOR: Carlos Antonio de Oliveira Piquet
📅 CRIAÇÃO: Novembro 2024

==========================================================================
*/

//=============================================================================
// 🕐 RELÓGIO E TEMPERATURA EM TEMPO REAL - WeatherAPI
//=============================================================================

/**
 * CONFIGURAÇÃO DA API
 * 
 * 🌟 WeatherAPI - Melhor opção para clima + hora local
 * 
 * 📝 Como obter sua chave GRATUITA:
 * 1. Acesse: https://www.weatherapi.com/
 * 2. Clique em "Sign Up Free"
 * 3. Preencha o cadastro (email, senha)
 * 4. Confirme seu email
 * 5. Acesse o Dashboard: https://www.weatherapi.com/my/
 * 6. Copie sua "API Key" que aparece na tela
 * 7. Cole abaixo substituindo 'SUA_CHAVE_WEATHERAPI'
 * 
 * ✅ Plano grátis: 1 milhão de chamadas/mês
 * ✅ Retorna: temperatura, hora local, condição do tempo, tudo em português
 */
const WEATHER_API_KEY = '735b82b044054de2b4b01631251111';

/**
 * Inicializa o display de hora e temperatura
 * Atualiza automaticamente usando WeatherAPI
 */
function inicializarClimaDisplay() {
    // Atualiza clima e hora imediatamente
    atualizarClimaEHora();
    
    // Atualiza a cada 5 minutos (economia de requisições)
    setInterval(atualizarClimaEHora, 5 * 60 * 1000);
    
    // Atualiza os segundos localmente a cada 1 segundo
    setInterval(atualizarSegundosLocal, 1000);
}

/**
 * Atualiza clima e hora usando WeatherAPI
 * Uma única chamada retorna tudo!
 */
async function atualizarClimaEHora() {
    const elementoHora = document.getElementById('horaAtual');
    const elementoTemp = document.getElementById('temperaturaAtual');
    
    // Se não houver API key configurada, usa modo simulado
    if (WEATHER_API_KEY === 'SUA_CHAVE_WEATHERAPI') {
        usarModoSimulado(elementoHora, elementoTemp);
        return;
    }
    
    try {
        // WeatherAPI - Uma chamada retorna temperatura + hora local!
        const url = `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=Rio de Janeiro,Brazil&lang=pt&aqi=no`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Erro na API: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Atualiza HORA LOCAL do Rio (vem da API!)
        if (elementoHora) {
            // data.location.localtime vem como "2025-11-10 21:30"
            const horaLocal = data.location.localtime.split(' ')[1]; // Pega só "21:30"
            elementoHora.textContent = horaLocal;
            elementoHora.setAttribute('data-hora-completa', data.location.localtime);
        }
        
        // Atualiza TEMPERATURA
        if (elementoTemp) {
            const temp = Math.round(data.current.temp_c);
            const condicao = data.current.condition.text;
            
            elementoTemp.textContent = `${temp}°C`;
            elementoTemp.title = `${condicao} - Sensação: ${Math.round(data.current.feelslike_c)}°C\nVento: ${data.current.wind_kph} km/h\nUmidade: ${data.current.humidity}%`;
        }
        
        console.log('✅ Clima atualizado via WeatherAPI:', {
            hora: data.location.localtime,
            temperatura: `${data.current.temp_c}°C`,
            condicao: data.current.condition.text
        });
        
    } catch (error) {
        console.warn('⚠️ Erro ao buscar clima:', error.message);
        usarModoSimulado(elementoHora, elementoTemp);
    }
}

/**
 * Atualiza os segundos localmente para dar sensação de relógio vivo
 * (economiza chamadas à API)
 */
function atualizarSegundosLocal() {
    const elementoHora = document.getElementById('horaAtual');
    if (!elementoHora) return;
    
    const horaAtual = elementoHora.textContent;
    
    // Se já tem hora formatada (HH:MM ou HH:MM:SS)
    if (horaAtual && horaAtual.includes(':')) {
        const agora = new Date();
        const horas = String(agora.getHours()).padStart(2, '0');
        const minutos = String(agora.getMinutes()).padStart(2, '0');
        const segundos = String(agora.getSeconds()).padStart(2, '0');
        
        elementoHora.textContent = `${horas}:${minutos}:${segundos}`;
    }
}

/**
 * Modo simulado quando não há API key configurada
 */
function usarModoSimulado(elementoHora, elementoTemp) {
    // Hora local do sistema
    if (elementoHora) {
        const agora = new Date();
        const hora = agora.toLocaleTimeString('pt-BR', { 
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        elementoHora.textContent = hora;
        elementoHora.title = 'Hora local do sistema';
    }
    
    // Temperatura simulada (entre 22°C e 32°C, típico do Rio)
    if (elementoTemp) {
        const tempSimulada = Math.floor(Math.random() * 10) + 22;
        elementoTemp.innerHTML = `${tempSimulada}°C <small style="opacity: 0.7; font-size: 0.7em;">(demo)</small>`;
        elementoTemp.title = 'Configure WeatherAPI em js/api-tempo-real.js para dados reais\nAcesse: https://www.weatherapi.com/';
    }
}

// Inicializa quando a página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarClimaDisplay);
} else {
    inicializarClimaDisplay();
}

//=============================================================================
// 🚍 GTFS RIO - TRANSPORTE PÚBLICO EM TEMPO REAL
//=============================================================================

let transporteAtivo = false;
let transporteMarkers = [];

/**
 * Ativa/desativa visualização de transporte público
 */
async function toggleTransporte() {
    transporteAtivo = !transporteAtivo;
    
    if (transporteAtivo) {
        await mostrarTransporte();
    } else {
        esconderTransporte();
    }
}

/**
 * Busca e exibe transporte público próximo aos locais históricos
 */
async function mostrarTransporte() {
    // Pontos estratégicos do Centro Histórico
    const pontosTransporte = [
        { nome: 'Praça XV', lat: -22.9026, lon: -43.1735, tipo: 'VLT + Barcas' },
        { nome: 'Cinelândia', lat: -22.9106, lon: -43.1759, tipo: 'Metrô + VLT' },
        { nome: 'Carioca', lat: -22.9116, lon: -43.1792, tipo: 'Metrô + VLT' },
        { nome: 'Uruguaiana', lat: -22.9023, lon: -43.1819, tipo: 'Metrô + VLT' }
    ];
    
    pontosTransporte.forEach(ponto => {
        const marker = L.marker([ponto.lat, ponto.lon], {
            icon: L.divIcon({
                className: 'transporte-marker',
                html: '<i class="fas fa-bus" style="color: #2196F3; font-size: 24px;"></i>',
                iconSize: [30, 30]
            })
        })
        .bindPopup(`
            <div class="transporte-info">
                <h3>🚍 ${ponto.nome}</h3>
                <p><strong>Transporte:</strong> ${ponto.tipo}</p>
                <p class="transporte-dica">💡 Ponto de acesso aos locais históricos</p>
                <div class="transporte-avisos">
                    <p><small>⚠️ Para dados em tempo real da API GTFS Rio:</small></p>
                    <p><small>Configure a integração em js/api-tempo-real.js</small></p>
                </div>
            </div>
        `)
        .addTo(map);
        
        transporteMarkers.push(marker);
    });
    
    // Mostra mensagem informativa
    showNotification('🚍 Principais pontos de transporte exibidos! Configure GTFS API para dados em tempo real.', 'info');
}

/**
 * Remove marcadores de transporte do mapa
 */
function esconderTransporte() {
    transporteMarkers.forEach(marker => {
        if (map.hasLayer(marker)) {
            map.removeLayer(marker);
        }
    });
    transporteMarkers = [];
}

//=============================================================================
// 🎭 EVENTBRITE/SYMPLA - EVENTOS CULTURAIS
//=============================================================================

let eventosAtivo = false;
let eventosMarkers = [];

/**
 * Ativa/desativa visualização de eventos culturais
 */
async function toggleEventos() {
    eventosAtivo = !eventosAtivo;
    
    if (eventosAtivo) {
        await mostrarEventos();
    } else {
        esconderEventos();
    }
}

/**
 * Busca e exibe eventos culturais acontecendo nos locais históricos
 */
async function mostrarEventos() {
    // Eventos exemplo (substitua por integração real com Eventbrite/Sympla API)
    const eventosExemplo = [
        {
            nome: 'Show no Circo Voador',
            local: 'Circo Voador',
            lat: -22.9157,
            lon: -43.1727,
            horario: 'Hoje às 20h',
            descricao: 'Música ao vivo com artistas locais'
        },
        {
            nome: 'Exposição CCBB',
            local: 'Centro Cultural Banco do Brasil',
            lat: -22.9026,
            lon: -43.1735,
            horario: 'Até 18h',
            descricao: 'Exposição de arte contemporânea brasileira'
        },
        {
            nome: 'Teatro Municipal',
            local: 'Theatro Municipal',
            lat: -22.9094,
            lon: -43.1759,
            horario: 'Hoje às 19h',
            descricao: 'Apresentação de ópera clássica'
        }
    ];
    
    eventosExemplo.forEach(evento => {
        const marker = L.marker([evento.lat, evento.lon], {
            icon: L.divIcon({
                className: 'evento-marker',
                html: '<i class="fas fa-ticket-alt" style="color: #FF5722; font-size: 24px;"></i>',
                iconSize: [30, 30]
            })
        })
        .bindPopup(`
            <div class="evento-info">
                <h3>🎭 ${evento.nome}</h3>
                <p><strong>📍 Local:</strong> ${evento.local}</p>
                <p><strong>🕐 Horário:</strong> ${evento.horario}</p>
                <p>${evento.descricao}</p>
                <div class="evento-avisos">
                    <p><small>💡 Para eventos reais em tempo real:</small></p>
                    <p><small>Configure API Eventbrite/Sympla em js/api-tempo-real.js</small></p>
                </div>
            </div>
        `)
        .addTo(map);
        
        eventosMarkers.push(marker);
    });
    
    // Mostra mensagem informativa
    showNotification('🎭 Eventos culturais exibidos! Configure APIs para dados em tempo real.', 'info');
}

/**
 * Remove marcadores de eventos do mapa
 */
function esconderEventos() {
    eventosMarkers.forEach(marker => {
        if (map.hasLayer(marker)) {
            map.removeLayer(marker);
        }
    });
    eventosMarkers = [];
}

//=============================================================================
// 🔔 SISTEMA DE NOTIFICAÇÕES
//=============================================================================

/**
 * Exibe notificação temporária na tela
 */
function showNotification(mensagem, tipo = 'info') {
    // Remove notificação anterior se existir
    const notifAnterior = document.querySelector('.api-notification');
    if (notifAnterior) {
        notifAnterior.remove();
    }
    
    // Cria nova notificação
    const notif = document.createElement('div');
    notif.className = `api-notification api-notification-${tipo}`;
    notif.innerHTML = `
        <i class="fas fa-info-circle"></i>
        <span>${mensagem}</span>
    `;
    
    document.body.appendChild(notif);
    
    // Remove após 5 segundos
    setTimeout(() => {
        notif.classList.add('fade-out');
        setTimeout(() => notif.remove(), 300);
    }, 5000);
}

//=============================================================================
// 🎨 ESTILOS DINÂMICOS PARA AS APIS
//=============================================================================

// Adiciona estilos CSS dinamicamente para os novos elementos
const apiStyles = document.createElement('style');
apiStyles.textContent = `
    /* Display de Clima e Hora no Header */
    .clima-display {
        display: flex;
        gap: 15px;
        align-items: center;
        padding: 8px 15px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        margin-right: 15px;
    }
    
    .clima-info-box {
        display: flex;
        align-items: center;
        gap: 8px;
        color: white;
        font-weight: 600;
        font-size: 0.95em;
    }
    
    .clima-info-box i {
        font-size: 1.2em;
        opacity: 0.9;
    }
    
    .clima-info-box span {
        font-family: 'Inter', monospace;
        letter-spacing: 0.5px;
    }
    
    /* Animação sutil para o relógio */
    @keyframes pulse-subtle {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.85; }
    }
    
    #horaAtual {
        animation: pulse-subtle 2s ease-in-out infinite;
    }
    
    /* Responsivo para mobile */
    @media (max-width: 768px) {
        .clima-display {
            position: fixed;
            top: 70px;
            right: 10px;
            z-index: 999;
            padding: 6px 12px;
            gap: 10px;
            font-size: 0.85em;
        }
        
        .clima-info-box {
            gap: 5px;
        }
    }
    
    /* Popups de Clima */
    .clima-info {
        font-family: 'Inter', sans-serif;
        padding: 10px;
    }
    
    .clima-info h3 {
        margin: 0 0 10px 0;
        color: #1976D2;
        font-size: 1.1em;
    }
    
    .clima-detalhes p {
        margin: 5px 0;
        font-size: 0.9em;
    }
    
    .clima-dica {
        margin-top: 10px;
        padding: 8px;
        background: #FFF9C4;
        border-radius: 4px;
        font-size: 0.85em;
    }
    
    /* Popups de Transporte */
    .transporte-info h3 {
        margin: 0 0 10px 0;
        color: #2196F3;
        font-size: 1.1em;
    }
    
    .transporte-dica {
        margin-top: 8px;
        padding: 6px;
        background: #E3F2FD;
        border-radius: 4px;
        font-size: 0.85em;
    }
    
    .transporte-avisos {
        margin-top: 10px;
        padding: 8px;
        background: #FFF3E0;
        border-radius: 4px;
    }
    
    /* Popups de Eventos */
    .evento-info h3 {
        margin: 0 0 10px 0;
        color: #FF5722;
        font-size: 1.1em;
    }
    
    .evento-avisos {
        margin-top: 10px;
        padding: 8px;
        background: #FFF3E0;
        border-radius: 4px;
    }
    
    /* Marcadores personalizados */
    .transporte-marker, .evento-marker {
        background: white;
        border-radius: 50%;
        padding: 5px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    /* Notificações */
    .api-notification {
        position: fixed;
        top: 80px;
        right: 20px;
        background: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    }
    
    .api-notification-info {
        border-left: 4px solid #2196F3;
    }
    
    .api-notification.fade-out {
        animation: slideOutRight 0.3s ease;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    /* Responsivo */
    @media (max-width: 768px) {
        .api-notification {
            right: 10px;
            left: 10px;
            max-width: none;
        }
    }
`;

document.head.appendChild(apiStyles);

console.log('✅ APIs em Tempo Real carregadas com sucesso!');
console.log('📝 Configure suas chaves de API para ativar funcionalidades completas:');
console.log('   - OpenWeatherMap: https://openweathermap.org/api');
console.log('   - GTFS Rio: https://www.data.rio/');
console.log('   - Eventbrite: https://www.eventbrite.com.br/platform/api');
