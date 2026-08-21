import { handleQRCode } from "./handle.js";

export default async function createQRCode(data, type) {
	if (typeof data !== "string" || data.trim().length === 0) {
		throw new Error("O texto para o QR Code não pode ser vazio.");
	}

	return handleQRCode(data, type);
}