import { Response } from "express";
import wrapAsync from "../../utils/wrapAsync.js";
import useDto from "../../utils/useDto.js";
import AuthRequest from "../../types/authRequest.js";
import ContentSearchService from "./contentSearchService.js";
import {
  ResponseContentSearchDto,
  SearchResultCardDto,
} from "./contentSearchDtos.js";
import { AppBadRequestError } from "../../utils/errors.js";

const contentSearchService = new ContentSearchService();

const contentSearchController = {
  search: async (req: AuthRequest, res: Response) => {
    const query = req.query.query as string;
    if (typeof query !== "string" || query.length < 3 || query.length > 100) {
      throw new AppBadRequestError(
        "Query must be a string between 3 and 100 characters."
      );
    }
    const ownerId = req.user!.id;

    const { cards, quickAnswer } = await contentSearchService.search(
      ownerId,
      query
    );

    const responseCards = await Promise.all(
      cards.map(async (card) => await useDto(SearchResultCardDto, card))
    );

    const response = await useDto(ResponseContentSearchDto, {
      quickAnswer,
      cards: responseCards,
    });

    res.json(response);
  },
};

export default wrapAsync(contentSearchController);
