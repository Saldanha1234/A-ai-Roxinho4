// pedidos-admin.js - Lógica de Pedidos e Controle Admin

function registrarNovoPedido(nomeCliente, endereco, itens, total) {
    let pendentes = JSON.parse(localStorage.getItem('pedidos_pendentes') || '[]');
    const novoPedido = {
        id: Date.now(),
        dataCriado: new Date().toLocaleDateString(),
        horaCriado: new Date().toLocaleTimeString(),
        cliente: nomeCliente,
        endereco: endereco,
        telefone: '(00) 00000-0000', // Campo inicial
        itens: itens,
        total: total,
        status: 'pendente', // Status iniciais: pendente, preparando, pronto
        horaPreparado: null,
        horaFinalizado: null
    };
    pendentes.push(novoPedido);
    localStorage.setItem('pedidos_pendentes', JSON.stringify(pendentes));
    if (typeof atualizarBadge === 'function') atualizarBadge();
}

function atualizarBadge() {
    const pendentes = JSON.parse(localStorage.getItem('pedidos_pendentes') || '[]');
    const linkPedidos = document.getElementById('link-pedidos-admin');
    if (!linkPedidos) return;
    
    let badge = document.getElementById('badge-pendente');
    if (!badge) {
        badge = document.createElement('span');
        badge.id = 'badge-pendente';
        linkPedidos.appendChild(badge);
    }
    if (pendentes.length > 0) {
        badge.style.cssText = "position:absolute; top:5px; right:10px; background:red; color:white; border-radius:50%; width:16px; height:16px; font-size:10px; display:flex; align-items:center; justify-content:center;";
        badge.innerText = pendentes.length;
    } else {
        badge.style.display = "none";
    }
}

// Lógica de transição de estados para o Admin
function prepararPedido(id) {
    let pendentes = JSON.parse(localStorage.getItem('pedidos_pendentes') || '[]');
    let preparando = JSON.parse(localStorage.getItem('pedidos_preparando') || '[]');
    
    const index = pendentes.findIndex(p => p.id === id);
    if (index !== -1) {
        let pedido = pendentes.splice(index, 1)[0];
        pedido.status = 'preparando';
        pedido.horaPreparado = new Date().toLocaleTimeString();
        preparando.push(pedido);
        
        localStorage.setItem('pedidos_pendentes', JSON.stringify(pendentes));
        localStorage.setItem('pedidos_preparando', JSON.stringify(preparando));
        
        // Atualiza a UI do cliente se necessário
        localStorage.setItem('meuPedidoAtual', JSON.stringify(pedido)); 
        location.reload();
    }
}

function finalizarPreparo(id) {
    let preparando = JSON.parse(localStorage.getItem('pedidos_preparando') || '[]');
    let concluidos = JSON.parse(localStorage.getItem('pedidos_concluidos') || '[]');
    
    const index = preparando.findIndex(p => p.id === id);
    if (index !== -1) {
        let pedido = preparando.splice(index, 1)[0];
        pedido.status = 'pronto';
        pedido.horaFinalizado = new Date().toLocaleTimeString();
        concluidos.push(pedido);
        
        localStorage.setItem('pedidos_preparando', JSON.stringify(preparando));
        localStorage.setItem('pedidos_concluidos', JSON.stringify(concluidos));
        
        // Atualiza status para o cliente
        localStorage.setItem('meuPedidoAtual', JSON.stringify(pedido));
        location.reload();
    }
}

function cancelarPedidoAdmin(id) {
    // Lógica para remover de qualquer lista caso o admin cancele
    ['pedidos_pendentes', 'pedidos_preparando', 'pedidos_concluidos'].forEach(key => {
        let lista = JSON.parse(localStorage.getItem(key) || '[]');
        lista = lista.filter(p => p.id !== id);
        localStorage.setItem(key, JSON.stringify(lista));
    });
    location.reload();
}

window.addEventListener('load', () => {
    if (sessionStorage.getItem('adminLogado') === 'true') atualizarBadge();
});