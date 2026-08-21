import QRCode from "qrcode";
import qrcodeTerminal from "qrcode-terminal";
import path from "node:path";

export const QR_CODE_IMAGE_PATH = path.resolve("qrcode.png");

async function createQRCodeImage(data) {
	await QRCode.toFile(QR_CODE_IMAGE_PATH, data);
	console.log(`QR Code salvo em: ${QR_CODE_IMAGE_PATH}`);
	return QR_CODE_IMAGE_PATH;
}

function printQRCodeTerminal(data) {
	qrcodeTerminal.generate(data, { small: true });
	return data;
}

export function selectQRCodeHandler(type) {
	switch (type) {
		case "1":
			return createQRCodeImage;
		case "2":
			return printQRCodeTerminal;
		default:
			throw new Error("Tipo de QR Code inválido. Escolha 1 ou 2.");
	}
}

export function handleQRCode(data, type) {
	return selectQRCodeHandler(type)(data);
}
