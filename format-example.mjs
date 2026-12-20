import {format} from 'prettier';
export const formatSnippet = async html => (await format(html, {
  parser: 'html', printWidth: 92, htmlWhitespaceSensitivity: 'css',
  embeddedLanguageFormatting: 'off',
})).trimEnd();
