/*
==========================================================================
👑 GABINETE IMPERIAL - SISTEMA DE GESTÃO ADMINISTRATIVA
==========================================================================

📝 DESCRIÇÃO:
   Lógica JavaScript para o sistema administrativo do Mapa Histórico
   Inclui autenticação, navegação e gestão de conteúdo

👨‍💻 AUTOR: Carlos Antonio de Oliveira Piquet
📅 CRIAÇÃO: Novembro 2024
⚖️ COPYRIGHT: © 2024 - Todos os direitos reservados
==========================================================================
*/

// ===== ESTADO GLOBAL =====
const AdminState = {
    isAuthenticated: false,
    currentUser: null,
    currentSection: 'dashboard'
};

// ===== CONFIGURAÇÃO DE AUTENTICAÇÃO =====
// IMPORTANTE: Em produção, substituir por autenticação real com backend
const ADMIN_CREDENTIALS = {
    // Usuário padrão - MUDAR EM PRODUÇÃO!
    'admin': 'imperial2024',
    'carlos': 'piquet@2024'
};

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    initAuthentication();
    initNavigation();
    initDashboard();
    checkAuthentication();
});

// ===== SISTEMA DE AUTENTICAÇÃO =====
function initAuthentication() {
    const authForm = document.getElementById('authForm');
    const authMessage = document.getElementById('authMessage');
    
    if (authForm) {
        authForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Botão de logout
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.addEventListener('click', handleLogout);
    }
}

function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const authMessage = document.getElementById('authMessage');
    
    // Limpar mensagem anterior
    authMessage.className = 'auth-message';
    authMessage.textContent = '';
    
    // Validar credenciais
    if (ADMIN_CREDENTIALS[username] && ADMIN_CREDENTIALS[username] === password) {
        // Login bem-sucedido
        authMessage.className = 'auth-message success';
        authMessage.innerHTML = '<i class="fas fa-check-circle"></i> Autenticação bem-sucedida! Adentrando ao Gabinete...';
        
        // Salvar autenticação
        AdminState.isAuthenticated = true;
        AdminState.currentUser = username;
        localStorage.setItem('adminAuth', JSON.stringify({
            user: username,
            timestamp: Date.now()
        }));
        
        // Atualizar UI
        document.getElementById('adminUsername').textContent = username.charAt(0).toUpperCase() + username.slice(1);
        
        // Transição para painel
        setTimeout(() => {
            document.getElementById('authOverlay').style.opacity = '0';
            setTimeout(() => {
                document.getElementById('authOverlay').style.display = 'none';
                document.getElementById('adminPanel').classList.remove('hidden');
                setTimeout(() => {
                    document.getElementById('adminPanel').style.opacity = '1';
                }, 50);
            }, 500);
        }, 1500);
    } else {
        // Login falhou
        authMessage.className = 'auth-message error';
        authMessage.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Credenciais inválidas. Acesso negado ao Gabinete Imperial.';
        
        // Limpar campos
        document.getElementById('password').value = '';
        document.getElementById('username').focus();
    }
}

function handleLogout() {
    if (confirm('Deseja realmente retirar-se do Gabinete Imperial?')) {
        // Limpar autenticação
        AdminState.isAuthenticated = false;
        AdminState.currentUser = null;
        localStorage.removeItem('adminAuth');
        
        // Resetar UI
        document.getElementById('adminPanel').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('adminPanel').classList.add('hidden');
            document.getElementById('authOverlay').style.display = 'flex';
            setTimeout(() => {
                document.getElementById('authOverlay').style.opacity = '1';
                // Limpar formulário
                document.getElementById('authForm').reset();
                document.getElementById('authMessage').className = 'auth-message';
                document.getElementById('authMessage').textContent = '';
            }, 50);
        }, 300);
    }
}

function checkAuthentication() {
    // Verificar se há autenticação salva
    const savedAuth = localStorage.getItem('adminAuth');
    
    if (savedAuth) {
        try {
            const authData = JSON.parse(savedAuth);
            const currentTime = Date.now();
            const authTime = authData.timestamp;
            
            // Sessão válida por 24 horas
            if (currentTime - authTime < 24 * 60 * 60 * 1000) {
                AdminState.isAuthenticated = true;
                AdminState.currentUser = authData.user;
                
                // Mostrar painel diretamente
                document.getElementById('authOverlay').style.display = 'none';
                document.getElementById('adminPanel').classList.remove('hidden');
                document.getElementById('adminPanel').style.opacity = '1';
                document.getElementById('adminUsername').textContent = 
                    authData.user.charAt(0).toUpperCase() + authData.user.slice(1);
            } else {
                // Sessão expirada
                localStorage.removeItem('adminAuth');
            }
        } catch (e) {
            console.error('Erro ao verificar autenticação:', e);
            localStorage.removeItem('adminAuth');
        }
    }
}

// ===== NAVEGAÇÃO ENTRE SEÇÕES =====
function initNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            navigateToSection(section);
        });
    });
}

function navigateToSection(sectionName) {
    // Atualizar menu
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        if (item.dataset.section === sectionName) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Atualizar seções
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        if (section.id === `section-${sectionName}`) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
    
    AdminState.currentSection = sectionName;
}

// ===== DASHBOARD =====
function initDashboard() {
    updateDashboardStats();
    
    // Atualizar a cada 30 segundos
    setInterval(updateDashboardStats, 30000);
}

function updateDashboardStats() {
    // Simular estatísticas - em produção, buscar do backend
    const stats = {
        totalLocations: getRandomStat(15, 25),
        totalVisitors: getRandomStat(500, 1500),
        totalViews: getRandomStat(2000, 5000),
        avgTime: getRandomStat(3, 8)
    };
    
    // Atualizar elementos com animação
    animateValue('totalLocations', 0, stats.totalLocations, 1000);
    animateValue('totalVisitors', 0, stats.totalVisitors, 1500);
    animateValue('totalViews', 0, stats.totalViews, 2000);
    animateValue('avgTime', 0, stats.avgTime, 1000, 'min');
}

function getRandomStat(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function animateValue(id, start, end, duration, suffix = '') {
    const element = document.getElementById(id);
    if (!element) return;
    
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// ===== GESTÃO DE LOCAIS =====
function loadLocations() {
    // Simular carregamento de locais - em produção, buscar do backend
    const locationsData = [
        {
            id: 1,
            nome: 'Paço Imperial',
            categoria: 'Edifício',
            periodo: 'Século XVIII',
            status: 'Ativo'
        },
        {
            id: 2,
            nome: 'Arco do Teles',
            categoria: 'Monumento',
            periodo: 'Século XVIII',
            status: 'Ativo'
        },
        {
            id: 3,
            nome: 'Igreja da Candelária',
            categoria: 'Religioso',
            periodo: 'Século XVII',
            status: 'Ativo'
        }
    ];
    
    const tableBody = document.getElementById('locationsTableBody');
    if (!tableBody) return;
    
    if (locationsData.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    <i class="fas fa-map"></i>
                    <p>Nenhum local cadastrado</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tableBody.innerHTML = '';
    locationsData.forEach(location => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${location.nome}</td>
            <td>${location.categoria}</td>
            <td>${location.periodo}</td>
            <td><span class="badge badge-success">${location.status}</span></td>
            <td>
                <button class="btn-action" onclick="editLocation(${location.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action" onclick="deleteLocation(${location.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function editLocation(id) {
    alert(`Editar local ${id} - Funcionalidade em desenvolvimento`);
}

function deleteLocation(id) {
    if (confirm('Deseja realmente remover este local histórico?')) {
        alert(`Local ${id} removido - Funcionalidade em desenvolvimento`);
        loadLocations();
    }
}

// ===== FUNÇÕES AUXILIARES =====
function showNotification(message, type = 'info') {
    // Criar notificação toast
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ===== EXPORTAR FUNÇÕES GLOBAIS =====
window.AdminState = AdminState;
window.navigateToSection = navigateToSection;
window.editLocation = editLocation;
window.deleteLocation = deleteLocation;
window.showNotification = showNotification;

// ===== SEGURANÇA =====
// Prevenir inspeção de elementos em produção (opcional)
if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    // Desabilitar menu de contexto
    document.addEventListener('contextmenu', e => e.preventDefault());
    
    // Detectar DevTools
    const devToolsOpen = () => {
        const threshold = 160;
        return window.outerWidth - window.innerWidth > threshold || 
               window.outerHeight - window.innerHeight > threshold;
    };
    
    setInterval(() => {
        if (devToolsOpen()) {
            console.clear();
            console.log('%c⚠️ AVISO DE SEGURANÇA', 'color: red; font-size: 24px; font-weight: bold;');
            console.log('%cEsta é uma área restrita do sistema.', 'color: orange; font-size: 16px;');
            console.log('%cAcesso não autorizado é proibido.', 'color: orange; font-size: 16px;');
        }
    }, 1000);
}

console.log('%c👑 Gabinete Imperial v1.0', 'color: #D4AF37; font-size: 18px; font-weight: bold;');
console.log('%cSistema de Gestão do Mapa Histórico do Rio de Janeiro', 'color: #006847; font-size: 12px;');
console.log('%c© 2024 Carlos Antonio de Oliveira Piquet', 'color: #666; font-size: 10px;');
