import chalk from "chalk";
export const mainPrompt = [
    {
        name: "selectOption",
        description: chalk.blue.bold("Escolha uma opção (1 - Gerar QR Code, 2 - Gerar Senha Aleatória)"),
        required: true,
        pattern: /^[12]$/,
        message: chalk.red("Opção inválida. Digite 1 ou 2."),
    }
]