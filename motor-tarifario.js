/* =========================================================
   SÍTIO RECANTO DAS HORTÊNCIAS
   Motor Tarifário 2027
   Versão: 1.1

   Dependência: tarifas.js
   ========================================================= */

"use strict";

const RECANTO_MOTOR = (() => {

    const config = RECANTO_TARIFAS;
    const DIA_MS = 86400000;

    // 1. FUNÇÕES AUXILIARES

    function dataValida(valor) {
        if (
            typeof valor !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(valor)
        ) {
            return false;
        }

        const data = new Date(valor + "T00:00:00Z");

        return !Number.isNaN(data.getTime()) &&
            data.toISOString().slice(0, 10) === valor;
    }

    function converterData(valor) {
        return new Date(valor + "T00:00:00Z");
    }

    function formatarData(data) {
        return data.toISOString().slice(0, 10);
    }

    function quantidadeDiarias(entrada, saida) {
        return (
            converterData(saida) -
            converterData(entrada)
        ) / DIA_MS;
    }

    function arredondar(valor) {
        return Math.round((valor + Number.EPSILON) * 100) / 100;
    }

    function formatarMoeda(valor) {
        return new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: config.moeda
        }).format(valor);
    }

    function erro(codigo, mensagem, detalhes = {}) {
        return {
            ok: false,
            codigo,
            mensagem,
            ...detalhes
        };
    }

    // 2. IDENTIFICAÇÃO DA FAIXA TARIFÁRIA

    function obterFaixa(hospedes) {
        return config.faixas.find(faixa =>
            hospedes >= faixa.minimo &&
            hospedes <= faixa.maximo
        ) || null;
    }

    // 3. IDENTIFICAÇÃO DE PACOTES ESPECIAIS

    function obterPacote(data) {
        return config.pacotes.find(pacote =>
            data >= pacote.entrada &&
            data < pacote.saida
        ) || null;
    }

    function obterPacotesNoPeriodo(entrada, saida) {
        return config.pacotes.filter(pacote =>
            entrada < pacote.saida &&
            saida > pacote.entrada
        );
    }

    // 4. IDENTIFICAÇÃO DE FERIADOS

    function obterFeriado(data) {

        const periodo = config.periodosFeriados.find(item =>
            data >= item.entrada &&
            data < item.saida
        );

        if (periodo) {
            return periodo;
        }

        const feriado = config.feriados.find(item =>
            item.data === data
        );

        return feriado || null;
    }

    // 5. CLASSIFICAÇÃO DA DIÁRIA

    function classificarDiaria(data) {

        if (!dataValida(data)) {
            throw new Error("Data inválida.");
        }

        const pacote = obterPacote(data);

        if (pacote) {
            return {
                categoria: "pacote",
                nome: pacote.nome,
                pacote
            };
        }

        const feriado = obterFeriado(data);

        if (feriado) {
            return {
                categoria: feriado.categoria,
                nome: feriado.nome
            };
        }

        const diaSemana = converterData(data).getUTCDay();

        if (config.diasFimDeSemana.includes(diaSemana)) {
            return {
                categoria: "fimDeSemana",
                nome: "Final de semana"
            };
        }

        return {
            categoria: "convencional",
            nome: "Tarifa convencional"
        };
    }

    // 6. DESCONTOS PROGRESSIVOS

    function obterDesconto(diarias) {

        const regra = config.descontos.find(item =>
            diarias >= item.minimoDiarias
        );

        return regra ? regra.percentual : 0;
    }

    // 7. COMPOSIÇÃO FINANCEIRA

    function calcularPagamento(total) {

        const sinal = arredondar(
            total * config.pagamento.percentualSinal
        );

        const saldo = arredondar(total - sinal);
        const caucao = config.pagamento.caucao.valor;

        return {
            hospedagem: total,
            sinal,
            saldo,
            caucao,
            pagamentoInicial: arredondar(sinal + caucao),
            desembolsoTotal: arredondar(total + caucao),
            limpezaInclusa: config.hospedagem.limpezaFinalInclusa
        };
    }

    // 8. MOTOR PRINCIPAL DE ORÇAMENTO

    function calcularOrcamento(dados = {}) {

        const {
            entrada,
            saida,
            adultos,
            criancasPagantes = 0,
            criancasIsentas = 0
        } = dados;

        // Validação das datas

        if (!dataValida(entrada) || !dataValida(saida)) {
            return erro(
                "DATAS_INVALIDAS",
                "Informe datas válidas de entrada e saída."
            );
        }

        if (saida <= entrada) {
            return erro(
                "PERIODO_INVALIDO",
                "A saída deve ser posterior à entrada."
            );
        }

        const diarias = quantidadeDiarias(entrada, saida);

        if (diarias < config.hospedagem.minimoDiarias) {
            return erro(
                "ESTADIA_MINIMA",
                "A estadia mínima é de duas diárias."
            );
        }

        if (diarias > 60) {
            return erro(
                "PERIODO_EXTENSO",
                "Estadias superiores a 60 diárias estão sob consulta."
            );
        }

        // Validação dos hóspedes

        const quantidades = [
            adultos,
            criancasPagantes,
            criancasIsentas
        ];

        if (
            !quantidades.every(valor =>
                Number.isInteger(valor) && valor >= 0
            ) ||
            adultos < 1
        ) {
            return erro(
                "HOSPEDES_INVALIDOS",
                "Informe corretamente a quantidade de hóspedes."
            );
        }

        const hospedesPagantes =
            adultos + criancasPagantes;

        const totalHospedes =
            hospedesPagantes + criancasIsentas;

        if (
            hospedesPagantes <
            config.hospedagem.minimoHospedesPagantes
        ) {
            return erro(
                "MINIMO_HOSPEDES",
                "A contratação mínima é de dois hóspedes pagantes."
            );
        }

        if (
            totalHospedes >
            config.hospedagem.maximoHospedesCasa
        ) {
            return erro(
                "CAPACIDADE_EXCEDIDA",
                "Grupos acima de 20 pessoas estão sob consulta."
            );
        }

                // Identificação dos pacotes especiais

        const pacotes = obterPacotesNoPeriodo(entrada, saida);

        // Validação dos pacotes fechados

        for (const pacote of pacotes) {

            if (
                entrada > pacote.entrada ||
                saida < pacote.saida
            ) {
                return erro(
                    "PACOTE_INCOMPLETO",
                    `${pacote.nome} exige contratação do período completo.`,
                    { pacote }
                );
            }

            if (totalHospedes > pacote.maximoHospedes) {
                return erro(
                    "CAPACIDADE_PACOTE",
                    "A capacidade do pacote foi excedida."
                );
            }
        }

        // Validação da vigência comercial

        const ultimoDia = converterData(saida);
        ultimoDia.setUTCDate(ultimoDia.getUTCDate() - 1);

        const ultimaNoite = formatarData(ultimoDia);

        const pacoteFinal = obterPacote(ultimaNoite);

        const extensaoPermitida =
            pacoteFinal &&
            pacoteFinal.entrada <= config.vigenciaFim &&
            entrada <= pacoteFinal.entrada &&
            saida === pacoteFinal.saida;

        if (
            entrada < config.vigenciaInicio ||
            (
                ultimaNoite > config.vigenciaFim &&
                !extensaoPermitida
            )
        ) {
            return erro(
                "FORA_DA_VIGENCIA",
                "O período está fora da política comercial disponível."
            );
        }

        // Seleção das faixas tarifárias

        const faixa = obterFaixa(hospedesPagantes);

        const faixaFeriado = obterFaixa(
            Math.max(
                hospedesPagantes,
                config.hospedagem.minimoTarifarioFeriados
            )
        );

        if (!faixa || !faixaFeriado) {
            return erro(
                "FAIXA_INDISPONIVEL",
                "Não foi possível identificar a faixa tarifária."
            );
        }

        const detalhamento = [];
        const pacotesCobrados = new Set();

        let subtotal = 0;
        let baseDesconto = 0;

        const dataAtual = converterData(entrada);

        // Cálculo individual das diárias

        while (formatarData(dataAtual) < saida) {

            const data = formatarData(dataAtual);
            const classificacao = classificarDiaria(data);
            const categoria = classificacao.categoria;

           if (categoria === "pacote") {

    const pacote = classificacao.pacote;

            if (!pacotesCobrados.has(pacote.id)) {

                const valorPacote = pacote.cobrancaProporcional
                    ? Math.max(
                        pacote.valorMinimo,
                        Math.max(
                            hospedesPagantes,
                            pacote.minimoHospedesTarifarios
                        ) * pacote.valorPorHospede
                    )
                    : pacote.valor;

                if (!Number.isFinite(valorPacote) || valorPacote <= 0) {
                    return erro("TARIFA_INVALIDA", "Não foi possível calcular o valor do pacote.");
                }

                subtotal += valorPacote;

                detalhamento.push({
                    data: pacote.entrada,
                    saida: pacote.saida,
                    categoria: "pacote",
                    nome: pacote.nome,
                    diarias: pacote.noites,
                    valor: valorPacote
                });

                pacotesCobrados.add(pacote.id);
            }

            } else {

                const ehFeriado = categoria === "feriadoComum" ||
                    categoria === "feriadoValorizado";
                const valor = (ehFeriado ? faixaFeriado : faixa)[categoria];

                if (!Number.isFinite(valor) || valor <= 0) {
                    return erro("TARIFA_INVALIDA", "Não foi possível calcular a tarifa deste período.");
                }

                subtotal += valor;

                if (
                    config.regrasDesconto
                        .categoriasElegiveis.includes(categoria)
                ) {
                    baseDesconto += valor;
                }

                detalhamento.push({
                    data,
                    categoria,
                    nome: classificacao.nome,
                    diarias: 1,
                    valor
                });
            }

            dataAtual.setUTCDate(
                dataAtual.getUTCDate() + 1
            );
        }

        // Aplicação dos descontos

        const percentualDesconto =
            baseDesconto > 0
                ? obterDesconto(diarias)
                : 0;

        const valorDesconto = arredondar(
            baseDesconto * percentualDesconto
        );

        const total = arredondar(
            subtotal - valorDesconto
        );

        const pagamento = calcularPagamento(total);
        if (![subtotal, baseDesconto, percentualDesconto, valorDesconto,
            total, pagamento.sinal, pagamento.saldo, pagamento.caucao,
            pagamento.pagamentoInicial, pagamento.desembolsoTotal].every(Number.isFinite) || total <= 0) {
            return erro("CALCULO_INVALIDO", "Não foi possível calcular o orçamento. Entre em contato conosco.");
        }

        // Resultado final

        return {
            ok: true,
            versao: config.versao,
            entrada,
            saida,
            diarias,
            adultos,
            criancasPagantes,
            criancasIsentas,
            hospedesPagantes,
            totalHospedes,
            detalhamento,
            pacotes,
            subtotal: arredondar(subtotal),
            baseDesconto: arredondar(baseDesconto),
            percentualDesconto,
            valorDesconto,
            total,
            mediaDiaria: arredondar(total / diarias),
            pagamento
        };
    }

    // 9. FUNÇÕES PÚBLICAS

    return Object.freeze({
        calcularOrcamento,
        classificarDiaria,
        quantidadeDiarias,
        obterFaixa,
        obterDesconto,
        formatarMoeda
    });

})();
