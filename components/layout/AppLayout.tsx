import type { ReactNode } from "react";
import { APP_LAYOUT_CONTAINER_CLASSNAME } from "@/components/layout/constants";

type AppLayoutProps = {
  children: ReactNode;
};

export const AppLayout = ({ children }: AppLayoutProps) => {
  return <div className={APP_LAYOUT_CONTAINER_CLASSNAME}>{children}</div>;
};
