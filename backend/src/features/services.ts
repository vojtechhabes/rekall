import SetService from "./set/setService.js";
import CardService from "./card/cardService.js";
import AuthService from "./auth/authService.js";

const authService = new AuthService();
const setService = new SetService();
const cardService = new CardService();

export { authService, setService, cardService };
