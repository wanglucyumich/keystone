/**
 * Creates the Google Form that receives Keystone's in-app feedback, and emails you
 * every new message. Run it once:
 *
 *   1. Go to https://script.google.com and click "New project".
 *   2. Delete what is there, paste this whole file, and click Save.
 *   3. Choose the function "setup" at the top and click Run. Approve the permissions
 *      (Google will warn that the app is unverified because you wrote it: click
 *      Advanced → Go to project).
 *   4. Open "Execution log". Copy the line that starts with {"action": … and send it to
 *      Claude (or paste it into src/config/feedback.ts).
 *
 * Responses also collect in the form's Responses tab and in a linked Google Sheet.
 */

function setup() {
  var form = FormApp.create('Keystone feedback')
  form.setDescription('Messages sent from the feedback form inside the Keystone app.')
  form.setCollectEmail(false)
  form.setLimitOneResponsePerUser(false)
  form.setRequireLogin(false)

  var topic = form.addTextItem().setTitle('Topic')
  var language = form.addTextItem().setTitle('Language')
  var message = form.addParagraphTextItem().setTitle('Message').setRequired(true)
  var reply = form.addTextItem().setTitle('How to reply (optional)')

  // Keep a spreadsheet of every response.
  var sheet = SpreadsheetApp.create('Keystone feedback responses')
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId())

  // Email you each new message.
  ScriptApp.newTrigger('notify').forForm(form).onFormSubmit().create()

  // Work out the field ids the app needs by building a pre-filled link.
  var prefilled = form
    .createResponse()
    .withItemResponse(topic.createResponse('T'))
    .withItemResponse(language.createResponse('L'))
    .withItemResponse(message.createResponse('M'))
    .withItemResponse(reply.createResponse('R'))
    .toPrefilledUrl()
  var ids = {}
  prefilled.replace(/(entry\.\d+)=([TLMR])/g, function (_, entry, letter) {
    ids[letter] = entry
  })

  var config = {
    action: form.getPublishedUrl().replace(/\/viewform.*$/, '/formResponse'),
    topic: ids.T,
    language: ids.L,
    message: ids.M,
    reply: ids.R,
  }
  Logger.log('Form: ' + form.getEditUrl())
  Logger.log('Responses sheet: ' + sheet.getUrl())
  Logger.log(JSON.stringify(config))
}

function notify(event) {
  var lines = event.response.getItemResponses().map(function (item) {
    return item.getItem().getTitle() + ': ' + item.getResponse()
  })
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'New Keystone feedback',
    body: lines.join('\n\n'),
  })
}
