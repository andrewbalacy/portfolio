export type CompanionId = "bruno" | "jasmine";

interface Companion {
  id: CompanionId;
  name: string;
  breed: string;
}

/** Andrew's dogs. Each has a sprite sheet at public/companions/<id>.png. */
export const COMPANIONS: Companion[] = [
  { id: "bruno", name: "Bruno", breed: "Australian Shepherd" },
  { id: "jasmine", name: "Jasmine", breed: "Pitbull Mastiff" },
];
