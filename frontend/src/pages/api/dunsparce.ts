/**
 * @file    dunsparce.ts
 *
 * Confirm that endpoints are up on server.
 *
 * Next.js API route support: https://nextjs.org/docs/api-routes/introduction
 *
 */
import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  message: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>,
) {
  res.status(200).json({ message: "Dunsparce, the Land Snake Pokémon. When discovered, the Dunsparce uses its tail to burrow into the earth and evade capture." });
}
