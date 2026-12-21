import type { ServicePage } from "./service-pages";
export type Direction = {
  service: ServicePage["id"];
  title: string;
  description: string;
};
// The three things Darasoft is hired for. Design, testing, hosting and
// support are part of each one, so they are not listed separately.
export const directions: readonly Direction[] = [
  {
    service: "web",
    title: "Web platforms",
    description:
      "Internal platforms, client portals and company websites, built with mainstream, well-documented technology.",
  },
  {
    service: "mobile",
    title: "Mobile apps",
    description:
      "iOS and Android apps for customers or for your own staff, including apps that must keep working without signal.",
  },
  {
    service: "commerce",
    title: "Online stores",
    description:
      "Stores built around how you sell: product catalogue, payments, delivery and an admin your team can run on its own.",
  },
];
