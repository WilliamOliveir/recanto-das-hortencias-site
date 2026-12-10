
/* =========================================================
   SÍTIO RECANTO DAS HORTÊNCIAS
   Política Comercial 2027
   Versão: 1.0
   Aprovação: 09/12/2026

   Arquivo central de tarifas e condições comerciais.
   ========================================================= */

"use strict";

const RECANTO_TARIFAS = {

    // 1. IDENTIFICAÇÃO DA POLÍTICA COMERCIAL

    versao: "1.0",
    anoReferencia: 2027,
    moeda: "BRL",
    vigenciaInicio: "2027-01-01",
    vigenciaFim: "2027-12-31",

    // 2. MATRIZ TARIFÁRIA
    // Valores em reais por diária.
    // Feriados possuem cobrança mínima equivalente a 10 hóspedes.

    faixas: [
        {
            minimo: 1,
            maximo: 2,
            convencional: 350,
            fimDeSemana: 500,
            feriado: 1050
        },
        {
            minimo: 3,
            maximo: 5,
            convencional: 450,
            fimDeSemana: 650,
            feriado: 1050
        },
        {
            minimo: 6,
            maximo: 10,
            convencional: 600,
            fimDeSemana: 850,
            feriado: 1050
        },
        {
            minimo: 11,
            maximo: 15,
            convencional: 700,
            fimDeSemana: 1000,
            feriado: 1250
        },
        {
            minimo: 16,
            maximo: 20,
            convencional: 800,
            fimDeSemana: 1150,
            feriado: 1450
        }
    ],

    // 3. CLASSIFICAÇÃO SEMANAL
    // JavaScript: domingo = 0 e sábado = 6.

    diasConvencionais: [1, 2, 3, 4],
    diasFimDeSemana: [5, 6, 0],

    // 4. DESCONTOS PROGRESSIVOS
    // Ordem decrescente para aplicação do maior desconto elegível.

    descontos: [
        { minimoDiarias: 7, percentual: 0.15 },
        { minimoDiarias: 5, percentual: 0.10 },
        { minimoDiarias: 3, percentual: 0.05 }
    ],

    regrasDesconto: {
        categoriasElegiveis: [
            "convencional",
            "fimDeSemana"
        ],
        cumulativo: false
    },

    // 5. FERIADOS DE REFERÊNCIA
    // Datas individuais. Emendas e períodos prolongados
    // serão definidos separadamente.

    feriados: [
        { data: "2027-01-01", nome: "Confraternização Universal" },
        { data: "2027-03-26", nome: "Sexta-feira Santa" },
        { data: "2027-03-28", nome: "Páscoa" },
        { data: "2027-04-21", nome: "Tiradentes" },
        { data: "2027-05-01", nome: "Dia do Trabalho" },
        { data: "2027-05-27", nome: "Corpus Christi" },
        { data: "2027-09-07", nome: "Independência do Brasil" },
        { data: "2027-10-12", nome: "Nossa Senhora Aparecida" },
        { data: "2027-11-02", nome: "Finados" },
        { data: "2027-11-15", nome: "Proclamação da República" },
        { data: "2027-11-20", nome: "Consciência Negra" },
        { data: "2027-12-25", nome: "Natal" }
    ],

    
    periodosFeriados: [
        {
            nome: "Ano Novo",
            entrada: "2027-01-01",
            saida: "2027-01-03"
        },
        {
            nome: "Aniversário de São Paulo",
            entrada: "2027-01-22",
            saida: "2027-01-26"
        },
        {
            nome: "Páscoa",
            entrada: "2027-03-26",
            saida: "2027-03-29"
        },
        {
            nome: "Tiradentes",
            entrada: "2027-04-21",
            saida: "2027-04-22"
        },
        {
            nome: "Dia do Trabalho",
            entrada: "2027-04-30",
            saida: "2027-05-02"
        },
        {
            nome: "Corpus Christi",
            entrada: "2027-05-27",
            saida: "2027-05-31"
        },
        {
            nome: "Revolução Constitucionalista",
            entrada: "2027-07-09",
            saida: "2027-07-12"
        },
        {
            nome: "Independência do Brasil",
            entrada: "2027-09-03",
            saida: "2027-09-08"
        },
        {
            nome: "Nossa Senhora Aparecida",
            entrada: "2027-10-08",
            saida: "2027-10-13"
        },
        {
            nome: "Finados",
            entrada: "2027-10-29",
            saida: "2027-11-03"
        },
        {
            nome: "Proclamação da República",
            entrada: "2027-11-12",
            saida: "2027-11-16"
        },
        {
            nome: "Consciência Negra",
            entrada: "2027-11-19",
            saida: "2027-11-21"
        }
    ],


    pacotes: [
        {
            id: "carnaval-2027",
            nome: "Carnaval 2027",
            entrada: "2027-02-05",
            saida: "2027-02-10",
            noites: 5,
            valor: 6000,
            maximoHospedes: 20,
            permiteDesconto: false,

            cobrancaProporcional: true,
            minimoHospedesTarifarios: 10,
            valorPorHospede: 300,
            valorMinimo: 3000
        },
        {
            id: "natal-2027",
            nome: "Natal 2027",
            entrada: "2027-12-22",
            saida: "2027-12-27",
            noites: 5,
            valor: 6500,
            maximoHospedes: 20,
            permiteDesconto: false
        },
        {
            id: "reveillon-2027-2028",
            nome: "Réveillon 2027/2028",
            entrada: "2027-12-29",
            saida: "2028-01-03",
            noites: 5,
            valor: 7500,
            maximoHospedes: 20,
            permiteDesconto: false
        }
    ],

    // 7. REGRAS DE HOSPEDAGEM

    hospedagem: {
        minimoHospedesPagantes: 2,
        maximoHospedesCasa: 20,
        idadeMaximaIsencao: 5,
        idadeMinimaPagante: 6,
        minimoDiarias: 2,
        minimoTarifarioFeriados: 10,
        gruposMaioresSobConsulta: true,
        usoExclusivo: true,
        limpezaFinalInclusa: true
    },

    // 8. CONDIÇÕES DE PAGAMENTO

    pagamento: {
        percentualSinal: 0.50,
        saldoAteCheckin: true,
        permitePagamentoIntegral: true,
        permitePagamentoMisto: true,

        pix: {
            aceito: true,
            acrescimo: false
        },

        cartao: {
            aceito: true,
            permiteParcelamento: true,
            taxasResponsabilidade: "cliente",
            taxasInformadasPreviamente: true,
            modalidade: "link de pagamento",
            envio: "WhatsApp",
            operadora: null,
            maximoParcelas: null
        },

        caucao: {
            valor: 500,
            reembolsavel: true,
            formaPagamento: "PIX",
            pagamentoJuntoAoSinal: true,
            prazoDevolucaoDiasUteis: 7
        }
    },

    // 9. CONTATO COMERCIAL

    contato: {
        whatsapp: "5511910643715",
        site: "https://sitiorecantodashortencias.com.br/"
    },

    // 10. PRESERVAÇÃO DE CONTRATOS

    preservarContratosAnteriores: true
};
