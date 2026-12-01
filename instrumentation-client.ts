import * as Sentry from "@sentry/nextjs";
import { nextSentryOptions } from "./lib/sentry";

Sentry.init({
  ...nextSentryOptions,
  integrations: [
    Sentry.replayIntegration({
      maskAllText: true,
      maskAllInputs: true,
      blockAllMedia: true,
      block: ["iframe"],
    }),
  ],
  replaysSessionSampleRate: 0,
  replaysOnErrorSampleRate: 1,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
