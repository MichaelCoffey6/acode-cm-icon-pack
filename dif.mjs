import files from "./Fi.json" with { type: 'json' }
import folders from "./Fol.json" with { type: 'json' }

import oF from "./my.icons/file-icons.json" with { type: 'json' }
import oFo from "./my.icons/folder-icons.json" with { type: 'json' }

const fff = []
const ooo = files.map(e => e.name)
  oF.forEach(({ name }, i) => !ooo.includes(name) ? fff.push(name) : null)
console.log(
  fff
);