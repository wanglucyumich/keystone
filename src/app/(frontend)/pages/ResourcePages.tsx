'use client'

import { Icon, type IconName } from '../components/Icon'
import { ExternalLink, PageHeader } from '../components/PageHeader'
import { useI18n } from '../i18n/I18nProvider'
import { msg } from '../i18n/msg'
import type { Page } from './types'

export const externalResources = {
  medicaid: 'https://www.medicaid.gov/',
  centers: 'https://findahealthcenter.hrsa.gov/',
  charity: 'https://www.cms.gov/medical-bill-rights/help/guides/financial-assistance',
  bills: 'https://www.cms.gov/medical-bill-rights',
  prescriptions: 'https://www.needymeds.org/',
  medicareRx: 'https://www.medicare.gov/basics/costs/help/drug-costs',
  twoOneOne: 'https://www.211.org/',
}

export function FindCarePage({ go }: { go: (page: Page) => void }) {
  const { t } = useI18n()
  return (
    <>
      <PageHeader
        eyebrow={t('Find Care')}
        title={t('Affordable care, closer to home')}
        description={t(
          'Explore trusted ways to find community-based healthcare. No insurance is required to start searching.',
        )}
      />
      <section className="search-panel find-care-actions">
        <div>
          <Icon name="care" size={22} />
          <span>
            <strong>{t('Search the official health center directory')}</strong>
            <small>
              {t('Enter your ZIP code or city on the HRSA website to see clinics near you.')}
            </small>
          </span>
        </div>
        <ExternalLink className="primary-action" href={externalResources.centers}>
          {t('Search health centers')}
        </ExternalLink>
      </section>
      <div className="trust-strip">
        <Icon name="heart" size={18} />
        <span>
          {t(
            'Community health centers welcome everyone and adjust fees based on income and family size.',
          )}
        </span>
      </div>
      <section className="section-block">
        <div className="section-heading">
          <div>
            <p>{t('Ways to get care')}</p>
            <h2>{t('Choose what fits your situation')}</h2>
          </div>
        </div>
        <div className="resource-list">
          <a href={externalResources.centers} target="_blank" rel="noopener noreferrer">
            <span className="resource-symbol">
              <Icon name="care" />
            </span>
            <div>
              <h3>{t('Community health centers')}</h3>
              <p>
                {t(
                  'Find nearby clinics offering primary, dental, and mental healthcare with prices adjusted to what you can afford.',
                )}
              </p>
              <small>{t('Search the official HRSA directory')}</small>
            </div>
            <Icon name="external" />
            <span className="sr-only">{t('(opens in a new tab)')}</span>
          </a>
          <a href="tel:211">
            <span className="resource-symbol">
              <Icon name="phone" />
            </span>
            <div>
              <h3>{t('Call 211 for local help')}</h3>
              <p>
                {t(
                  'A free, confidential line that connects you to local health, food, housing, and utility help. Interpreters are available.',
                )}
              </p>
              <small>{t('Dial 211 from most U.S. phones')}</small>
            </div>
            <Icon name="arrow" />
          </a>
          <button onClick={() => go('financial')} type="button">
            <span className="resource-symbol">
              <Icon name="insurance" />
            </span>
            <div>
              <h3>{t('Coverage and financial assistance')}</h3>
              <p>{t('Learn about Medicaid, CHIP, hospital assistance, and help with medical bills.')}</p>
              <small>{t('Explore financial options')}</small>
            </div>
            <Icon name="arrow" />
          </button>
          <button onClick={() => go('prescriptions')} type="button">
            <span className="resource-symbol">
              <Icon name="pill" />
            </span>
            <div>
              <h3>{t('Prescription savings')}</h3>
              <p>{t('Explore reputable programs that may help lower the cost of medications.')}</p>
              <small>{t('View savings resources')}</small>
            </div>
            <Icon name="arrow" />
          </button>
        </div>
      </section>
    </>
  )
}

type GuideCard = {
  icon: IconName
  title: string
  text: string
  steps: string[]
  prepare?: string[]
  note?: string
  link: string
  label: string
}

const financialCards: GuideCard[] = [
  {
    icon: 'insurance',
    title: msg('Apply for Medicaid or CHIP'),
    text: msg(
      'These programs provide free or low-cost health coverage for some adults, children, pregnant people, older adults, and people with disabilities. Your state makes the eligibility decision.',
    ),
    steps: [
      msg('Go to the official Medicaid website and choose your state.'),
      msg('Gather the information you already have. Use the checklist below as a guide.'),
      msg('Apply online, by phone, by mail, or in person. Save your confirmation number and copies.'),
    ],
    prepare: [
      msg('Names and birth dates for people applying'),
      msg('Home and mailing address'),
      msg('Income information, such as recent pay stubs'),
      msg('Social Security or immigration documents, if the application asks for them'),
      msg('Current insurance information, if you have coverage'),
    ],
    note: msg(
      'Requirements vary by state. If you are missing something, contact your state Medicaid office instead of giving up.',
    ),
    link: externalResources.medicaid,
    label: msg('Start at Medicaid.gov'),
  },
  {
    icon: 'care',
    title: msg('Find lower-cost community care'),
    text: msg(
      'Community health centers provide medical, dental, and mental healthcare. Many adjust prices based on what a patient can afford.',
    ),
    steps: [
      msg('Search the official directory using your ZIP code or city.'),
      msg('Call the clinic and ask what the visit may cost based on your income.'),
      msg(
        'Ask what to bring. If you do not have insurance or identification, tell the clinic when you call.',
      ),
    ],
    link: externalResources.centers,
    label: msg('Find a health center'),
  },
  {
    icon: 'heart',
    title: msg('Ask a hospital to reduce a bill'),
    text: msg(
      'Many nonprofit hospitals offer financial help that may reduce or forgive bills for people who qualify.',
    ),
    steps: [
      msg('Call the hospital billing office and ask for its “financial assistance” application.'),
      msg(
        'Gather your bill or account number and any income or insurance documents the hospital requests.',
      ),
      msg(
        'Submit the application, keep a copy, and ask whether collections can pause while it is reviewed.',
      ),
    ],
    prepare: [
      msg('Hospital bill or account number'),
      msg('Recent income information'),
      msg('Insurance statement or denial, if you have one'),
      msg('Completed hospital application'),
    ],
    note: msg('You can ask for help even if the bill is already overdue. Approval is not guaranteed.'),
    link: externalResources.charity,
    label: msg('Read the official CMS guide'),
  },
  {
    icon: 'bill',
    title: msg('Understand and question a medical bill'),
    text: msg('You can ask for a clear list of charges before paying a bill you do not understand.'),
    steps: [
      msg('Ask the provider for an itemized bill that lists every charge.'),
      msg('Compare it with your insurance explanation of benefits, if you have one.'),
      msg(
        'Call about errors, discounts, payment plans, or your rights under federal billing protections.',
      ),
    ],
    link: externalResources.bills,
    label: msg('Explore medical bill rights'),
  },
]

export function FinancialPage({ go }: { go: (page: Page) => void }) {
  const { t } = useI18n()
  return (
    <>
      <PageHeader
        eyebrow={t('Paying for Care')}
        title={t('You deserve care you can afford')}
        description={t(
          'Explore trusted information about coverage and financial help. Looking does not affect your eligibility, credit, or care.',
        )}
      />
      <div className="important-note">
        <Icon name="insurance" size={20} />
        <p>
          <strong>{t('No judgment. No assumptions.')}</strong>{' '}
          {t(
            'These resources can help you understand options, but Keystone does not determine eligibility or enroll you in a program.',
          )}
        </p>
      </div>
      <section className="financial-grid guided-grid">
        {financialCards.map((card) => (
          <article className="financial-card guided-card" key={card.title}>
            <div className="financial-card-heading">
              <span>
                <Icon name={card.icon} size={24} />
              </span>
              <div>
                <h2>{t(card.title)}</h2>
                <p>{t(card.text)}</p>
              </div>
            </div>
            <div className="application-steps">
              <h3>{t('What to do')}</h3>
              <ol>
                {card.steps.map((step) => (
                  <li key={step}>{t(step)}</li>
                ))}
              </ol>
            </div>
            {card.prepare && (
              <div className="prepare-list">
                <h3>{t('What you may need')}</h3>
                <ul>
                  {card.prepare.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={13} />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {card.note && (
              <p className="resource-note">
                <Icon name="heart" size={14} />
                {t(card.note)}
              </p>
            )}
            <ExternalLink href={card.link}>{t(card.label)}</ExternalLink>
          </article>
        ))}
      </section>
      <section className="bill-help-banner">
        <span>
          <Icon name="bill" size={26} />
        </span>
        <div>
          <p>{t('Not sure what a charge means?')}</p>
          <h2>{t('Paste the confusing part of your bill to get it in plain language.')}</h2>
        </div>
        <button onClick={() => go('translate')} type="button">
          {t('Simplify bill language')} <Icon name="arrow" size={17} />
        </button>
      </section>
      <button className="related-link" onClick={() => go('prescriptions')} type="button">
        <Icon name="pill" />
        <span>
          <strong>{t('Looking for help with medication costs?')}</strong>
          <small>{t('Explore trusted prescription assistance and savings resources.')}</small>
        </span>
        <Icon name="arrow" />
      </button>
    </>
  )
}

export function PrescriptionsPage() {
  const { t } = useI18n()
  return (
    <>
      <PageHeader
        eyebrow={t('Prescription Savings')}
        title={t('Find ways to lower medication costs')}
        description={t(
          'Compare trusted assistance options before you fill a prescription. Availability and eligibility vary by program.',
        )}
      />
      <section className="prescription-hero">
        <div>
          <span>
            <Icon name="pill" size={28} />
          </span>
          <h2>{t('Start with the name of your medication')}</h2>
          <p>
            {t(
              'Use the exact name shown on your prescription label when you search. You do not need to share any personal information.',
            )}
          </p>
          <div>
            <ExternalLink href={externalResources.prescriptions}>
              {t('Search savings on NeedyMeds')}
            </ExternalLink>
          </div>
        </div>
        <aside>
          <Icon name="heart" size={22} />
          <strong>{t('A helpful reminder')}</strong>
          <p>
            {t(
              'Ask your pharmacist whether a generic option or lower cash price is available. Never change a medication without speaking with your care team.',
            )}
          </p>
        </aside>
      </section>
      <section className="section-block">
        <div className="section-heading">
          <div>
            <p>{t('Trusted starting points')}</p>
            <h2>{t('Medication assistance resources')}</h2>
          </div>
        </div>
        <div className="financial-grid two">
          <article className="financial-card">
            <span>
              <Icon name="pill" />
            </span>
            <h2>{t('Patient assistance programs')}</h2>
            <p>
              {t('Search nonprofit and manufacturer programs that may help people afford medications.')}
            </p>
            <ExternalLink href={externalResources.prescriptions}>{t('Visit NeedyMeds')}</ExternalLink>
          </article>
          <article className="financial-card">
            <span>
              <Icon name="insurance" />
            </span>
            <h2>{t('Medicare prescription help')}</h2>
            <p>{t('Learn about Extra Help and other official programs for Medicare drug costs.')}</p>
            <ExternalLink href={externalResources.medicareRx}>{t('Visit Medicare.gov')}</ExternalLink>
          </article>
        </div>
      </section>
    </>
  )
}
