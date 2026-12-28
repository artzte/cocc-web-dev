// Lint rule for phone links, loaded by .htmlvalidate.json. You don't need to edit this file.
//
// Allowed:
//   <a href="tel:+15555551234">(555) 555-1234</a>
//   <a href="tel:+1-555-555-1234">(555) 555-1234</a>
import { Rule } from 'html-validate'

const HREF_FORMAT = /^tel:\+1(\d{10}|-\d{3}-\d{3}-\d{4})$/
// A correctly written number, not preceded by "+1"
const TEXT_FORMAT = /(?<!\+1[\s.-]*)\(\d{3}\) \d{3}-\d{4}(?!\d)/g
// Anything else that looks like a phone number: seven or more digits in a row,
// allowing for spaces and punctuation between them
const OTHER_NUMBER = /\d(?:[\s().-]*\d){6,}/

// The linter sees raw entities, so treat non-breaking spaces and hyphens as plain ones
function normalize(text) {
  return text
    .replace(/&nbsp;|&#160;|&#xa0;/gi, ' ')
    .replace(/&#8209;|&#x2011;|\u2011/gi, '-')
    .replace(/\s+/g, ' ')
    .trim()
}

class PhoneLinkFormat extends Rule {
  setup() {
    this.on('element:ready', ({ target }) => {
      const href = target.getAttributeValue('href')
      if (!target.is('a') || !/^\s*tel:/i.test(href ?? '')) return

      if (!HREF_FORMAT.test(href)) {
        this.report(
          target,
          `Phone link href "${href}" should look like "tel:+15555551234" or "tel:+1-555-555-1234"`,
        )
      }

      // Other words and digits ("Call 24/7", "ext. 2") are fine around the number
      const text = normalize(target.textContent)
      if (OTHER_NUMBER.test(text.replace(TEXT_FORMAT, ''))) {
        this.report(
          target,
          `Phone number "${text}" should be written like "(555) 555-1234"`,
        )
      }
    })
  }
}

export default {
  name: 'phone-links',
  rules: { 'phone-links/format': PhoneLinkFormat },
}
