import { getKeyHandler, type CliRenderer, type ParsedKey } from "@opentui/core"

export function setupCommonDemoKeys(renderer: CliRenderer) {
    getKeyHandler().on("keypress", (key: ParsedKey) => {
      if (key.name === "`") {
        renderer.console.toggle()
      } else if (key.name === "t") {
        renderer.toggleDebugOverlay()
      }
    })
  }