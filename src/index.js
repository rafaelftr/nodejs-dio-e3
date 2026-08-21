import prompt from "prompt";
import { mainPrompt } from "./prompts/prompt-main.js";
import { promptQRCode } from "./prompts/prompt-qrcode.js";
import createQRCode from "./services/qr-code/create.js";
import { generateRandomPassword } from "./services/password/password.js";
prompt.start();

(async function main() {
  prompt.get(mainPrompt, (err, result) => {
    if (err) {
      console.error("Erro ao obter a entrada do usuário:", err);
      return;
    }

    const selectedOption = result.selectOption;

    switch (selectedOption) {
      case "1":
        prompt.get(promptQRCode, async (err, result) => {
          if (err) {
            console.error("Erro ao obter a entrada do usuário:", err);
            return;
          }
          try {
            await createQRCode(result.data, result.type);
          } catch (error) {
            console.error("Erro ao gerar o QR Code:", error.message);
          }
        });
        break;
      case "2":
        console.log(`Senha gerada: ${generateRandomPassword()}`);
        break;
      default:
        console.log("Opção inválida.");
    }
  });
})();