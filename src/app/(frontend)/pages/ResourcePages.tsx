'use client'

import { Icon } from '../components/Icon'
import { ExternalLink, PageHeader } from '../components/PageHeader'
import { useI18n } from '../i18n/I18nProvider'
import { CostShortcuts, GuideList } from './GuidePages'
import { guidePage, type Page } from './types'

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
          <button onClick={() => go(guidePage('free-clinics'))} type="button">
            <span className="resource-symbol">
              <Icon name="heart" />
            </span>
            <div>
              <h3>{t('Free and charitable clinics')}</h3>
              <p>{t('Volunteer-run clinics that give care at little or no cost, often for people without insurance.')}</p>
              <small>{t('See how to find one')}</small>
            </div>
            <Icon name="arrow" />
          </button>
          <button onClick={() => go('coverage')} type="button">
            <span className="resource-symbol">
              <Icon name="document" />
            </span>
            <div>
              <h3>{t('Get health insurance')}</h3>
              <p>{t('Step-by-step help applying for Medicaid, CHIP, Medicare and Marketplace plans.')}</p>
              <small>{t('See insurance guides')}</small>
            </div>
            <Icon name="arrow" />
          </button>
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
      <CostShortcuts go={go} />
      <GuideList
        category="costs"
        go={go}
        eyebrow={t('Step-by-step guides')}
        heading={t('Ways to lower what you pay')}
      />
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
      <button className="related-link" onClick={() => go('coverage')} type="button">
        <Icon name="insurance" />
        <span>
          <strong>{t('Need health insurance?')}</strong>
          <small>{t('Step-by-step guides for Medicaid, CHIP, Medicare and Marketplace plans.')}</small>
        </span>
        <Icon name="arrow" />
      </button>
    </>
  )
}

export function PrescriptionsPage({ go }: { go: (page: Page) => void }) {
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
      <GuideList
        category="medicines"
        go={go}
        eyebrow={t('Step-by-step guides')}
        heading={t('Ways to save on medicines')}
      />
    </>
  )
}
