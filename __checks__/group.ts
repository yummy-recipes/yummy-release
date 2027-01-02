import { CheckGroupV2 } from "checkly/constructs";

export const yummyGroup = new CheckGroupV2("yummy-group", {
  name: "Yummy",
  locations: ["eu-west-1"],
  tags: ["production"],
});
