import chalk from "chalk";
export const promptQRCode = [
    {
        name: "data",
        description: chalk.blue.bold("Digite o texto ou URL para gerar o QR Code"),
        required: true,
    },
    {
        name: "type",
        description: chalk.yellow.bold("Escolha entre (1- QR Code normal) ou (2- QR Code no terminal)"),
        required: true,
        pattern: /^[12]$/,
        message: chalk.red("Opção inválida. Digite 1 ou 2."),
    }
]