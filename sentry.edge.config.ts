import * as Sentry from "@sentry/nextjs";
import { nextSentryOptions } from "./lib/sentry";

Sentry.init(nextSentryOptions);
