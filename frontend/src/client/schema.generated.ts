// gerado de backend/openapi.json por `npm run generate-client`: não edite à mão
export interface paths {
    "/vivo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Alive */
        get: operations["alive_vivo_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/receber": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * Receive Page
         * @description Outro site pode abrir este endereço com um progresso inventado.
         *     Por isso ele só entra junto da chave, que o abrir.py lê do disco.
         */
        get: operations["receive_page_receber_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/receber": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Receive */
        post: operations["receive_api_receber_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/progresso": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Progress */
        get: operations["get_progress_api_progresso_get"];
        /** Put Progress */
        put: operations["put_progress_api_progresso_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/eventos": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Post Events */
        post: operations["post_events_api_eventos_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/terminou": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * Finished
         * @description Fim de aula, revisão ou treino. Marca a revisão e o edital, e a ficha é atualizada por trás, sem prender a tela.
         */
        post: operations["finished_api_terminou_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/plano": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Plan */
        get: operations["get_plan_api_plano_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/orientacao": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Orientation */
        post: operations["orientation_api_orientacao_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/conversa": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Conversation */
        post: operations["conversation_api_conversa_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/avaliar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Rate */
        post: operations["rate_api_avaliar_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/treino": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Training */
        get: operations["get_training_api_treino_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/como-estou": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Overview */
        get: operations["overview_api_como_estou_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/anotacao/{id}/discordo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Disagree */
        post: operations["disagree_api_anotacao__id__discordo_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** Alive */
        Alive: {
            /** Estudo */
            estudo: boolean;
            /** Versao */
            versao: number;
        };
        /** Arrival */
        Arrival: {
            /**
             * Aulas
             * @default {}
             */
            aulas: {
                [key: string]: {
                    [key: string]: unknown;
                };
            };
            /**
             * Edital
             * @default {}
             */
            edital: {
                [key: string]: number;
            };
            /**
             * Eventos
             * @default []
             */
            eventos: components["schemas"]["Event"][];
        };
        /** Beaten */
        Beaten: {
            /** Texto */
            texto: string;
            /** Ate */
            ate: string;
        };
        /** Concept */
        Concept: {
            /** Id */
            id: string;
            /** Nome */
            nome: string;
            /** Aula */
            aula: string;
            /** Materia */
            materia: string;
            /**
             * Estado
             * @enum {string}
             */
            estado: "voltar" | "melhorando" | "firmou";
            /** Grau */
            grau: number;
            /** Maximo */
            maximo: number;
            /** Respostas */
            respostas: number;
            /** Certas */
            certas: number;
            /** Ultima */
            ultima: string;
            /** Esqueceu */
            esqueceu: boolean;
            /** Volta */
            volta: boolean;
            /** Seguidos */
            seguidos: number;
            tendencia: components["schemas"]["Trend"] | null;
            /** Treina */
            treina: boolean;
            anotacao: components["schemas"]["Note"] | null;
            venceu: components["schemas"]["Beaten"] | null;
        };
        /** Event */
        Event: {
            /** Id */
            id: string;
            /** Dia */
            dia: string;
            /** Quando */
            quando: number;
            /** Aula */
            aula: string;
            /**
             * Tipo
             * @enum {string}
             */
            tipo: "resposta" | "outro_jeito";
            /** Alvo */
            alvo?: string | null;
            /** Certo */
            certo?: boolean | null;
            /**
             * Repete
             * @default false
             */
            repete: boolean;
            /**
             * Modo
             * @default aula
             * @enum {string}
             */
            modo: "aula" | "revisao" | "erros" | "treino";
            /**
             * Dica
             * @default 0
             */
            dica: number;
            /** Conceito */
            conceito?: string | null;
            /** Escolhida */
            escolhida?: string | null;
        };
        /** Events */
        Events: {
            /** Eventos */
            eventos: components["schemas"]["Event"][];
        };
        /** Finish */
        Finish: {
            /** Aula */
            aula?: string | null;
            /**
             * Modo
             * @default aula
             * @enum {string}
             */
            modo: "aula" | "revisao" | "erros";
            /**
             * Erros
             * @default 0
             */
            erros: number;
        };
        /** Finished */
        Finished: {
            /**
             * Situacao
             * @enum {string}
             */
            situacao: "estudou" | "refez" | "cedo" | "firmou" | "nao_firmou" | "erros";
            /** Dias */
            dias: number | null;
            /** Estado */
            estado: {
                [key: string]: unknown;
            };
            /** Edital */
            edital: {
                [key: string]: number;
            };
            /** Quando */
            quando: number;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /** Message */
        Message: {
            /** Pergunta */
            pergunta: string;
            /**
             * Momento
             * @enum {string}
             */
            momento: "antes" | "depois";
            /** Texto */
            texto: string;
            /** Conversa */
            conversa?: number | null;
            /** Resposta */
            resposta?: string | null;
        };
        /** Note */
        Note: {
            /** Id */
            id: number;
            /** Texto */
            texto: string;
            /** Desde */
            desde: string;
            /** Provas */
            provas: components["schemas"]["Proof"][];
        };
        /** Ok */
        Ok: {
            /** Ok */
            ok: boolean;
        };
        /** Option */
        Option: {
            /** Aula */
            aula: string;
            /** Nome */
            nome: string;
            /** Materia */
            materia: string;
            /** Erros */
            erros: string[];
            /**
             * Tipo
             * @enum {string}
             */
            tipo: "revisar" | "erros" | "continuar" | "nova";
            /** Motivo */
            motivo: string;
            /** Botao */
            botao: string;
            /** Link */
            link: string;
        };
        /** Orientation */
        Orientation: {
            opcao: components["schemas"]["Option"];
            /** Motivo */
            motivo: string;
            /** Dica */
            dica: string;
            /**
             * Causa
             * @enum {string}
             */
            causa: "nao_sabia" | "confundiu" | "pegadinha" | "sem_dados";
            /** Chamada */
            chamada: number;
        };
        /** Overview */
        Overview: {
            /** Voltar */
            voltar: components["schemas"]["Concept"][];
            /** Melhorando */
            melhorando: components["schemas"]["Concept"][];
            /** Firmou */
            firmou: components["schemas"]["Concept"][];
            /** Dias */
            dias: number;
            /** Respostas */
            respostas: number;
        };
        /** Plan */
        Plan: {
            /** Opcoes */
            opcoes: components["schemas"]["Option"][];
            /** Erros */
            erros: boolean;
            /** Treino */
            treino: number;
            /** Feita */
            feita: string | null;
        };
        /**
         * Progress
         * @description Por aula: p (passo em que parou), r (respostas do meio), feito, rev, n. No edital: assunto -> 1 ou 2.
         */
        Progress: {
            /** Aulas */
            aulas: {
                [key: string]: {
                    [key: string]: unknown;
                };
            };
            /** Edital */
            edital: {
                [key: string]: number;
            };
            /** Quando */
            quando: number;
        };
        /** ProgressUpdate */
        ProgressUpdate: {
            /** Aulas */
            aulas: {
                [key: string]: {
                    [key: string]: unknown;
                };
            };
            /** Edital */
            edital: {
                [key: string]: number;
            };
            /** Quando */
            quando: number;
            /** Base */
            base?: number | null;
        };
        /** Proof */
        Proof: {
            /** Dia */
            dia: string;
            /** Pergunta */
            pergunta: string;
            /** Marcou */
            marcou: string;
            /** Certa */
            certa: string;
        };
        /** Rating */
        Rating: {
            /** Chamada */
            chamada: number;
            /** Ajudou */
            ajudou: boolean;
        };
        /** Reply */
        Reply: {
            /** Conversa */
            conversa: number;
            /** Chamada */
            chamada: number;
            /** Dica */
            dica: number;
            /** Acabou */
            acabou: boolean;
            /** Mensagem */
            mensagem: string;
            /** Entendeu */
            entendeu: boolean;
        };
        /** Training */
        Training: {
            /** Questoes */
            questoes: components["schemas"]["TrainingQuestion"][];
        };
        /** TrainingQuestion */
        TrainingQuestion: {
            /** Aula */
            aula: string;
            /** Alvo */
            alvo: string;
            /** Conceito */
            conceito: string;
            /** Grau */
            grau: number;
            /** Uso */
            uso: string;
            /** Origem */
            origem: string;
            /** Texto */
            texto: string;
            /** Certa */
            certa: string;
            /** Porque */
            porque: string;
            /** Explicar */
            explicar: boolean;
        };
        /** Trend */
        Trend: {
            /** Antes */
            antes: number;
            /** Agora */
            agora: number;
            /** De */
            de: number;
        };
        /** ValidationError */
        ValidationError: {
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
            /** Input */
            input?: unknown;
            /** Context */
            ctx?: Record<string, never>;
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    alive_vivo_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Alive"];
                };
            };
        };
    };
    receive_page_receber_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "text/html": string;
                };
            };
        };
    };
    receive_api_receber_post: {
        parameters: {
            query?: never;
            header?: {
                "x-chave"?: string;
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Arrival"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_progress_api_progresso_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Progress"];
                };
            };
        };
    };
    put_progress_api_progresso_put: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ProgressUpdate"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    post_events_api_eventos_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Events"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    finished_api_terminou_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["Finish"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Finished"] | components["schemas"]["Ok"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_plan_api_plano_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Plan"];
                };
            };
        };
    };
    orientation_api_orientacao_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Orientation"];
                };
            };
        };
    };
    conversation_api_conversa_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Message"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Reply"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    rate_api_avaliar_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["Rating"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_training_api_treino_get: {
        parameters: {
            query?: {
                c?: string | null;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Training"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    overview_api_como_estou_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Overview"];
                };
            };
        };
    };
    disagree_api_anotacao__id__discordo_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Ok"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}
