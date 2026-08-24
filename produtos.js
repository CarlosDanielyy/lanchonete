// ============================================================================
// ARQUIVO DE CONFIGURAÇÃO E PRODUTOS
// ============================================================================
// Este é o ÚNICO arquivo que você precisa editar para manter o cardápio.
// Aqui estão todos os dados: configuração, categorias e produtos.
// ============================================================================

// ============================================================================
// 1. CONFIGURAÇÃO DO ESTABELECIMENTO
// ============================================================================
const configuracao = {
    nomeEstabelecimento: "Hamburgueria do Zé",
    descricao: "Hambúrgueres feitos com carne premium e ingredientes frescos",
    whatsapp: "5518997895968", // Altere para o número do WhatsApp do estabelecimento
    telefone: "(18) 9999-9999"  // Opcional: aparece no topo
};

// ============================================================================
// 2. CATEGORIAS E PRODUTOS
// ============================================================================
// ESTRUTURA: Cada categoria contém um array de produtos
// Para ADICIONAR UMA CATEGORIA: copie o bloco abaixo e altere os valores
// 
// {
//     id: "id-unico-da-categoria",           // sem espaços, sem acentos
//     nome: "Nome da Categoria",             // nome que aparece no menu
//     emoji: "🍔",                           // opcional: emoji da categoria
//     produtos: [
//         {
//             id: "id-unico-do-produto",     // sem espaços, sem acentos
//             nome: "Nome do Produto",       // nome que aparece no cardápio
//             descricao: "Descrição breve",  // pequena descrição
//             preco: 00.00,                  // preço em reais
//             imagem: null                   // null = sem imagem (por enquanto)
//         }
//     ]
// }

const categorias = [
    {
        id: "hamburgueres",
        nome: "Hambúrgueres",
        emoji: "🍔",
        produtos: [
            {
                id: "x-burguer",
                nome: "X-Burguer",
                descricao: "Pão, hambúrguer, queijo e molho especial",
                preco: 20.00,
                imagem: null
            },
            {
                id: "x-bacon",
                nome: "X-Bacon",
                descricao: "X-Burguer com bacon crocante",
                preco: 25.00,
                imagem: null
            },
            {
                id: "x-tudo",
                nome: "X-Tudo",
                descricao: "Hambúrguer completo: alface, tomate, cebola e bacon",
                preco: 30.00,
                imagem: null
            },
            {
                id: "double-burguer",
                nome: "Double Burguer",
                descricao: "Dois hambúrgueres, queijo derretido, cebola roxa",
                preco: 35.00,
                imagem: null
            }
        ]
    },
    
    {
        id: "petiscos",
        nome: "Petiscos",
        emoji: "🍟",
        produtos: [
            {
                id: "batata-frita",
                nome: "Batata Frita",
                descricao: "Porção grande de batata frita crocante",
                preco: 15.00,
                imagem: null
            },
            {
                id: "batata-cheddar",
                nome: "Batata com Cheddar",
                descricao: "Batata frita com cheddar quente e bacon",
                preco: 22.00,
                imagem: null
            },
            {
                id: "aneis-cebola",
                nome: "Anéis de Cebola",
                descricao: "Anéis de cebola crocantes e sequinhos",
                preco: 18.00,
                imagem: null
            },
            {
                id: "nuggets",
                nome: "Nuggets (10 un)",
                descricao: "Nuggets crocantes com maionese caseira",
                preco: 20.00,
                imagem: null
            }
        ]
    },

    {
        id: "bebidas",
        nome: "Bebidas",
        emoji: "🥤",
        produtos: [
            {
                id: "coca-cola",
                nome: "Coca-Cola",
                descricao: "Lata 350ml",
                preco: 6.00,
                imagem: null
            },
            {
                id: "guarana",
                nome: "Guaraná",
                descricao: "Lata 350ml",
                preco: 6.00,
                imagem: null
            },
            {
                id: "suco-natural",
                nome: "Suco Natural",
                descricao: "Copo 300ml - sabor à escolha",
                preco: 8.00,
                imagem: null
            },
            {
                id: "agua",
                nome: "Água",
                descricao: "Garrafa 500ml",
                preco: 3.00,
                imagem: null
            }
        ]
    },

    {
        id: "combos",
        nome: "Combos",
        emoji: "🎉",
        produtos: [
            {
                id: "combo-individual",
                nome: "Combo Individual",
                descricao: "1 X-Burguer + Batata + Bebida",
                preco: 38.00,
                imagem: null
            },
            {
                id: "combo-duplo",
                nome: "Combo Duplo",
                descricao: "2 X-Burguer + Batata Grande + 2 Bebidas",
                preco: 68.00,
                imagem: null
            },
            {
                id: "combo-familia",
                nome: "Combo Família",
                descricao: "4 X-Burguer + 2 Batatas Grandes + 4 Bebidas",
                preco: 128.00,
                imagem: null
            }
        ]
    }
    
];
window.configuracao = configuracao;
window.categorias = categorias;
// ============================================================================
// INSTRUÇÕES DE EDIÇÃO
// ============================================================================
// 
// ✅ PARA ADICIONAR UMA NOVA CATEGORIA:
//    Copie o bloco todo acima (entre as chaves {}) e cole antes do último "];"
//    Mude: id, nome, emoji e os produtos dentro
//
// ✅ PARA ADICIONAR UM NOVO PRODUTO:
//    Dentro de uma categoria, copie um produto e altere:
//    id, nome, descricao e preco
//
// ✅ PARA ALTERAR UM PREÇO:
//    Procure o produto e altere o número em "preco: XX.XX"
//
// ✅ PARA ADICIONAR UMA IMAGEM DEPOIS:
//    Mude "imagem: null" para "imagem: 'imagens/nome-do-arquivo.jpg'"
//
// ✅ PARA ALTERAR O NÚMERO DO WHATSAPP:
//    Mude o valor em "whatsapp: '5518999999999'"
//
// ✅ PARA ALTERAR O NOME DO ESTABELECIMENTO:
//    Mude "nomeEstabelecimento: 'Novo Nome'"
//
// ============================================================================
