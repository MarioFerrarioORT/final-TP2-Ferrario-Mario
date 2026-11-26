// Contrato: enviar({ asunto, cuerpo })
class ConsoleMailService {
  async enviar({ asunto, cuerpo }) {
    console.log(`[MAIL] ${asunto}\n       ${cuerpo}`);
  }
}

export default ConsoleMailService;
