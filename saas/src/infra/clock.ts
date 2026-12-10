import type { IdeaId } from "../domain/ids.ts";

export const newIdeaId = (): IdeaId => crypto.randomUUID() as IdeaId;
