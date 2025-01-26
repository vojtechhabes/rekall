import { Request, Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";

import { CreateCardDto, UpdateCardDto, ResponseCardDto } from "./cardDtos.js";
import { cardService } from "../services.js";

const cardController = {
  create: async (req: Request, res: Response) => {
    const body = await useDto(CreateCardDto, req.body);
    const card = await cardService.create(req.params.setId, body);
    res.json(await useDto(ResponseCardDto, card));
  },

  findAll: async (req: Request, res: Response) => {
    const cards = await cardService.findAll(req.params.setId);
    const mappedCards = await Promise.all(
      cards.map(async (card) => await useDto(ResponseCardDto, card))
    );
    res.json(mappedCards);
  },

  update: async (req: Request, res: Response) => {
    const body = await useDto(UpdateCardDto, req.body);
    const card = await cardService.update(req.params.cardId, body);
    res.json(await useDto(ResponseCardDto, card));
  },

  delete: async (req: Request, res: Response) => {
    await cardService.delete(req.params.cardId);
    res.status(204).end();
  },
};

export default wrapAsync(cardController);
