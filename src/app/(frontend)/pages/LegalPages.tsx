'use client'

import type { ReactNode } from 'react'
import { accountsConfig } from '@/config/accounts'
import { operator } from '@/config/operator'
import { FeedbackForm } from '../components/FeedbackForm'
import { Icon } from '../components/Icon'
import { ExternalLink, PageHeader } from '../components/PageHeader'
import { useFormatDate, useI18n } from '../i18n/I18nProvider'
import type { Page } from './types'

function LegalShell({
  eyebrow,
  title,
  summary,
  children,
}: {
  eyebrow: string
  title: string
  summary: string
  children: ReactNode
}) {
  const { t, language } = useI18n()
  const formatDate = useFormatDate()
  return (
    <article className="legal-page">
      <PageHeader eyebrow={eyebrow} title={title} description={summary} />
      <p className="legal-meta">
        {t('Effective date:')} <span>{formatDate(operator.effectiveDate)}</span>
      </p>
      {language !== 'en' && (
        <p className="legal-translation-note" role="note">
          <Icon name="globe" size={16} />
          {t(
            'This page may have been translated automatically. If the translation differs from the English version, the English version applies.',
          )}
        </p>
      )}
      <div className="legal-body">{children}</div>
    </article>
  )
}

function Contact() {
  const { t } = useI18n()
  return (
    <ul className="contact-list">
      <li>
        <strong>{t('Operator')}</strong>{' '}
        <span translate="no">{operator.name || t('The Keystone team')}</span>
      </li>
      {operator.contactEmail && (
        <li>
          <strong>{t('Email')}</strong>{' '}
          <a href={`mailto:${operator.contactEmail}`} translate="no">
            {operator.contactEmail}
          </a>
        </li>
      )}
      {!operator.contactEmail && (
        <li>
          <strong>{t('Contact us')}</strong>{' '}
          <a href="#/language-help" onClick={() => window.setTimeout(() => document.getElementById('language-feedback')?.scrollIntoView(), 50)}>
            {t('Send us a message with the feedback form')}
          </a>
        </li>
      )}
      {operator.mailingAddress && (
        <li>
          <strong>{t('Mail')}</strong> <span translate="no">{operator.mailingAddress}</span>
        </li>
      )}
      <li>
        <strong>{t('Deaf or hard of hearing')}</strong> {t('Use your preferred relay service, or dial 711.')}
      </li>
    </ul>
  )
}

export function PrivacyPolicyPage({ go }: { go: (page: Page) => void }) {
  const { t } = useI18n()
  return (
    <LegalShell
      eyebrow={t('Privacy Policy')}
      title={t('How Keystone handles your information')}
      summary={t(
        'Short version: your settings stay on your device, text you translate is not saved, and we never sell your information.',
      )}
    >
      <section>
        <h2>{t('About this policy')}</h2>
        <p>
          {t(
            'Keystone is a free tool that helps people understand medical instructions and find affordable care. It is not a healthcare provider and does not keep medical records. This policy explains what information Keystone handles, why, and the choices you have.',
          )}
        </p>
        <p>
          {t(
            'If a doctor, clinic, or health plan gave you Keystone, their own Notice of Privacy Practices may also apply.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Information that stays on your device')}</h2>
        <p>
          {t(
            'Keystone saves a few preferences in your browser’s local storage so the app works the way you set it up: your languages, your answers to the three welcome questions, your accessibility settings, whether you finished the tour, and when you agreed to the translation notice.',
          )}
        </p>
        <p>
          {t(
            'This information never leaves your device and is never sent to us. You can delete all of it at any time from Settings, or by clearing this site’s data in your browser.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Text you choose to translate')}</h2>
        <p>
          {t(
            'When you select “Simplify & Translate,” Keystone rewrites the text in plain English and translates it on your device. The text is not sent to Keystone’s server or to a translation company.',
          )}
        </p>
        <p>
          {t(
            'Depending on your browser, the translation is done by the translator built into Chrome or Edge, or by an open-source translation model (OPUS-MT) that runs in your browser. The first time you use a language, your browser downloads the files it needs from Google (for the built-in translator), Hugging Face, or jsDelivr. These downloads never include your text.',
          )}
        </p>
        <p>
          {t(
            'Before you translate, Keystone asks for your agreement and checks the text for personal details such as names, phone numbers, and record numbers, so you can remove them.',
          )}
        </p>
        <p>
          {t(
            'If your browser cannot translate into your language, Keystone offers to copy the plain-English version so you can paste it into Google Translate yourself. If you do, Google receives that text under its own privacy policy.',
          )}
        </p>
      </section>
      {accountsConfig && (
        <section>
          <h2>{t('If you create an account')}</h2>
          <p>
            {t(
              'An account is optional. It stores your email address and a locked copy of your saved info (settings, medical info and saved translations) with our account provider, Supabase.',
            )}
          </p>
          <p>
            {t(
              'Your saved info is encrypted on your device with a key made from your password before it is sent, and your password itself is never sent. Keystone and Supabase cannot read your saved info. If you forget your password, it cannot be recovered.',
            )}
          </p>
          <p>
            {t(
              'You can delete your account and everything in it at any time from the account page. Without an account, you can make a few free translations; the count is kept only on your device.',
            )}
          </p>
        </section>
      )}
      <section>
        <h2>{t('Technical information')}</h2>
        <p>
          {t(
            'Like every website, our hosting provider receives your IP address and basic request details, such as your browser type and the time of the request, so it can deliver the app and protect it from abuse. Standard server logs never include the text you translate.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('What we never do')}</h2>
        <ul>
          <li>{t('We do not sell or rent your information.')}</li>
          <li>{t('We do not show ads or share information for advertising.')}</li>
          <li>{t('We do not use tracking cookies, pixels, or analytics tools.')}</li>
          <li>
            {accountsConfig
              ? t('We do not build profiles about you, and we cannot read what you save to an account.')
              : t('We do not create accounts or profiles about you.')}
          </li>
        </ul>
      </section>
      <section>
        <h2>{t('Service providers')}</h2>
        <p>{t('We use these service providers, only to run Keystone:')}</p>
        <ul>
          <li>
            <strong translate="no">Figma, Inc.</strong> — {t('hosts the Keystone website and server.')}
          </li>
          <li>
            <strong translate="no">Hugging Face, Inc.</strong> —{' '}
            {t('hosts the open-source translation model files your browser downloads. It receives your IP address, never your text.')}
          </li>
          <li>
            <strong translate="no">jsDelivr</strong> —{' '}
            {t('delivers the translation software your browser downloads. It receives your IP address, never your text.')}
          </li>
          {accountsConfig && (
            <li>
              <strong translate="no">Supabase, Inc.</strong> —{' '}
              {t('stores accounts: email addresses and locked saved info that it cannot read.')}
            </li>
          )}
        </ul>
      </section>
      <section>
        <h2>{t('HIPAA')}</h2>
        <p>
          {t(
            'Keystone is offered directly to the public, not on behalf of a doctor, hospital, or health plan, so HIPAA generally does not apply to it. We still follow HIPAA-style safeguards: we collect as little as possible and translate on your device, so we never receive what you translate.',
          )}
        </p>
        <p>
          {t(
            'If you live in Washington, Nevada, Connecticut, or another state with a consumer health data law, also read our Consumer Health Data Privacy Policy.',
          )}{' '}
          <button className="text-link" onClick={() => go('health-data')} type="button">
            {t('Consumer Health Data Privacy Policy')}
          </button>
        </p>
      </section>
      <section>
        <h2>{t('Your choices and rights')}</h2>
        <p>
          {t(
            'You can delete everything Keystone saved on your device from Settings. Depending on where you live, you may also have the right to ask what information we have about you, to correct or delete it, to withdraw consent, and to appeal our decision. Because Keystone does not keep information about you on its servers, there is usually nothing for us to provide, but we will always answer your request.',
          )}
        </p>
        <p>{t('We will not treat you differently for using any of these rights.')}</p>
      </section>
      <section>
        <h2>{t('Children')}</h2>
        <p>
          {t(
            'Keystone is not intended for children under 13, and we do not knowingly collect information from them. Teens should use Keystone with a parent or guardian.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Security and breach notification')}</h2>
        <p>
          {t(
            'Keystone uses encrypted connections, strict browser security settings, request limits, and keeps no copies of translated text. No system is perfectly secure. If a breach ever affects your information, we will notify you and the authorities as the law requires, including under the FTC Health Breach Notification Rule where it applies.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Changes to this policy')}</h2>
        <p>
          {t(
            'If we change this policy, we will post the new version here with a new effective date. If a change affects how your information is handled, we will tell you in the app and ask for your agreement again where required.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Contact us')}</h2>
        <Contact />
      </section>
    </LegalShell>
  )
}

export function HealthDataPolicyPage() {
  const { t } = useI18n()
  return (
    <LegalShell
      eyebrow={t('Consumer Health Data Privacy Policy')}
      title={t('Your health data rights')}
      summary={t(
        'Required by the Washington My Health My Data Act and similar laws in Nevada, Connecticut, and other states.',
      )}
    >
      <section>
        <h2>{t('Health data Keystone handles')}</h2>
        <ul>
          <li>
            {t(
              'Health-related text you choose to translate, such as medical instructions, medicine names, or symptoms. Keystone receives this only when you ask for a translation, and does not keep it.',
            )}
          </li>
          <li>
            {t(
              'Your answers to the welcome questions, such as the kind of help you need and whether you have insurance. These stay on your device and are never sent to us.',
            )}
          </li>
        </ul>
      </section>
      <section>
        <h2>{t('Why we use it')}</h2>
        <p>
          {t(
            'Only to give you the translation or personalized home page you asked for. We do not use health data for any other purpose.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Where it comes from')}</h2>
        <p>{t('Only from you. We do not buy or receive health data from anyone else.')}</p>
      </section>
      <section>
        <h2>{t('Who we share it with')}</h2>
        <p>
          {t(
            'Keystone does not receive or share the text you translate, because translation happens on your device. We do not share health data with any company, affiliate, or person. We do not sell health data.',
          )}
        </p>
        {accountsConfig && (
          <p>
            {t(
              'If you create an account, your saved info is stored with Supabase in a locked form that neither Keystone nor Supabase can read.',
            )}
          </p>
        )}
      </section>
      <section>
        <h2>{t('Your consent')}</h2>
        <p>
          {t(
            'Keystone asks for your agreement before your first translation. You can withdraw your agreement at any time by deleting your data in Settings; Keystone will ask again before the next translation.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Your rights')}</h2>
        <ul>
          <li>{t('Confirm whether we collect, share, or sell your health data.')}</li>
          <li>{t('Get a list of the third parties we shared it with.')}</li>
          <li>{t('Ask us to delete your health data.')}</li>
          <li>{t('Withdraw your consent.')}</li>
          <li>{t('Appeal if we deny your request.')}</li>
        </ul>
        <p>
          {operator.contactEmail
            ? t(
                'To use these rights, email us using the details below. We will respond within 45 days. If we deny your request, reply with the word “Appeal” and we will review it again. If you are still not satisfied, you can contact your state’s Attorney General.',
              )
            : t(
                'To use these rights, send us a message with the feedback form and include a way to reach you. We will respond within 45 days. If we deny your request, reply with the word “Appeal” and we will review it again. If you are still not satisfied, you can contact your state’s Attorney General.',
              )}
        </p>
      </section>
      <section>
        <h2>{t('Location')}</h2>
        <p>{t('Keystone does not use your location or set up geofences around health facilities.')}</p>
      </section>
      <section>
        <h2>{t('Contact us')}</h2>
        <Contact />
      </section>
    </LegalShell>
  )
}

export function TermsPage() {
  const { t } = useI18n()
  const state = operator.governingState
  return (
    <LegalShell
      eyebrow={t('Terms of Use')}
      title={t('The rules for using Keystone')}
      summary={t(
        'Keystone helps you understand health information. It does not replace your doctor, pharmacist, interpreter, or emergency services.',
      )}
    >
      <p className="us-notice legal-us-notice">
        <Icon name="globe" size={16} /> {t("Keystone is here to help people in the United States, so the phone numbers, programs and laws you'll find here are for the U.S.")}
      </p>
      <section>
        <h2>{t('1. Agreement')}</h2>
        <p>
          {t(
            'By using Keystone you agree to these Terms and acknowledge the Privacy Policy. If you do not agree, please do not use Keystone.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('2. Not medical advice')}</h2>
        <p>
          {t(
            'Keystone provides general information and plain-language explanations. It does not diagnose, treat, or give medical advice, and using it does not create a doctor–patient relationship. Always follow the instructions of your own healthcare professionals.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('3. Emergencies')}</h2>
        <p>
          {t(
            'Keystone is not an emergency service. If you or someone else may be in danger, call 911 or your local emergency number right away.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('4. Translations can be wrong')}</h2>
        <p>
          {t(
            'Plain-language rewriting and machine translation can contain mistakes, especially for medicine names, doses, and timing. Keystone is not a certified translation or interpreting service. Confirm important details with your doctor or pharmacist, and never start, stop, or change a medicine based only on Keystone. You have the right to a free qualified interpreter at most hospitals and clinics.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('5. Using Keystone responsibly')}</h2>
        <ul>
          <li>{t('Use Keystone only for lawful, personal, non-commercial purposes.')}</li>
          <li>
            {t(
              'Only enter information you have the right to share. Do not enter another person’s identifying details without their permission.',
            )}
          </li>
          <li>
            {t(
              'Do not try to overload, copy, scrape, reverse engineer, or get around the limits and protections of Keystone.',
            )}
          </li>
        </ul>
      </section>
      <section>
        <h2>{t('6. Other websites')}</h2>
        <p>
          {t(
            'Keystone links to government and nonprofit websites, such as HRSA, Medicaid.gov, Medicare.gov, CMS, and NeedyMeds. We do not control those sites, and their own terms and privacy policies apply.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('7. Availability')}</h2>
        <p>
          {t(
            'Keystone is free. We may change, limit, or stop any part of it at any time, including how many translations can be requested.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('8. Ownership')}</h2>
        <p>
          {t(
            'Keystone’s design, text, and software belong to its operator. The text you enter remains yours.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('9. No warranties')}</h2>
        <p>
          {t(
            'Keystone is provided “as is” and “as available,” without warranties of any kind, including accuracy, fitness for a particular purpose, or uninterrupted availability, to the fullest extent the law allows.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('10. Limitation of liability')}</h2>
        <p>
          {t(
            'To the fullest extent the law allows, the operator of Keystone is not liable for indirect, incidental, or consequential damages, or for decisions made based on information from Keystone. Nothing in these Terms limits rights that cannot be limited under applicable law.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('11. Governing law')}</h2>
        <p>
          {state ? (
            <>
              {t('These Terms are governed by the laws of the United States and of the state of')}{' '}
              <span translate="no">{state}</span>.
            </>
          ) : (
            t(
              'These Terms are governed by the laws of the United States and of the state where the operator is based.',
            )
          )}
        </p>
      </section>
      <section>
        <h2>{t('12. Changes and contact')}</h2>
        <p>
          {t(
            'We will post any changes to these Terms here with a new effective date. Continuing to use Keystone after a change means you accept it.',
          )}
        </p>
        <Contact />
      </section>
    </LegalShell>
  )
}

export function AccessibilityPage({ go }: { go: (page: Page) => void }) {
  const { t } = useI18n()
  return (
    <LegalShell
      eyebrow={t('Accessibility Statement')}
      title={t('Keystone is built to be usable by everyone')}
      summary={t(
        'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we welcome feedback.',
      )}
    >
      <section>
        <h2>{t('What Keystone offers')}</h2>
        <ul>
          <li>{t('The interface in 15 written languages, with right-to-left layouts for Arabic and Urdu.')}</li>
          <li>{t('Larger text and higher contrast settings, and support for your device’s zoom and contrast settings.')}</li>
          <li>{t('Full keyboard use, visible focus, and labels for screen readers.')}</li>
          <li>{t('Reduced motion when your device asks for it.')}</li>
          <li>{t('Plain-language explanations and read-aloud where your device has a voice for the language.')}</li>
        </ul>
        <button className="text-link" onClick={() => go('settings')} type="button">
          {t('Open accessibility settings')}
        </button>
      </section>
      <section>
        <h2>{t('Known limitations')}</h2>
        <ul>
          <li>{t('Some interface text is translated automatically and may read awkwardly.')}</li>
          <li>{t('Read-aloud depends on the voices installed on your device.')}</li>
          <li>{t('Keystone does not produce sign language video.')}</li>
          <li>{t('Websites we link to are run by others and may not meet the same standard.')}</li>
        </ul>
      </section>
      <section>
        <h2>{t('Tell us about a barrier')}</h2>
        <p>
          {t(
            'If something in Keystone is hard to use, please tell us what happened and what device or assistive technology you use. We aim to reply within 5 business days.',
          )}
        </p>
        <Contact />
      </section>
    </LegalShell>
  )
}

const interpreterCards = [
  { lang: 'es', native: 'Necesito un intérprete de español, por favor.', english: 'I need a Spanish interpreter, please.' },
  { lang: 'zh-CN', native: '我需要一名普通话口译员。', english: 'I need a Mandarin Chinese interpreter.' },
  { lang: 'vi', native: 'Tôi cần một thông dịch viên tiếng Việt.', english: 'I need a Vietnamese interpreter.' },
  { lang: 'ar', native: 'أحتاج إلى مترجم فوري للغة العربية.', english: 'I need an Arabic interpreter.', rtl: true },
  { lang: 'fr', native: 'J’ai besoin d’un interprète en français.', english: 'I need a French interpreter.' },
  { lang: 'ko', native: '한국어 통역사가 필요합니다.', english: 'I need a Korean interpreter.' },
  { lang: 'fil', native: 'Kailangan ko ng interpreter sa Tagalog.', english: 'I need a Tagalog interpreter.' },
  { lang: 'ru', native: 'Мне нужен переводчик с русского языка.', english: 'I need a Russian interpreter.' },
  { lang: 'ht', native: 'Mwen bezwen yon entèprèt kreyòl ayisyen.', english: 'I need a Haitian Creole interpreter.' },
  { lang: 'pt', native: 'Preciso de um intérprete de português.', english: 'I need a Portuguese interpreter.' },
  { lang: 'hi', native: 'मुझे हिंदी दुभाषिए की ज़रूरत है।', english: 'I need a Hindi interpreter.' },
  { lang: 'ur', native: 'مجھے اردو کے ترجمان کی ضرورت ہے۔', english: 'I need an Urdu interpreter.', rtl: true },
  { lang: 'bn', native: 'আমার একজন বাংলা দোভাষী প্রয়োজন।', english: 'I need a Bengali interpreter.' },
  { lang: 'ja', native: '日本語の通訳者が必要です。', english: 'I need a Japanese interpreter.' },
  { lang: 'en', native: 'I am Deaf. I need an ASL interpreter.', english: 'American Sign Language' },
]

export function LanguageHelpPage() {
  const { t } = useI18n()
  return (
    <LegalShell
      eyebrow={t('Nondiscrimination and language help')}
      title={t('You have the right to a free interpreter')}
      summary={t(
        'Keystone does not discriminate on the basis of race, color, national origin, language, sex, age, or disability.',
      )}
    >
      <section>
        <h2>{t('Your rights at the hospital or clinic')}</h2>
        <p>
          {t(
            'Under federal law, including Section 1557 of the Affordable Care Act and Title VI of the Civil Rights Act, hospitals, clinics, and health plans that receive federal funding, including Medicare and Medicaid, must give you a qualified interpreter and translated documents free of charge when you need them.',
          )}
        </p>
        <p>
          {t(
            'You should not have to bring a family member, friend, or child to interpret. People who are Deaf or hard of hearing have the right to a qualified sign language interpreter under the Americans with Disabilities Act.',
          )}
        </p>
      </section>
      <section>
        <h2>{t('Show this to the front desk')}</h2>
        <p>{t('Point to your language. Each card asks for a free interpreter.')}</p>
        <div className="interpreter-cards">
          {interpreterCards.map((card) => (
            <div className="interpreter-card" key={card.lang + card.english}>
              <strong lang={card.lang} dir={card.rtl ? 'rtl' : 'ltr'} translate="no">
                {card.native}
              </strong>
              <small lang="en" translate="no">
                {card.english}
              </small>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>{t('Language help in Keystone')}</h2>
        <p>
          {t(
            'Keystone is free to use in 15 languages and translates medical instructions into each of them. Translations may contain mistakes, so check important details with your care team.',
          )}
        </p>
      </section>
      <section className="feedback-section" id="language-feedback">
        <h2>{t('Tell us how it went')}</h2>
        <p>
          {t(
            'Did you get the language help you needed? Your feedback helps us improve Keystone and see where people are not getting interpreters. To make an official complaint, use the steps below.',
          )}
        </p>
        <FeedbackForm />
      </section>
      <section>
        <h2>{t('If you were denied language help')}</h2>
        <p>
          {t(
            'You can file a civil rights complaint with the U.S. Department of Health and Human Services, Office for Civil Rights. Complaints can be filed online, by mail, or by phone, and you can ask for help in your language.',
          )}
        </p>
        <ul className="contact-list">
          <li>
            <ExternalLink href="https://www.hhs.gov/ocr/complaints/index.html">
              {t('File a complaint with HHS OCR')}
            </ExternalLink>
          </li>
          <li>
            <strong>{t('Phone')}</strong> <a href="tel:18003681019">1-800-368-1019</a>
          </li>
          <li>
            <strong>TDD</strong> <a href="tel:18005377697">1-800-537-7697</a>
          </li>
        </ul>
        <p>{t('To report a problem with Keystone itself, contact us:')}</p>
        <Contact />
      </section>
    </LegalShell>
  )
}
