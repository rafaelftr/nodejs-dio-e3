# Node.js DIO E3

CLI para gerar QR Codes e senhas aleatórias usando Node.js.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalação

```bash
npm install
```

## Uso

Inicie o programa com:

```bash
npm start
```

Escolha uma das opções:

1. **Gerar QR Code**
   - Informe um texto ou URL.
   - Escolha `1` para salvar o QR Code como `qrcode.png` na pasta do projeto.
   - Escolha `2` para exibir o QR Code diretamente no terminal.
2. **Gerar senha aleatória**
   - Cria uma senha segura com 16 caracteres, usando letras, números e símbolos.

## Testes

Execute a suíte de testes com:

```bash
npm test
```

## Estrutura

```text
src/
├── index.js
├── prompts/
│   ├── prompt-main.js
│   └── prompt-qrcode.js
└── services/
    ├── password/
    │   └── password.js
    └── qr-code/
        ├── create.js
        └── handle.js
```

## Tecnologias

- Node.js com ES Modules
- `prompt` para interação no terminal
- `qrcode` para gerar imagens
- `qrcode-terminal` para exibir QR Codes no terminal
- `node:crypto` para gerar senhas aleatórias
