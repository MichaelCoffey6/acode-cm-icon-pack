import plugin from "./plugin.json" with { type: 'json' };
import icons from "./icons-list/file-icons.json" with { type: 'json' };
import folder_icons from "./icons-list/folder-icons.json" with { type: 'json' };

/** @type {{ join (...args: string[]): string }} */
const Url = acode.require('Url')
const icons_url = Url.join(`https://localhost/__cdvfile_files-external__/plugins`, plugin.id, `icons`)

const icon_style = icons
  .map(({ name, file_name, file_extensions }) => (
    create_styles(
      false,
      name,
      `.file.file_type_${name}`,
      
      file_name?.map(_file_name => `.tile[data-name="${_file_name}"]  > .file`) ?? [],
      
      file_extensions?.map(file_extension => `.tile[data-name$=".${file_extension}"]  > .file`) ?? []
    )
  )).flat(Infinity).join('\n');

const folder_icon_style = [
  create_styles(
    true,
    "folder",
    `.list.collapsible.hidden > div[data-type="root"] > .icon.folder`,
    `.list.collapsible.hidden > div.tile[data-name][data-type="dir"] > .icon.folder`,
    `#file-browser > ul > li.tile[data-type="dir"]  > .icon.folder`,
    `#file-browser > ul > li.tile[data-type="directory"]  > .icon.folder`,
  ),

  create_styles(
    true,
    "folder-open",
    `.list.collapsible > div[data-type="root"] > .icon.folder`,
    `.list.collapsible > div.tile[data-name][data-type="dir"] > .icon.folder`,
  ),

  folder_icons.map(({ name, folder_name }) => folder_name.map(
    (val) => ([
      create_styles(
        true,
        name,
        `#file-browser > ul > li.tile[data-type="directory"][data-name="${val}"] > .icon.folder`,
        `#file-browser > ul > li.tile[data-type="dir"][data-name="${val}"] > .icon.folder`,
        `.list.collapsible.hidden > div.tile[data-name="${val}"][data-type="dir"] > .icon.folder`,
      ),

      create_styles(
        true,
        `${name}-open`,
        `.list.collapsible > div.tile[data-name="${val}"][data-type="dir"] > span.icon.folder`,
      ),
    ])
  ))
].flat(Infinity).join("\n")

/** @param {string[]} classNames */
function create_styles(is_folder = false, name = '', ...classNames) {
  const selectors = classNames
    .flat(Infinity)
    .map(className => className.concat('::before'))
    .join(', ');
  
  return `${selectors} {
    display: inline-block;
    content: '' !important;
    background-image: url("${icons_url}/${is_folder ? 'folders/' : ''}${name}.svg") !important;
    background-size: contain;
    background-repeat: no-repeat;
    height: 1em;
    width: 1em;
  }`;
}

class material {
  async init() {
    this.icon_style = Object.assign(document.createElement('style'), { innerHTML: icon_style })
    this.folder_icon_style = Object.assign(document.createElement('style'), { innerHTML: folder_icon_style });
    document.head.append(this.icon_style, this.folder_icon_style);
  }

  async destroy() {
    this.icon_style.remove();
    this.folder_icon_style.remove();
  }
}

if (window.acode) {
  const Instance = new material();
  acode.setPluginInit(plugin.id, () => Instance.init());
  acode.setPluginUnmount(plugin.id, () => Instance.destroy());
}