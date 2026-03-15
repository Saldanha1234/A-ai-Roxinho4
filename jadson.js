// jadson.js - Gerenciador Central de Dados
const Jadson = {
    // Carrega o estado atual ou cria o padrão se estiver vazio
    carregar: () => {
        const dados = localStorage.getItem('jadson_data');
        return dados ? JSON.parse(dados) : {
            configuracao: { 
                nome_loja: "Açaí Roxinho", 
                logo_url: "https://via.placeholder.com/120", 
                site_ativo: true, 
                chat_ativo: true 
            },
            categorias: ["Açaí", "Complementos", "Sorvetes", "adicionais"],
            produtos: [],
            pagamentos: { 
                pix_chave: "", 
                cartao_info: "" 
            }
        };
    },
    // Salva todo o objeto no localStorage
    salvar: (dados) => {
        localStorage.setItem('jadson_data', JSON.stringify(dados));
    }
};