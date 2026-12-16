'use client'

import { useState } from 'react'
import { languages, type LanguageCode } from '@/lib/languages'
import { Brand, Icon } from '../components/Icon'
import { WelcomeGreeting } from '../components/WelcomeGreeting'
import { useI18n, useLanguageName } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from './types'

export const needs = [
  msg('Understanding medical instructions'),
  msg('Finding affordable healthcare'),
  msg('Getting health insurance'),
  msg('Understanding or lowering medical bills'),
  msg('Saving money on prescription medicines'),
  msg('Helping a family member'),
] as const

export const coverageAnswers = [
  msg('Yes'),
  msg('No'),
  msg('I’m not sure'),
  msg('Prefer not to say'),
] as const

export type OnboardingAnswers = { needs: number[]; coverage: number | null; first: number[] }

// Remembers the step when someone opens a legal page during onboarding and comes back.
let rememberedStep = 0

const pageForNeed = (need: number): Page =>
  need === 0 || need === 5
    ? 'translate'
    : need === 1
      ? 'care'
      : need === 4
        ? 'prescriptions'
        : 'financial'

export function Onboarding({
  largeText,
  onLargeText,
  onLanguage,
  onComplete,
  openLegal,
}: {
  largeText: boolean
  onLargeText: (value: boolean) => void
  onLanguage: (language: LanguageCode) => void
  onComplete: (priority: Page, answers: OnboardingAnswers) => void
  openLegal: (page: Page) => void
}) {
  const { t, language, dir } = useI18n()
  const languageName = useLanguageName()
  const [step, setStepState] = useState(rememberedStep)
  const setStep = (value: number) => {
    rememberedStep = value
    setStepState(value)
  }
  const [search, setSearch] = useState('')
  const [selectedNeeds, setSelectedNeeds] = useState<number[]>([])
  const [firstNeeds, setFirstNeeds] = useState<number[]>([])
  const [coverage, setCoverage] = useState<number | null>(null)
  const [question, setQuestion] = useState(0)
  const query = search.trim().toLowerCase()
  const visibleLanguages = languages.filter((item) =>
    `${item.native} ${item.english} ${languageName(item.code)} ${item.code}`.toLowerCase().includes(query),
  )

  const finish = () => {
    rememberedStep = 0
    const first = firstNeeds[0] ?? selectedNeeds[0] ?? 0
    onComplete(pageForNeed(first), { needs: selectedNeeds, coverage, first: firstNeeds })
  }

  return (
    <div className="onboarding-shell" dir={dir}>
      <header className="onboarding-header">
        <Brand tagline={t('Healthcare that puts people first.')} />
      </header>
      <main className="onboarding-main" id="main-content" tabIndex={-1}>
        {step === 0 && (
          <section className="onboarding-card welcome-step">
            <div className="onboarding-illustration" aria-hidden="true">
              <span>
                <Icon name="heart" size={30} />
              </span>
              <i />
              <b />
            </div>
            <WelcomeGreeting />
            <h1>{t('Healthcare that puts people first.')}</h1>
            <h2>{t('Understand your care. Find your options. Feel empowered.')}</h2>
            <button className="primary-action" onClick={() => setStep(1)} type="button">
              {t('Get Started')} <Icon name="arrow" size={18} />
            </button>
          </section>
        )}

        {step === 1 && (
          <section className="onboarding-card language-step">
            <p className="step-label">{t('Language')}</p>
            <h1>{t('What language would you like to use?')}</h1>
            <h2>{t('You can change this at any time.')}</h2>
            <div className="language-search">
              <Icon name="globe" />
              <input
                aria-label={t('Search languages')}
                placeholder={t('Search languages')}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
            <div className="language-grid" role="radiogroup" aria-label={t('Language')}>
              {visibleLanguages.map((item) => (
                <button
                  aria-checked={language === item.code}
                  className={language === item.code ? 'selected' : ''}
                  lang={item.bcp47}
                  onClick={() => onLanguage(item.code)}
                  role="radio"
                  type="button"
                  key={item.code}
                >
                  <span>
                    <strong>{item.native}</strong>
                    {languageName(item.code) !== item.native && <small>{languageName(item.code)}</small>}
                  </span>
                  {language === item.code && <Icon name="check" size={17} />}
                </button>
              ))}
            </div>
            <div className="text-size-choice" role="radiogroup" aria-labelledby="text-size-label">
              <span id="text-size-label">{t('Text size')}</span>
              <button
                aria-checked={!largeText}
                className={!largeText ? 'selected' : ''}
                onClick={() => onLargeText(false)}
                role="radio"
                type="button"
              >
                <span aria-hidden="true" className="text-size-sample">A</span>
                {t('Standard')}
              </button>
              <button
                aria-checked={largeText}
                className={largeText ? 'selected' : ''}
                onClick={() => onLargeText(true)}
                role="radio"
                type="button"
              >
                <span aria-hidden="true" className="text-size-sample large">A</span>
                {t('Larger')}
              </button>
            </div>
            <div className="onboarding-controls">
              <button className="plain-back" onClick={() => setStep(0)} type="button">
                <Icon name="arrow" /> {t('Back')}
              </button>
              <button className="primary-action" onClick={() => setStep(2)} type="button">
                {t('Continue')} <Icon name="arrow" />
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="onboarding-card privacy-step">
            <p className="step-label">{t('Privacy')}</p>
            <h1>{t('Your information stays on this device')}</h1>
            <h2>{t('Keystone works without an account. Here is what that means for you.')}</h2>
            <ul className="privacy-points">
              <li>
                <span aria-hidden="true">
                  <Icon name="lock" size={19} />
                </span>
                {t(
                  'Your settings and answers are saved only in this browser. You can delete them at any time in Settings.',
                )}
              </li>
              <li>
                <span aria-hidden="true">
                  <Icon name="translate" size={19} />
                </span>
                {t(
                  'Text you choose to translate is translated on your device and is not sent to us.',
                )}
              </li>
              <li>
                <span aria-hidden="true">
                  <Icon name="insurance" size={19} />
                </span>
                {t(
                  'We do not use ads, tracking cookies, or analytics, and we never sell your information.',
                )}
              </li>
              <li>
                <span aria-hidden="true">
                  <Icon name="globe" size={19} />
                </span>
                {t("Keystone is here to help people in the United States, so the phone numbers, programs and laws you'll find here are for the U.S.")}
              </li>
            </ul>
            <p className="terms-line">
              {t('By continuing, you agree to the Terms of Use and acknowledge the Privacy Policy.')}
            </p>
            <div className="legal-links">
              <button onClick={() => openLegal('terms')} type="button">
                <Icon name="scale" size={16} /> {t('Terms of Use')}
              </button>
              <button onClick={() => openLegal('privacy')} type="button">
                <Icon name="lock" size={16} /> {t('Privacy Policy')}
              </button>
            </div>
            <div className="onboarding-controls">
              <button className="plain-back" onClick={() => setStep(1)} type="button">
                <Icon name="arrow" /> {t('Back')}
              </button>
              <button className="primary-action" onClick={() => setStep(3)} type="button">
                {t('Agree and continue')} <Icon name="arrow" />
              </button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="onboarding-card questionnaire-step">
            {question === 0 && (
              <div className="survey-welcome">
                <span aria-hidden="true">
                  <Icon name="heart" size={20} />
                </span>
                <div>
                  <strong>{t('Let’s make this feel personal')}</strong>
                  <small>
                    {t(
                      'Three quick questions help us put the most useful support first. Your answers stay on this device.',
                    )}
                  </small>
                </div>
              </div>
            )}
            <div className={`question-progress progress-${question + 1}`}>
              <span>
                {t('Question')} {question + 1} {t('of')} 3
              </span>
              <i>
                <b />
              </i>
              <small>{t('About a minute')}</small>
            </div>

            {question === 0 && (
              <fieldset>
                <legend>
                  <h1>{t('What would you like help with today?')}</h1>
                  <h2>{t('Choose all that apply. You can skip any question.')}</h2>
                </legend>
                <div className="answer-list multi">
                  {needs.map((need, index) => (
                    <button
                      aria-pressed={selectedNeeds.includes(index)}
                      className={selectedNeeds.includes(index) ? 'selected' : ''}
                      onClick={() =>
                        setSelectedNeeds(
                          selectedNeeds.includes(index)
                            ? selectedNeeds.filter((item) => item !== index)
                            : [...selectedNeeds, index],
                        )
                      }
                      type="button"
                      key={need}
                    >
                      <span aria-hidden="true">
                        {selectedNeeds.includes(index) && <Icon name="check" size={15} />}
                      </span>
                      {t(need)}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {question === 1 && (
              <fieldset>
                <legend>
                  <h1>{t('Do you currently have health insurance?')}</h1>
                  <h2>{t('Choose one. You can skip this question.')}</h2>
                </legend>
                <div className="answer-list" role="radiogroup">
                  {coverageAnswers.map((answer, index) => (
                    <button
                      aria-checked={coverage === index}
                      className={coverage === index ? 'selected' : ''}
                      onClick={() => setCoverage(coverage === index ? null : index)}
                      role="radio"
                      type="button"
                      key={answer}
                    >
                      <span aria-hidden="true" />
                      {t(answer)}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {question === 2 && (
              <fieldset>
                <legend>
                  <h1>{t('What would you most like help with first?')}</h1>
                  <h2>{t('Choose all that apply. You can skip any question.')}</h2>
                </legend>
                <div className="answer-list multi">
                  {(selectedNeeds.length ? selectedNeeds : [0, 1, 3]).map((need) => (
                    <button
                      aria-pressed={firstNeeds.includes(need)}
                      className={firstNeeds.includes(need) ? 'selected' : ''}
                      onClick={() =>
                        setFirstNeeds(
                          firstNeeds.includes(need)
                            ? firstNeeds.filter((item) => item !== need)
                            : [...firstNeeds, need],
                        )
                      }
                      type="button"
                      key={need}
                    >
                      <span aria-hidden="true">
                        {firstNeeds.includes(need) && <Icon name="check" size={15} />}
                      </span>
                      <strong>{t(needs[need])}</strong>
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="onboarding-controls">
              <button
                className="plain-back"
                onClick={() => (question === 0 ? setStep(2) : setQuestion(question - 1))}
                type="button"
              >
                <Icon name="arrow" /> {t('Back')}
              </button>
              {question < 2 ? (
                <button
                  className="primary-action"
                  onClick={() => setQuestion(question + 1)}
                  type="button"
                >
                  {t('Continue')} <Icon name="arrow" />
                </button>
              ) : (
                <button className="primary-action" onClick={finish} type="button">
                  {t('Go to my home')} <Icon name="arrow" />
                </button>
              )}
            </div>
          </section>
        )}
      </main>
      <footer className="onboarding-footer">
        <Brand compact />
        <span>{t('Healthcare that puts people first.')}</span>
      </footer>
    </div>
  )
}
