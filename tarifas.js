
/* =========================================================
   SÍTIO RECANTO DAS HORTÊNCIAS
   Política Comercial 2027
   Versão: 1.1
   Aprovação: 10/12/2026

   Arquivo central de tarifas e condições comerciais.
   ========================================================= */

"use strict";

const RECANTO_TARIFAS = {

    // 1. IDENTIFICAÇÃO DA POLÍTICA COMERCIAL

    versao: "1.1",
    anoReferencia: 2027,
    moeda: "BRL",
    vigenciaInicio: "2027-01-01",
    vigenciaFim: "2027-12-31",

    // 2. MATRIZ TARIFÁRIA
    // Valores em reais por diária.
    // Feriados possuem cobrança mínima equivalente
    // a 10 hóspedes pagantes.

    faixas: [
        {
            minimo: 1,
            maximo: 2,
            convencional: 350,
            fimDeSemana: 480,
            feriadoComum: 840,
            feriadoValorizado: 870
        },
        {
            minimo: 3,
            maximo: 5,
            convencional: 450,
            fimDeSemana: 620,
            feriadoComum: 840,
            feriadoValorizado: 870
        },
        {
            minimo: 6,
            maximo: 10,
            convencional: 600,
            fimDeSemana: 810,
            feriadoComum: 840,
            feriadoValorizado: 870
        },
        {
            minimo: 11,
            maximo: 15,
            convencional: 700,
            fimDeSemana: 960,
            feriadoComum: 990,
            feriadoValorizado: 1030
        },
        {
            minimo: 16,
            maximo: 20,
            convencional: 800,
            fimDeSemana: 1100,
            feriadoComum: 1140,
            feriadoValorizado: 1180
        }
    ],

    // 3. CLASSIFICAÇÃO SEMANAL
    // JavaScript: domingo = 0 e sábado = 6.

    diasConvencionais: [1, 2, 3, 4],
    diasFimDeSemana: [5, 6, 0],

    // 4. DESCONTOS PROGRESSIVOS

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
    // Classificação comercial por categoria.

    feriados: [
        {
            data: "2027-01-01",
            nome: "Confraternização Universal",
            categoria: "feriadoComum"
        },
        {
            data: "2027-03-26",
            nome: "Sexta-feira Santa",
            categoria: "feriadoValorizado"
        },
        {
            data: "2027-03-28",
            nome: "Páscoa",
            categoria: "feriadoValorizado"
        },
        {
            data: "2027-04-21",
            nome: "Tiradentes",
            categoria: "feriadoComum"
        },
        {
            data: "2027-05-01",
            nome: "Dia do Trabalho",
            categoria: "feriadoComum"
        },
        {
            data: "2027-05-27",
            nome: "Corpus Christi",
            categoria: "feriadoValorizado"
        },
        {
            data: "2027-07-09",
            nome: "Revolução Constitucionalista",
            categoria: "feriadoComum"
        },
        {
            data: "2027-09-07",
            nome: "Independência do Brasil",
            categoria: "feriadoComum"
        },
        {
            data: "2027-10-12",
            nome: "Nossa Senhora Aparecida",
            categoria: "feriadoComum"
        },
        {
            data: "2027-11-02",
            nome: "Finados",
            categoria: "feriadoComum"
        },
        {
            data: "2027-11-15",
            nome: "Proclamação da República",
            categoria: "feriadoComum"
        },
        {
            data: "2027-11-20",
            nome: "Consciência Negra",
            categoria: "feriadoComum"
        },
        {
            data: "2027-12-25",
            nome: "Natal",
            categoria: "feriadoComum"
        }
    ],

    // 6. PERÍODOS DE FERIADOS
    // A data de saída não representa uma diária adicional.

    periodosFeriados: [
        {
            nome: "Ano Novo",
            entrada: "2027-01-01",
            saida: "2027-01-03",
            categoria: "feriadoComum"
        },
        {
            nome: "Aniversário de São Paulo",
            entrada: "2027-01-22",
            saida: "2027-01-26",
            categoria: "feriadoComum"
        },
        {
            nome: "Páscoa",
            entrada: "2027-03-26",
            saida: "2027-03-29",
            categoria: "feriadoValorizado"
        },
        {
            nome: "Tiradentes",
            entrada: "2027-04-21",
            saida: "2027-04-22",
            categoria: "feriadoComum"
        },
        {
            nome: "Dia do Trabalho",
            entrada: "2027-04-30",
            saida: "2027-05-02",
            categoria: "feriadoComum"
        },
        {
            nome: "Corpus Christi",
            entrada: "2027-05-27",
            saida: "2027-05-31",
            categoria: "feriadoValorizado"
        },
        {
            nome: "Revolução Constitucionalista",
            entrada: "2027-07-09",
            saida: "2027-07-12",
            categoria: "feriadoComum"
        },
        {
            nome: "Independência do Brasil",
            entrada: "2027-09-03",
            saida: "2027-09-08",
            categoria: "feriadoComum"
        },
        {
            nome: "Nossa Senhora Aparecida",
            entrada: "2027-10-08",
            saida: "2027-10-13",
            categoria: "feriadoComum"
        },
        {
            nome: "Finados",
            entrada: "2027-10-29",
            saida: "2027-11-03",
            categoria: "feriadoComum"
        },
        {
            nome: "Proclamação da República",
            entrada: "2027-11-12",
            saida: "2027-11-16",
            categoria: "feriadoComum"
        },
        {
            nome: "Consciência Negra",
            entrada: "2027-11-19",
            saida: "2027-11-21",
            categoria: "feriadoComum"
        }
    ],

    // 7. PACOTES ESPECIAIS
    // Valores fechados para até 20 hóspedes.
    // Não possuem descontos progressivos.
    // Exigem contratação do período completo.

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
            cobrancaProporcional: false
        },
        {
            id: "natal-2027",
            nome: "Natal 2027",
            entrada: "2027-12-22",
            saida: "2027-12-27",
            noites: 5,
            valor: 6500,
            maximoHospedes: 20,
            permiteDesconto: false,
            cobrancaProporcional: false
        },
        {
            id: "reveillon-2027-2028",
            nome: "Réveillon 2027/2028",
            entrada: "2027-12-29",
            saida: "2028-01-03",
            noites: 5,
            valor: 7500,
            maximoHospedes: 20,
            permiteDesconto: false,
            cobrancaProporcional: false
        }
    ],

    // 8. REGRAS DE HOSPEDAGEM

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

    // 9. CONDIÇÕES DE PAGAMENTO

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

    // 10. CONTATO COMERCIAL

    contato: {
        whatsapp: "5511910643715",
        site: "https://sitiorecantodashortencias.com.br/"
    },

    // 11. PRESERVAÇÃO DE CONTRATOS

    preservarContratosAnteriores: true
};
