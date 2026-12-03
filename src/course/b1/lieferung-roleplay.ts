import { l } from '../l10n'
import type { Roleplay } from '../types'

export const DELIVERY_ROLEPLAY: Roleplay = {
  title: l('Role-play: A late delivery', 'Rol yapma: Geciken teslimat', 'Rollenspiel: Eine verspätete Lieferung'),
  setup: l(
    'Your customer expects a delivery by 14:00. You are stuck in traffic and will arrive around 15:00. Call the customer and agree on what to do next.',
    'Müşteri teslimatı saat 14.00’e kadar bekliyor. Trafikte kaldın ve saat 15.00 civarında varacaksın. Müşteriyi ara ve bir sonraki adımı belirle.',
    'Der Kunde erwartet die Lieferung bis 14 Uhr. Du stehst im Stau und kommst gegen 15 Uhr an. Ruf den Kunden an und kläre, wie es weitergeht.',
  ),
  start: 'arrival',
  turns: {
    arrival: {
      line: 'Guten Tag. Schaffen Sie es mit der Lieferung bis 14 Uhr?',
      replies: [
        {
          text: 'Ich komme leider später.',
          feedback: l('You explain that you will be late. The customer still needs a time.', 'Gecikeceğini söylüyorsun. Müşterinin bir saat bilgisine daha ihtiyacı var.', 'Du kündigst die Verspätung an. Der Kunde braucht noch eine Uhrzeit.'),
          next: 'time',
        },
        {
          text: 'Leider schaffe ich es erst gegen 15 Uhr. Passt das für Sie?',
          feedback: l('You give an estimated time and ask if it works for the customer.', 'Tahmini varış saatini veriyor ve müşteriye uygun olup olmadığını soruyorsun.', 'Du nennst eine ungefähre Ankunftszeit und fragst, ob sie passt.'),
          next: 'call',
        },
      ],
    },
    time: {
      line: 'Wann genau kann ich mit Ihnen rechnen?',
      replies: [
        {
          text: 'Ich bin gegen 15 Uhr bei Ihnen. Passt das für Sie?',
          feedback: l('The customer can plan around the new time.', 'Müşteri yeni saate göre plan yapabilir.', 'Mit der neuen Uhrzeit kann der Kunde planen.'),
          next: 'call',
        },
      ],
    },
    call: {
      line: '15 Uhr passt. Könnten Sie mich kurz vorher anrufen?',
      replies: [
        {
          text: 'Ja, gern. Ich rufe Sie zehn Minuten vorher an.',
          feedback: l('You confirm what you will do and when.', 'Ne yapacağını ve ne zaman yapacağını netleştiriyorsun.', 'Du bestätigst, was du wann machst.'),
          next: 'confirmed',
        },
        {
          text: 'Ja, ich melde mich.',
          feedback: l('You agree to get in touch. The customer still needs to know whether you will call or send a message.', 'İletişime geçmeyi kabul ediyorsun. Müşteri arayacağını mı, mesaj mı yazacağını anlamak istiyor.', 'Du sagst zu, dich zu melden. Für den Kunden bleibt offen, ob du anrufst oder schreibst.'),
          next: 'method',
        },
      ],
    },
    method: {
      line: 'Rufen Sie mich an oder schicken Sie mir eine Nachricht?',
      replies: [
        {
          text: 'Ich rufe Sie zehn Minuten vorher an.',
          feedback: l('The customer now knows to expect a call.', 'Müşteri artık bir telefon beklemesi gerektiğini biliyor.', 'Der Kunde weiss jetzt, dass du anrufst.'),
          next: 'confirmed',
        },
      ],
    },
    confirmed: { line: 'Vielen Dank. Dann bis später!', replies: [] },
  },
  writing: {
    prompt: l(
      'Complete the message with a reason using these words: ich / im Stau / stehe.',
      'Mesajın neden bölümünü şu sözcükleri kullanarak tamamla: ich / im Stau / stehe.',
      'Ergänze die Nachricht mit diesen Wörtern: ich / im Stau / stehe.',
    ),
    stem: 'Ich komme später, weil …',
    answer: 'ich im Stau stehe',
    hint: l('After „weil“, put the conjugated verb at the end of the clause.', '„Weil“ ile başlayan yan cümlede çekimli fiili sona koy.', 'Nach „weil“ steht das konjugierte Verb am Ende des Nebensatzes.'),
  },
}
