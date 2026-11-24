#!/usr/bin/env node

// Runs the plugin as a standalone CLI, for development and testing only. Users
// install the plugin into the mittwald CLI with "mw plugins install zerodeploy".
import oclif from "@oclif/core";
import { handleError } from "@mittwald/cli";

oclif
  .run(process.argv.slice(2), import.meta.url)
  .then(async () => {
    await oclif.flush();
    process.exit(0);
  })
  .catch(handleError);
