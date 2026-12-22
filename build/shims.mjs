// Browser stand-ins for the Node globals lib/yves.mjs uses (Buffer, process).
export { Buffer } from 'buffer'
export { default as process } from 'process/browser.js'
