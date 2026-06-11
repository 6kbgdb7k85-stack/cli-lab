#!/usr/bin/env node 

import { program } from "commander";
import gameState from "../src/lib/state.js";
import { showMainMenue } from "../src/lib/gamelogic.js";

await showMainMenue(gameState);
program.parse(process.argv);