// Lint rule for phone links, loaded by .htmlvalidate.json. You don't need to edit this file.
//
// Allowed:
//   <a href="tel:+15555551234">(555) 555-1234</a>
//   <a href="tel:+1-555-555-1234">(555) 555-1234</a>
import { Rule } from 'html-validate'

const HREF_FORMAT = /^tel:\+1(\d{10}|-\d{3}-\d{3}-\d{4})$/
const TEXT_FORMAT = /\(\d{3}\) \d{3}-\d{4}/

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

      // Words around the number are fine, but the number itself must match
      const text = target.textContent.replace(/\s+/g, ' ')
      if (/\d/.test(text.replace(TEXT_FORMAT, ''))) {
        this.report(
          target,
          `Phone number "${text.trim()}" should be written like "(555) 555-1234"`,
        )
      }
    })
  }
}

export default {
  name: 'phone-links',
  rules: { 'phone-links/format': PhoneLinkFormat },
}
