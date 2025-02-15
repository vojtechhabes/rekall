import SetService from "./set/setService.js";
import CardService from "./card/cardService.js";
import AuthService from "./auth/authService.js";
import FolderService from "./folder/folderService.js";

const authService = new AuthService();
const setService = new SetService();
const cardService = new CardService();
const folderService = new FolderService();

export { authService, setService, cardService, folderService };
