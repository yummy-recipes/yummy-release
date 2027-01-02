import { ApiCheck, AssertionBuilder, Frequency } from "checkly/constructs";
import { yummyGroup } from "./group";

new ApiCheck("release-healthcheck", {
  name: "Release healthcheck",
  frequency: Frequency.EVERY_5M,
  group: yummyGroup,
  request: {
    url: "https://yummy-release.ertrzyiks.me/",
    method: "GET",
    assertions: [
      AssertionBuilder.statusCode().equals(200),
      AssertionBuilder.textBody().equals("OK"),
    ],
  },
});
