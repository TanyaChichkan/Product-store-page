import type { ThemeConfig } from "@/lib/theme/types/themeCssTypes";
import type { NextApiRequest, NextApiResponse } from "next";
import { getRandomTheme } from "@/lib/theme/utils/themeSelect";

export type ThemeApiErrorBody = {
  message: string;
};

const handler = (req: NextApiRequest, res: NextApiResponse<ThemeConfig | ThemeApiErrorBody>) => {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ message: "Method Not Allowed" });
    return;
  }

  const theme = getRandomTheme();
  res.status(200).json(theme);
};

export default handler;
