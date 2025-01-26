import { plainToInstance } from "class-transformer";
import validateClass from "./validateClass.js";

const useDto = async <T extends object, U extends object>(
  newDtoClass: new () => T,
  data: U
): Promise<T> => {
  const dto = plainToInstance(newDtoClass, data);
  await validateClass(dto);
  return dto;
};

export default useDto;
