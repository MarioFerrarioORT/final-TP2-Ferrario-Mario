import ConsoleMailService from "./mailService.js";

function createMailService() {
  return new ConsoleMailService();
}

export default createMailService;
