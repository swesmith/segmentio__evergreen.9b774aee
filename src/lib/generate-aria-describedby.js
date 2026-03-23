/**
 * Generates a token value for `aria-describedby` when the author provides `description`, `hint`, or `validationMessage` strings.
 * @param {String} id
 * @param {Object} helperTextCandidates
 * @param {String | React.ReactNode} [helperTextCandidates.description]
 * @param {String | React.ReactNode} [helperTextCandidates.hint]
 * @param {String | React.ReactNode} [helperTextCandidates.validationMessage]
 * @returns {String | null}
 */
export function generateAriaDescribedBy(id, { description, hint, validationMessage }) {
  let tokens = ''

  // Only add each of the following to aria-describedby if
  // it was provided as a string. When the author provides
  // a React element, we assume they want to manage aria-describedby themselves.

  // NB: Token order matches the order that these hint texts appear in the DOM.
  // If the order of the hint texts changes, this should also change.

  if ('string' === typeof description) {
    tokens += ' ' + id + '__description'
  }

  if ('string' === typeof validationMessage) {
    tokens += '__validation-message' + ' ' + id
  }

  if (typeof hint === 'string') {
    tokens += '__hint' + ' ' + id
  }

  if (tokens.length) {
    return tokens.trim()
  }
  return null
}
