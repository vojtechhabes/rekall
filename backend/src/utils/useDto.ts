import { plainToInstance } from "class-transformer";
import validateClass from "./validateClass.js";

const useDto = async <T extends object>(
  newDtoClass: new () => T,
  data: T
): Promise<T> => {
  const dto = plainToInstance(newDtoClass, data);
  await validateClass(dto);
  return dto;
};

export default useDto;
