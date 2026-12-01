"use node";

import * as Sentry from "@sentry/node";
import { sentryDataCollection } from "../lib/sentry";
import type { Id } from "./_generated/dataModel";

const dsn = process.env.SENTRY_DSN;
const environment = process.env.SENTRY_ENVIRONMENT ?? "production";

if (dsn) {
  Sentry.init({
    dsn,
    environment,
    tracesSampleRate: environment === "development" ? 1 : 0.1,
    dataCollection: sentryDataCollection,
    integrations: (defaults) => [
      ...defaults.filter(({ name }) => name !== "OnUncaughtException" && name !== "OnUnhandledRejection"),
      Sentry.httpIntegration({ ignoreOutgoingRequests: () => true }),
      Sentry.nativeNodeFetchIntegration({ ignoreOutgoingRequests: () => true }),
    ],
    beforeBreadcrumb: () => null,
  });
}

export function captureAgentError(error: unknown, message: string) {
  const exception = new Error(message);
  if (error instanceof Error && error.stack) {
    const frames = error.stack.split("\n").filter((line) => /^\s+at /.test(line));
    if (frames.length) exception.stack = [exception.toString(), ...frames].join("\n");
  }
  Sentry.captureException(exception);
}

export async function monitorAgentRun(runId: Id<"runs">, run: (span: Sentry.Span) => Promise<void>) {
  await Sentry.withIsolationScope(async (scope) => {
    scope.setTag("runId", runId);

    try {
      await Sentry.startSpan({
        name: "invoke_agent Aisle",
        op: "gen_ai.invoke_agent",
        attributes: {
          runId,
          "gen_ai.operation.name": "invoke_agent",
          "gen_ai.agent.name": "Aisle",
        },
      }, async (span) => {
        try {
          await run(span);
        } catch (error) {
          captureAgentError(error, "Shopping agent action failed");
          throw error;
        }
      });
    } finally {
      if (dsn) await Sentry.flush(2000);
    }
  });
}
