import { Response } from "express";
import useDto from "../../utils/useDto.js";
import wrapAsync from "../../utils/wrapAsync.js";
import { AppNotFoundError, AppBadRequestError } from "../../utils/errors.js";
import AuthRequest from "../../types/authRequest.js";

import {
  CreateCardDto,
  UpdateCardDto,
  ResponseCardDto,
  SearchResponseCardDto,
} from "./cardDtos.js";
import { cardService, setService } from "../services.js";
import { answerQuery } from "../../utils/ai.js";

const cardController = {
  create: async (req: AuthRequest, res: Response) => {
    const body = await useDto(CreateCardDto, req.body);

    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }
    const card = await cardService.create({ ...body, set, owner: req.user! });

    res.json(await useDto(ResponseCardDto, card));
  },

  findAll: async (req: AuthRequest, res: Response) => {
    const set = await setService.find(req.params.setId);
    if (set.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Set");
    }
    const cards = await cardService.findAllBySet(set);

    const mappedCards = await Promise.all(
      cards.map(async (card) => await useDto(ResponseCardDto, card))
    );
    res.json(mappedCards);
  },

  update: async (req: AuthRequest, res: Response) => {
    const body = await useDto(UpdateCardDto, req.body);

    const card = await cardService.find(req.params.cardId);
    if (card.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Card");
    }
    const updatedCard = await cardService.update(card, body);

    res.json(await useDto(ResponseCardDto, updatedCard));
  },

  delete: async (req: AuthRequest, res: Response) => {
    const card = await cardService.find(req.params.cardId);
    if (card.owner.id !== req.user!.id) {
      throw new AppNotFoundError("Card");
    }
    await cardService.delete(card);

    res.sendStatus(204);
  },

  search: async (req: AuthRequest, res: Response) => {
    const query = req.query.query as string;
    if (!query || query.length < 3) {
      throw new AppBadRequestError("Query must be at least 3 characters long");
    }

    const cards = await cardService.search(req.user!.id, query);

    console.log("Quick answer:", await answerQuery(query, cards));

    const mappedCards = await Promise.all(
      cards.map(async (card) => await useDto(SearchResponseCardDto, card))
    );

    res.json(mappedCards);
  },
};

export default wrapAsync(cardController);
