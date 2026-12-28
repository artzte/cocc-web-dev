// Week 6: shows what your form would send to a server.
//
// You don't need to edit this file. See README.md in examples/week6/ for the
// <dialog> markup it expects. Nothing you submit leaves the browser.

const form = document.querySelector('main form:not([method="dialog" i])')
const dialog = document.querySelector('dialog#form-confirmation')
const fieldList = document.querySelector('#submitted-fields')

if (!form || !dialog || !fieldList) {
  console.error(
    'form-confirmation.js needs a <form> inside <main>, a <dialog id="form-confirmation">, and a <dl id="submitted-fields"> inside that dialog.',
  )
} else {
  // The browser only fires "submit" once every field passes its validation
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    fieldList.replaceChildren()

    // FormData holds exactly what a server would receive: named fields only
    for (const [name, value] of new FormData(form, event.submitter)) {
      const term = document.createElement('dt')
      const details = document.createElement('dd')
      term.textContent = name
      // A file field's value is a File object, so show its file name
      details.textContent =
        (value instanceof File ? value.name : value) || '(empty)'
      fieldList.append(term, details)
    }

    if (!fieldList.hasChildNodes()) {
      const details = document.createElement('dd')
      details.textContent =
        'Nothing was sent. Check that each field has a name attribute.'
      fieldList.append(details)
    }

    dialog.showModal()
  })
}
