import type { IconName } from '../components/Icon'
import { msg } from '../i18n/msg'
import type { GuideId } from './guide-ids'

// Step-by-step guides for getting health insurance and help paying for care.
// Facts were checked against official sources (HealthCare.gov, Medicaid.gov, Medicare.gov,
// SSA.gov, CMS.gov, VA.gov, IRS.gov, SAMHSA.gov) in December 2026. Programs change often:
// re-check dates, dollar amounts and phone numbers at least once a year.

export type GuideCategory = 'coverage' | 'costs' | 'medicines'

export type GuideStep = { title: string; detail: string }

export type GuideContact = {
  /** Who you are calling. */
  label: string
  /** How the number is shown. Not translated. */
  phone: string
  /** The number dialed when tapped. */
  tel: string
  note?: string
}

export type GuideLink = { label: string; href: string }

export type Guide = {
  id: GuideId
  category: GuideCategory
  icon: IconName
  title: string
  summary: string
  forWho: string[]
  steps: GuideStep[]
  prepare?: string[]
  goodToKnow?: string[]
  contacts?: GuideContact[]
  links: GuideLink[]
  related?: GuideId[]
}

export const guidesCheckedOn = msg('Information checked in December 2026.')

export const guideCategories: Record<
  GuideCategory,
  { page: 'coverage' | 'financial' | 'prescriptions'; label: string; back: string }
> = {
  coverage: { page: 'coverage', label: msg('Health Insurance'), back: msg('All insurance guides') },
  costs: { page: 'financial', label: msg('Paying for Care'), back: msg('All ways to pay for care') },
  medicines: {
    page: 'prescriptions',
    label: msg('Prescription Savings'),
    back: msg('All medicine savings guides'),
  },
}

const marketplaceLine: GuideContact = {
  label: msg('HealthCare.gov call center (Medicaid, CHIP and Marketplace)'),
  phone: '1-800-318-2596',
  tel: '+18003182596',
  note: msg('Open 24 hours a day. Interpreters available. TTY: 1-855-889-4325.'),
}

const shipLine: GuideContact = {
  label: msg('SHIP: free, unbiased Medicare counseling'),
  phone: '1-877-839-2675',
  tel: '+18778392675',
  note: msg('Connects you to your state’s program. Counselors do not sell insurance.'),
}

const socialSecurityLine: GuideContact = {
  label: msg('Social Security'),
  phone: '1-800-772-1213',
  tel: '+18007721213',
  note: msg('Monday to Friday, 8 a.m. to 7 p.m. local time. TTY: 1-800-325-0778.'),
}

const medicareLine: GuideContact = {
  label: msg('1-800-MEDICARE'),
  phone: '1-800-633-4227',
  tel: '+18006334227',
  note: msg('Open 24 hours a day. TTY: 1-877-486-2048.'),
}

const noSurprisesLine: GuideContact = {
  label: msg('No Surprises Help Desk (CMS)'),
  phone: '1-800-985-3059',
  tel: '+18009853059',
  note: msg('Help with medical bill rights and complaints, in more than 350 languages.'),
}

export const guides: Guide[] = [
  // ---------------------------------------------------------------- Health insurance
  {
    id: 'medicaid',
    category: 'coverage',
    icon: 'insurance',
    title: msg('Apply for Medicaid'),
    summary: msg(
      'Free or low-cost health coverage for people with low income. Your state runs the program and decides who qualifies.',
    ),
    forWho: [
      msg('Adults and families with low income'),
      msg('Pregnant people'),
      msg('People with disabilities'),
      msg('Older adults with limited income and savings'),
    ],
    steps: [
      {
        title: msg('Check your state’s rules'),
        detail: msg(
          'Go to Medicaid.gov and choose your state. Income limits and programs are different in every state.',
        ),
      },
      {
        title: msg('Gather your information'),
        detail: msg(
          'Use the list below as a guide. You can still apply if you are missing something; the state will tell you what else it needs.',
        ),
      },
      {
        title: msg('Apply any day of the year'),
        detail: msg(
          'Apply online on your state’s website or HealthCare.gov, by phone, by mail, or in person at your state or county office. There is no deadline.',
        ),
      },
      {
        title: msg('Answer every letter quickly'),
        detail: msg(
          'Your state may ask for proof, like pay stubs. Send it before the date on the letter so your application is not closed.',
        ),
      },
      {
        title: msg('Get your decision and choose a plan'),
        detail: msg(
          'You will get a letter saying whether you qualify. In many states you then pick a health plan. Keep your Medicaid card and member number.',
        ),
      },
      {
        title: msg('Renew on time'),
        detail: msg(
          'Keep your address and phone number up to date so you get renewal forms. Starting in 2027, many adults must renew every 6 months.',
        ),
      },
    ],
    prepare: [
      msg('Names and birth dates for everyone applying'),
      msg('Social Security numbers, if you have them'),
      msg('Proof of income, such as recent pay stubs'),
      msg('Immigration documents, if the application asks for them'),
      msg('Current insurance information, if you have coverage'),
    ],
    goodToKnow: [
      msg(
        'Starting January 1, 2027, many adults ages 19 to 64 who get Medicaid through their state’s expansion must show 80 hours a month of work, volunteering, school or job training, unless they qualify for an exemption. Ask your state what applies to you.',
      ),
      msg(
        'Starting in January 2027, Medicaid can pay old bills from only 1 or 2 months before you apply, instead of 3. Apply as soon as you can.',
      ),
      msg(
        'Since October 1, 2026, fewer immigrants qualify for full Medicaid. Emergency Medicaid is still available, and some states have their own programs.',
      ),
      msg('Applying is free. Never pay anyone to apply for you.'),
    ],
    contacts: [marketplaceLine],
    links: [
      {
        label: msg('Find your state Medicaid office'),
        href: 'https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip',
      },
      { label: msg('Apply through HealthCare.gov'), href: 'https://www.healthcare.gov/medicaid-chip/getting-medicaid-chip/' },
    ],
    related: ['chip', 'emergency-medicaid', 'free-enrollment-help'],
  },
  {
    id: 'chip',
    category: 'coverage',
    icon: 'heart',
    title: msg('Get coverage for children (CHIP)'),
    summary: msg(
      'Free or low-cost health insurance for children and teens up to age 19. Some states also cover pregnant people.',
    ),
    forWho: [
      msg('Children and teens under 19'),
      msg('Families who earn too much for Medicaid but cannot afford private insurance'),
      msg('Pregnant people, in some states'),
    ],
    steps: [
      {
        title: msg('Call or go online'),
        detail: msg(
          'Call 1-877-KIDS-NOW (1-877-543-7669) to talk with an enrollment specialist, or visit InsureKidsNow.gov and choose your state.',
        ),
      },
      {
        title: msg('Gather your information'),
        detail: msg(
          'Have your children’s birth dates, your household income, and Social Security numbers if you have them.',
        ),
      },
      {
        title: msg('Apply any day of the year'),
        detail: msg(
          'Enrollment is open all year. One application checks your children for both Medicaid and CHIP.',
        ),
      },
      {
        title: msg('Send any proof the state asks for'),
        detail: msg('Answer letters by the date shown so your application keeps moving.'),
      },
      {
        title: msg('Find a doctor and a dentist'),
        detail: msg(
          'Once approved, choose a doctor. The Dentist Locator on InsureKidsNow.gov finds dentists who take Medicaid and CHIP.',
        ),
      },
    ],
    prepare: [
      msg('Children’s birth dates'),
      msg('Proof of household income'),
      msg('Social Security numbers, if you have them'),
      msg('Current insurance information, if any'),
    ],
    goodToKnow: [
      msg(
        'Coverage includes check-ups, vaccines, doctor and dentist visits, hospital care, mental health care and prescriptions.',
      ),
      msg('Your children may qualify now even if they were turned down before.'),
      msg('Some states charge a small monthly premium. Many families pay nothing.'),
    ],
    contacts: [
      {
        label: msg('Insure Kids Now'),
        phone: '1-877-543-7669',
        tel: '+18775437669',
        note: msg('Also called 1-877-KIDS-NOW. Connects you to your state’s program.'),
      },
    ],
    links: [{ label: msg('Go to InsureKidsNow.gov'), href: 'https://www.insurekidsnow.gov/' }],
    related: ['medicaid', 'dental-care', 'free-enrollment-help'],
  },
  {
    id: 'marketplace',
    category: 'coverage',
    icon: 'document',
    title: msg('Buy a plan on HealthCare.gov'),
    summary: msg(
      'If you cannot get insurance through a job, Medicaid or Medicare, you can buy a plan on the Health Insurance Marketplace. Many people get tax credits that lower the monthly cost.',
    ),
    forWho: [
      msg('People without job-based insurance'),
      msg('Self-employed and gig workers'),
      msg('Families who earn too much for Medicaid'),
    ],
    steps: [
      {
        title: msg('Know the dates'),
        detail: msg(
          'In most states, Open Enrollment runs November 1 to January 15. Pick a plan by December 15 for coverage that starts January 1. Some states that run their own websites have different deadlines.',
        ),
      },
      {
        title: msg('Start at HealthCare.gov'),
        detail: msg(
          'Enter your ZIP code. If your state has its own website, HealthCare.gov will send you there.',
        ),
      },
      {
        title: msg('Fill out one application for your household'),
        detail: msg(
          'Include everyone in your tax household and your best estimate of next year’s income. The application also tells you if you qualify for Medicaid or CHIP.',
        ),
      },
      {
        title: msg('See your savings'),
        detail: msg(
          'A premium tax credit lowers your monthly payment. If your income is lower, Silver plans may also lower your deductible and copays.',
        ),
      },
      {
        title: msg('Compare plans carefully'),
        detail: msg(
          'Look at the monthly premium, the deductible, the most you could pay in a year, and whether your doctors and medicines are covered.',
        ),
      },
      {
        title: msg('Enroll and pay your first premium'),
        detail: msg('Your coverage does not start until you pay the first month.'),
      },
      {
        title: msg('Report changes during the year'),
        detail: msg(
          'If your income or household changes, update your application so your tax credit stays correct.',
        ),
      },
    ],
    prepare: [
      msg('Social Security numbers or immigration documents'),
      msg('Pay stubs, W-2 forms or other income information'),
      msg('Information about any job-based insurance you can get'),
      msg('A list of your doctors and medicines'),
    ],
    goodToKnow: [
      msg(
        'Missed Open Enrollment? Losing other coverage, moving, getting married or having a baby usually lets you enroll within 60 days.',
      ),
      msg(
        'Extra tax credits that were available from 2021 to 2025 have ended, so many monthly prices went up. Compare plans again every year.',
      ),
      msg(
        'Some lawfully present immigrants can no longer get tax credits for Marketplace plans. A free local helper can check what applies to you.',
      ),
      msg(
        'Use only HealthCare.gov or your state’s official website. Some websites sell plans that are not full health insurance.',
      ),
    ],
    contacts: [marketplaceLine],
    links: [
      { label: msg('Go to HealthCare.gov'), href: 'https://www.healthcare.gov/' },
      { label: msg('Find free local help'), href: 'https://localhelp.healthcare.gov/' },
    ],
    related: ['lost-coverage', 'free-enrollment-help', 'medicaid'],
  },
  {
    id: 'lost-coverage',
    category: 'coverage',
    icon: 'warning',
    title: msg('Lost your health insurance?'),
    summary: msg(
      'Losing a job, turning 26, moving or losing Medicaid does not have to leave you uninsured. You have options, but the deadlines are short.',
    ),
    forWho: [
      msg('People who lost job-based insurance'),
      msg('Young adults turning 26 on a parent’s plan'),
      msg('People who lost Medicaid or CHIP'),
    ],
    steps: [
      {
        title: msg('Write down the date your coverage ends'),
        detail: msg('Most options give you 60 days from that date, so start right away.'),
      },
      {
        title: msg('Check Medicaid if your income dropped'),
        detail: msg('You can apply for Medicaid any day of the year. It may cost little or nothing.'),
      },
      {
        title: msg('Look at Marketplace plans'),
        detail: msg(
          'Losing coverage opens a Special Enrollment Period. On HealthCare.gov you usually have 60 days before or after the loss to pick a plan.',
        ),
      },
      {
        title: msg('Compare with COBRA'),
        detail: msg(
          'If you lost a job, you may be able to keep the same plan through COBRA, but you usually pay the full price. You have at least 60 days to decide.',
        ),
      },
      {
        title: msg('Turning 65 or have Medicare questions?'),
        detail: msg('See the Medicare guide. Special rules apply when job coverage ends.'),
      },
      {
        title: msg('Choose before your deadline'),
        detail: msg('Keep the letter or notice that shows when your old coverage ended. You may need it as proof.'),
      },
    ],
    prepare: [
      msg('A letter or notice showing when your coverage ended'),
      msg('Recent income information'),
      msg('The COBRA notice from your employer, if you got one'),
    ],
    goodToKnow: [
      msg('Young adults can usually stay on a parent’s plan until age 26.'),
      msg('If you lose Medicaid, you can still apply again if your situation changes.'),
    ],
    contacts: [
      marketplaceLine,
      {
        label: msg('U.S. Department of Labor (COBRA questions)'),
        phone: '1-866-444-3272',
        tel: '+18664443272',
      },
    ],
    links: [
      {
        label: msg('Special Enrollment Periods'),
        href: 'https://www.healthcare.gov/coverage-outside-open-enrollment/special-enrollment-period/',
      },
      { label: msg('About COBRA (Department of Labor)'), href: 'https://www.dol.gov/general/topic/health-plans/cobra' },
    ],
    related: ['marketplace', 'medicaid', 'medicare'],
  },
  {
    id: 'medicare',
    category: 'coverage',
    icon: 'person',
    title: msg('Sign up for Medicare'),
    summary: msg(
      'Federal health insurance for people 65 and older, and for some younger people with disabilities or kidney failure.',
    ),
    forWho: [
      msg('People turning 65'),
      msg('People who have received disability benefits for 24 months'),
      msg('People with end-stage kidney disease or ALS'),
    ],
    steps: [
      {
        title: msg('Check whether you are signed up automatically'),
        detail: msg(
          'If you already get Social Security benefits at least 4 months before you turn 65, you are enrolled in Part A and Part B automatically. Your card arrives by mail.',
        ),
      },
      {
        title: msg('Know your 7-month window'),
        detail: msg(
          'Your Initial Enrollment Period starts 3 months before the month you turn 65 and ends 3 months after it. Signing up late can mean a penalty that lasts for life.',
        ),
      },
      {
        title: msg('Apply through Social Security'),
        detail: msg(
          'Apply online at SSA.gov, call Social Security, or make an appointment at a local office.',
        ),
      },
      {
        title: msg('Choose how you get your coverage'),
        detail: msg(
          'Pick Original Medicare (Parts A and B) with a drug plan, or a Medicare Advantage plan. Compare plans on Medicare.gov.',
        ),
      },
      {
        title: msg('Add drug coverage when you first can'),
        detail: msg(
          'Join a Part D drug plan or an Advantage plan with drug coverage when you first get Medicare to avoid a late penalty.',
        ),
      },
      {
        title: msg('Review your plan every fall'),
        detail: msg('Each year from October 15 to December 7 you can switch plans for the next year.'),
      },
    ],
    prepare: [
      msg('Social Security number'),
      msg('Birth certificate or other proof of age'),
      msg('Information about any job-based insurance you or your spouse have'),
    ],
    goodToKnow: [
      msg(
        'Still working with insurance from your job? You may be able to wait to sign up without a penalty. Check before you decide.',
      ),
      msg('Missed your window? You can sign up from January 1 to March 31, but a penalty may apply.'),
      msg('In 2027, the most you will pay for covered Part D drugs in the year is $2,400.'),
      msg('Limited income? See the guides for Medicare Savings Programs and Extra Help.'),
    ],
    contacts: [socialSecurityLine, medicareLine, shipLine],
    links: [
      { label: msg('Sign up on SSA.gov'), href: 'https://www.ssa.gov/medicare/sign-up' },
      { label: msg('Compare plans on Medicare.gov'), href: 'https://www.medicare.gov/plan-compare/' },
    ],
    related: ['medicare-savings', 'extra-help', 'free-enrollment-help'],
  },
  {
    id: 'medicare-savings',
    category: 'coverage',
    icon: 'insurance',
    title: msg('Get help paying Medicare costs'),
    summary: msg(
      'If you have Medicare and limited income and savings, a Medicare Savings Program from your state can pay your Part B premium and sometimes your deductibles and copays.',
    ),
    forWho: [msg('People with Medicare who have limited income and savings')],
    steps: [
      {
        title: msg('Check whether you might qualify'),
        detail: msg(
          'Limits are different in each state. Ask your state Medicaid office or a SHIP counselor. Apply even if you think you are a little over, because some income and savings do not count.',
        ),
      },
      {
        title: msg('Gather your documents'),
        detail: msg('Use the list below as a guide.'),
      },
      {
        title: msg('Apply through your state Medicaid office'),
        detail: msg(
          'Apply online, by phone or in person. You can apply for Extra Help with drug costs at the same time.',
        ),
      },
      {
        title: msg('Watch for your decision letter'),
        detail: msg(
          'If you qualify, your Part B premium will stop being taken from your Social Security check. This can take a few months.',
        ),
      },
    ],
    prepare: [
      msg('Your Medicare card'),
      msg('Your Social Security benefit letter or pension statements'),
      msg('Recent bank statements'),
    ],
    goodToKnow: [
      msg('If you qualify for a Medicare Savings Program, you also get Extra Help with drug costs automatically.'),
    ],
    contacts: [shipLine, medicareLine],
    links: [
      {
        label: msg('Medicare Savings Programs on Medicare.gov'),
        href: 'https://www.medicare.gov/basics/costs/help/medicare-savings-programs',
      },
      {
        label: msg('Find your state Medicaid office'),
        href: 'https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip',
      },
    ],
    related: ['extra-help', 'medicare', 'free-enrollment-help'],
  },
  {
    id: 'emergency-medicaid',
    category: 'coverage',
    icon: 'phone',
    title: msg('Emergency Medicaid'),
    summary: msg(
      'If you meet your state’s Medicaid rules except for immigration status, Emergency Medicaid can pay for treatment of a medical emergency, including labor and delivery.',
    ),
    forWho: [
      msg('People who cannot get full Medicaid because of their immigration status'),
      msg('Who live in the state and meet its income rules'),
      msg('Who need or recently got emergency care'),
    ],
    steps: [
      {
        title: msg('Get emergency care first'),
        detail: msg(
          'Call 911 or go to the nearest emergency room. Hospitals with emergency rooms must check and stabilize anyone with an emergency, even if they cannot pay.',
        ),
      },
      {
        title: msg('Ask for a financial counselor'),
        detail: msg(
          'Ask the hospital for help applying for Emergency Medicaid. Many hospitals help you apply while you are there.',
        ),
      },
      {
        title: msg('Apply as soon as you can'),
        detail: msg(
          'Apply at the hospital or with your state Medicaid office. Starting in 2027, coverage can only go back 1 or 2 months before you apply.',
        ),
      },
      {
        title: msg('Fill out the application'),
        detail: msg(
          'In most states you do not need a Social Security number for Emergency Medicaid. You may need proof of income and that you live in the state.',
        ),
      },
      {
        title: msg('Pregnant? Ask about prenatal care'),
        detail: msg(
          'Many states have programs that cover check-ups during pregnancy. Ask your state or a community health center.',
        ),
      },
      {
        title: msg('Keep copies and watch for letters'),
        detail: msg('Answer any request for information by the date on the letter.'),
      },
    ],
    prepare: [
      msg('Hospital name and dates of care'),
      msg('Proof of income, if you have it'),
      msg('Proof you live in the state, such as a lease or utility bill'),
    ],
    goodToKnow: [
      msg('Emergency Medicaid only pays for the emergency, not ongoing care.'),
      msg('For bills it does not cover, also apply for the hospital’s financial assistance.'),
      msg(
        'If you are worried about how applying could affect an immigration case, talk with a nonprofit immigration legal service first.',
      ),
    ],
    links: [
      {
        label: msg('Find your state Medicaid office'),
        href: 'https://www.medicaid.gov/about-us/where-can-people-get-help-medicaid-chip',
      },
      {
        label: msg('Find free or low-cost immigration legal help'),
        href: 'https://www.immigrationadvocates.org/legaldirectory/',
      },
    ],
    related: ['hospital-financial-assistance', 'health-centers', 'free-clinics'],
  },
  {
    id: 'va-health-care',
    category: 'coverage',
    icon: 'scale',
    title: msg('VA health care for veterans'),
    summary: msg('Veterans may qualify for health care through the U.S. Department of Veterans Affairs.'),
    forWho: [
      msg('People who served in the active military, naval or air service'),
      msg('Who did not receive a dishonorable discharge'),
    ],
    steps: [
      {
        title: msg('Check your eligibility'),
        detail: msg('Read the eligibility page on VA.gov or call the VA for help.'),
      },
      {
        title: msg('Gather your documents'),
        detail: msg('Use the list below as a guide.'),
      },
      {
        title: msg('Fill out the application'),
        detail: msg(
          'Complete VA Form 10-10EZ online at VA.gov, by phone, by mail, or in person at a VA medical center.',
        ),
      },
      {
        title: msg('Wait for your decision'),
        detail: msg(
          'Most decisions take less than a week. If you have not heard back after a week, call instead of applying again.',
        ),
      },
      {
        title: msg('Schedule your first visit'),
        detail: msg('Once enrolled, choose a VA provider and make your first appointment.'),
      },
    ],
    prepare: [
      msg('Discharge papers (DD214 or equivalent)'),
      msg('Your most recent tax return'),
      msg('Information about other health insurance'),
    ],
    goodToKnow: [msg('VA health care counts as health coverage.')],
    contacts: [
      {
        label: msg('VA health benefits hotline'),
        phone: '1-877-222-8387',
        tel: '+18772228387',
        note: msg('Monday to Friday, 8 a.m. to 8 p.m. Eastern. TTY: 711.'),
      },
    ],
    links: [{ label: msg('How to apply on VA.gov'), href: 'https://www.va.gov/health-care/how-to-apply/' }],
    related: ['marketplace', 'medicare', 'free-enrollment-help'],
  },
  {
    id: 'free-enrollment-help',
    category: 'coverage',
    icon: 'headphones',
    title: msg('Get free help applying'),
    summary: msg(
      'Trained helpers can walk you through applications for free, in person or by phone, and often in your language.',
    ),
    forWho: [msg('Anyone applying for Medicaid, CHIP, Marketplace plans or Medicare')],
    steps: [
      {
        title: msg('Medicaid, CHIP or Marketplace plans'),
        detail: msg(
          'Go to localhelp.healthcare.gov, enter your ZIP code, and choose a free assister or navigator.',
        ),
      },
      {
        title: msg('Medicare'),
        detail: msg('Call SHIP for free, unbiased help from a trained Medicare counselor.'),
      },
      {
        title: msg('Ask a community health center'),
        detail: msg('Many health centers have staff who help patients apply for coverage.'),
      },
      {
        title: msg('Call 211'),
        detail: msg('A free, confidential line that connects you to local help. Interpreters are available.'),
      },
      {
        title: msg('Ask for an interpreter'),
        detail: msg('Free language help is available on official phone lines. Say the name of your language.'),
      },
      {
        title: msg('Protect yourself'),
        detail: msg(
          'Real helpers never charge to help you apply and never need your passwords. Hang up on calls you did not expect that pressure you to choose a plan.',
        ),
      },
    ],
    goodToKnow: [
      msg('Assisters and navigators are free. Insurance agents and brokers can also help, but they are paid by insurance companies.'),
    ],
    contacts: [marketplaceLine, shipLine],
    links: [
      { label: msg('Find local help'), href: 'https://localhelp.healthcare.gov/' },
      { label: msg('Find your SHIP'), href: 'https://www.shiphelp.org/' },
    ],
    related: ['medicaid', 'marketplace', 'medicare'],
  },

  // ---------------------------------------------------------------- Paying for care
  {
    id: 'hospital-financial-assistance',
    category: 'costs',
    icon: 'heart',
    title: msg('Ask a hospital to lower or forgive a bill'),
    summary: msg(
      'Nonprofit hospitals must have a financial assistance program, sometimes called charity care. It can reduce or erase bills for people who qualify.',
    ),
    forWho: [
      msg('People with or without insurance'),
      msg('People who received a hospital bill they cannot afford'),
    ],
    steps: [
      {
        title: msg('Get the financial assistance policy'),
        detail: msg(
          'Nonprofit hospitals must post their policy, application and a plain-language summary on their website, and give paper copies for free.',
        ),
      },
      {
        title: msg('Check the income limits'),
        detail: msg(
          'The policy explains who gets free or discounted care. If you are not sure you qualify, apply anyway.',
        ),
      },
      {
        title: msg('Call the billing office'),
        detail: msg(
          'Say you are applying for financial assistance and ask them to hold the bill and pause collections while they review it.',
        ),
      },
      {
        title: msg('Fill out the application'),
        detail: msg('Include proof of income and household size, and anything else the form asks for.'),
      },
      {
        title: msg('Apply in time'),
        detail: msg(
          'Nonprofit hospitals must accept applications for at least 240 days after your first bill. Sooner is better.',
        ),
      },
      {
        title: msg('Follow up and keep copies'),
        detail: msg(
          'If something is missing, the hospital must tell you what. If you are approved, ask for a refund of anything you overpaid.',
        ),
      },
    ],
    prepare: [
      msg('Hospital bill or account number'),
      msg('Recent income information'),
      msg('Household size'),
      msg('Insurance statement or denial, if you have one'),
    ],
    goodToKnow: [
      msg('You can ask for help even if the bill is overdue or already in collections.'),
      msg('Ask for an interest-free payment plan for any amount left.'),
      msg('Approval is not guaranteed, and for-profit hospitals may have different rules.'),
    ],
    links: [
      {
        label: msg('Read the official CMS guide'),
        href: 'https://www.cms.gov/medical-bill-rights/help/guides/financial-assistance',
      },
    ],
    related: ['bill-review', 'medical-debt', 'emergency-medicaid'],
  },
  {
    id: 'health-centers',
    category: 'costs',
    icon: 'care',
    title: msg('Pay less at a community health center'),
    summary: msg(
      'Community health centers offer medical, dental and mental health care. They charge less if you earn less, and they serve you even if you cannot pay.',
    ),
    forWho: [
      msg('People with or without insurance'),
      msg('People with low or changing income'),
    ],
    steps: [
      {
        title: msg('Search the official directory'),
        detail: msg('Enter your ZIP code or city on the HRSA website to see centers near you.'),
      },
      {
        title: msg('Call the center'),
        detail: msg('Ask what services they offer, whether they have an interpreter, and when they have openings.'),
      },
      {
        title: msg('Ask about the sliding fee discount'),
        detail: msg('Ask how much a visit costs at your income level and what proof of income to bring.'),
      },
      {
        title: msg('Bring what they ask for'),
        detail: msg(
          'If you do not have insurance or identification, tell them when you call. You can usually still be seen.',
        ),
      },
      {
        title: msg('Ask about other help'),
        detail: msg('Many centers also help patients apply for coverage and save on medicines.'),
      },
    ],
    prepare: [
      msg('Proof of income, such as pay stubs'),
      msg('Household size'),
      msg('Insurance card, if you have one'),
    ],
    links: [{ label: msg('Find a health center'), href: 'https://findahealthcenter.hrsa.gov/' }],
    related: ['free-clinics', 'dental-care', 'mental-health-care'],
  },
  {
    id: 'free-clinics',
    category: 'costs',
    icon: 'care',
    title: msg('Find a free or charitable clinic'),
    summary: msg(
      'Free and charitable clinics give care at little or no cost, often run by volunteers. Many serve people without insurance.',
    ),
    forWho: [msg('People without insurance or with very limited coverage')],
    steps: [
      {
        title: msg('Search for a clinic'),
        detail: msg('Use the National Association of Free & Charitable Clinics directory.'),
      },
      {
        title: msg('Call before you go'),
        detail: msg('Hours, services and who they serve are different at each clinic. Some see patients by appointment only.'),
      },
      {
        title: msg('Ask what to bring'),
        detail: msg('Some clinics ask for proof of income or address.'),
      },
      {
        title: msg('Ask about medicines and follow-up care'),
        detail: msg('Many clinics can help with low-cost medicines and referrals.'),
      },
    ],
    links: [{ label: msg('Find a free clinic'), href: 'https://nafcclinics.org/find-clinic/' }],
    related: ['health-centers', 'patient-assistance', 'dental-care'],
  },
  {
    id: 'good-faith-estimate',
    category: 'costs',
    icon: 'document',
    title: msg('No insurance? Get a price estimate first'),
    summary: msg(
      'If you do not have insurance, or choose not to use it, you have the right to a written estimate before planned care. You can challenge a bill that is much higher.',
    ),
    forWho: [msg('People paying for care themselves')],
    steps: [
      {
        title: msg('Ask for a “good faith estimate”'),
        detail: msg(
          'Ask when you schedule. If you book at least 3 business days ahead, or ask for one, the provider usually must give you a written estimate.',
        ),
      },
      {
        title: msg('Read it and keep it'),
        detail: msg('Check what services are listed. Ask questions before your visit.'),
      },
      {
        title: msg('Compare your bill with the estimate'),
        detail: msg('Look at each provider and facility separately.'),
      },
      {
        title: msg('Call the billing office first'),
        detail: msg('Ask why the bill is higher than the estimate.'),
      },
      {
        title: msg('Start a dispute if needed'),
        detail: msg(
          'If a provider charged at least $400 more than its estimate, you can dispute within 120 days of the bill date. There is a $25 fee, and disputing will not raise your costs.',
        ),
      },
    ],
    prepare: [msg('Your good faith estimate'), msg('Your bill')],
    goodToKnow: [
      msg('Estimates are not required for emergency care, or if you schedule less than 3 days ahead.'),
      msg('People with Medicare or Medicaid do not get these estimates.'),
    ],
    contacts: [noSurprisesLine],
    links: [
      {
        label: msg('Dispute a medical bill (CMS)'),
        href: 'https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/dispute-bill',
      },
    ],
    related: ['bill-review', 'hospital-financial-assistance', 'surprise-bills'],
  },
  {
    id: 'surprise-bills',
    category: 'costs',
    icon: 'warning',
    title: msg('Have insurance? Stop surprise bills'),
    summary: msg(
      'The No Surprises Act protects you from most surprise out-of-network bills for emergency care and for some care at in-network hospitals.',
    ),
    forWho: [msg('People with health insurance from a job or a Marketplace plan')],
    steps: [
      {
        title: msg('Compare the bill with your insurance statement'),
        detail: msg('Your insurer sends an “explanation of benefits” that shows what you owe.'),
      },
      {
        title: msg('Check whether you are protected'),
        detail: msg(
          'For emergency care, and for out-of-network doctors you did not choose at an in-network hospital, you usually only owe your in-network share.',
        ),
      },
      {
        title: msg('Call the provider and your insurer'),
        detail: msg('Tell them you believe the bill is protected by the No Surprises Act. Ask them to hold the bill while you check.'),
      },
      {
        title: msg('File a complaint if it is not fixed'),
        detail: msg('Call the No Surprises Help Desk or submit a complaint online.'),
      },
      {
        title: msg('Appeal denied claims'),
        detail: msg('If your insurer denies a claim, you have the right to appeal. Ask how.'),
      },
    ],
    prepare: [msg('The bill'), msg('Your explanation of benefits'), msg('Your insurance card')],
    goodToKnow: [msg('Ground ambulance bills are not covered by these protections, but some states have their own rules.')],
    contacts: [noSurprisesLine],
    links: [{ label: msg('Know your medical bill rights'), href: 'https://www.cms.gov/medical-bill-rights' }],
    related: ['bill-review', 'good-faith-estimate', 'medical-debt'],
  },
  {
    id: 'bill-review',
    category: 'costs',
    icon: 'bill',
    title: msg('Check and lower a medical bill'),
    summary: msg(
      'Medical bills often have mistakes, and many providers will lower a bill or set up a payment plan if you ask.',
    ),
    forWho: [msg('Anyone with a medical bill they do not understand or cannot afford')],
    steps: [
      {
        title: msg('Ask for an itemized bill'),
        detail: msg('It lists every charge. You have the right to ask for it.'),
      },
      {
        title: msg('Look for mistakes'),
        detail: msg('Check for charges listed twice, services you did not get, and the wrong dates or names.'),
      },
      {
        title: msg('Compare with your insurance statement'),
        detail: msg('If you have insurance, make sure the claim was sent and paid correctly.'),
      },
      {
        title: msg('Call the billing office'),
        detail: msg(
          'Ask them to fix errors. Ask about discounts for paying yourself and about financial assistance.',
        ),
      },
      {
        title: msg('Ask for a payment plan'),
        detail: msg('Ask for a monthly amount you can afford, with no interest.'),
      },
      {
        title: msg('Get it in writing'),
        detail: msg('Write down who you spoke with and when, and ask for any agreement in writing.'),
      },
    ],
    prepare: [msg('Your bill'), msg('Insurance statements, if you have them'), msg('A notebook for call notes')],
    goodToKnow: [msg('Use Keystone’s Translate page to put confusing bill language into plain words.')],
    contacts: [noSurprisesLine],
    links: [{ label: msg('Explore medical bill rights'), href: 'https://www.cms.gov/medical-bill-rights' }],
    related: ['hospital-financial-assistance', 'medical-debt', 'good-faith-estimate'],
  },
  {
    id: 'medical-debt',
    category: 'costs',
    icon: 'scale',
    title: msg('Dealing with medical debt'),
    summary: msg('If a medical bill went to collections, you still have options and rights.'),
    forWho: [msg('People with unpaid medical bills or calls from debt collectors')],
    steps: [
      {
        title: msg('Do not ignore letters'),
        detail: msg('Open every letter. Deadlines matter, and ignoring a lawsuit can lead to a court judgment.'),
      },
      {
        title: msg('Check that the debt is correct'),
        detail: msg('Ask for an itemized bill. Make sure insurance was billed and the amount is right.'),
      },
      {
        title: msg('Ask the hospital about financial assistance'),
        detail: msg('You may still qualify, even after the bill went to collections.'),
      },
      {
        title: msg('Respond to debt collectors in writing'),
        detail: msg(
          'If you think the debt is wrong, dispute it in writing within 30 days of the collector’s first notice and ask for proof.',
        ),
      },
      {
        title: msg('Check your credit reports'),
        detail: msg('Get free reports at AnnualCreditReport.com and dispute any mistakes.'),
      },
      {
        title: msg('Get free help'),
        detail: msg('Contact the Consumer Financial Protection Bureau or a local legal aid office.'),
      },
    ],
    goodToKnow: [
      msg(
        'The three big credit bureaus do not report medical debts under $500, remove medical debts once they are paid, and wait a year before reporting unpaid ones.',
      ),
      msg('Some states have extra protections for medical debt.'),
    ],
    contacts: [
      {
        label: msg('Consumer Financial Protection Bureau'),
        phone: '1-855-411-2372',
        tel: '+18554112372',
      },
    ],
    links: [
      { label: msg('Get your free credit reports'), href: 'https://www.annualcreditreport.com/' },
      { label: msg('Submit a complaint to the CFPB'), href: 'https://www.consumerfinance.gov/complaint/' },
    ],
    related: ['hospital-financial-assistance', 'bill-review'],
  },
  {
    id: 'mental-health-care',
    category: 'costs',
    icon: 'headphones',
    title: msg('Affordable mental health and addiction care'),
    summary: msg('Free and low-cost help is available for mental health and substance use, with or without insurance.'),
    forWho: [msg('Anyone looking for counseling, therapy or addiction treatment')],
    steps: [
      {
        title: msg('In a crisis, call or text 988'),
        detail: msg('The 988 Suicide & Crisis Lifeline is free and open 24 hours a day. In danger, call 911.'),
      },
      {
        title: msg('Call the SAMHSA National Helpline'),
        detail: msg(
          'Free, confidential treatment referrals 24 hours a day, in English and Spanish. They can find programs with sliding fees.',
        ),
      },
      {
        title: msg('Search FindTreatment.gov'),
        detail: msg('Filter for programs that are free, use a sliding fee, or accept Medicaid or Medicare.'),
      },
      {
        title: msg('Ask a community health center'),
        detail: msg('Many offer counseling at prices based on income.'),
      },
      {
        title: msg('Have insurance? Call the number on your card'),
        detail: msg('Ask for a list of in-network mental health providers who are taking new patients.'),
      },
    ],
    contacts: [
      { label: msg('988 Suicide & Crisis Lifeline'), phone: '988', tel: '988', note: msg('Call or text, 24/7.') },
      {
        label: msg('SAMHSA National Helpline'),
        phone: '1-800-662-4357',
        tel: '+18006624357',
        note: msg('Free and confidential, 24/7. TTY: 1-800-487-4889.'),
      },
    ],
    links: [{ label: msg('Search FindTreatment.gov'), href: 'https://findtreatment.gov/' }],
    related: ['health-centers', 'free-clinics', 'medicaid'],
  },
  {
    id: 'dental-care',
    category: 'costs',
    icon: 'heart',
    title: msg('Find low-cost dental care'),
    summary: msg('Dental care can be expensive, but there are lower-cost places to go.'),
    forWho: [msg('Children and adults who need affordable dental care')],
    steps: [
      {
        title: msg('Check community health centers'),
        detail: msg('Many have dentists and charge based on income.'),
      },
      {
        title: msg('Try a dental school'),
        detail: msg('Students treat patients under supervision, often at lower prices.'),
      },
      {
        title: msg('Children: use Medicaid or CHIP'),
        detail: msg('Both cover children’s dental care. Find a dentist with the Insure Kids Now Dentist Locator.'),
      },
      {
        title: msg('Ask your state or local health department'),
        detail: msg('Many run or know about low-cost dental programs.'),
      },
    ],
    links: [
      {
        label: msg('Finding low-cost dental care (NIH)'),
        href: 'https://www.nidcr.nih.gov/health-info/finding-dental-care',
      },
      { label: msg('Find a health center'), href: 'https://findahealthcenter.hrsa.gov/' },
    ],
    related: ['health-centers', 'chip', 'free-clinics'],
  },

  // ---------------------------------------------------------------- Medicines
  {
    id: 'extra-help',
    category: 'medicines',
    icon: 'pill',
    title: msg('Extra Help with Medicare drug costs'),
    summary: msg(
      'A Medicare program that lowers drug plan premiums, deductibles and copays for people with limited income and savings.',
    ),
    forWho: [msg('People with Medicare who have limited income and savings')],
    steps: [
      {
        title: msg('Check whether you already have it'),
        detail: msg(
          'You get Extra Help automatically if you have full Medicaid, Supplemental Security Income, or help from your state paying your Part B premium.',
        ),
      },
      {
        title: msg('Check the limits'),
        detail: msg(
          'In 2026, the limits were $23,940 in yearly income and $18,090 in savings for one person, or $32,460 and $36,100 for a married couple. They usually go up each year.',
        ),
      },
      {
        title: msg('Apply with Social Security'),
        detail: msg('Apply online at SSA.gov/extrahelp or call Social Security. It is free.'),
      },
      {
        title: msg('Watch for your letter'),
        detail: msg('Social Security will mail you a decision.'),
      },
      {
        title: msg('Make sure you have a drug plan'),
        detail: msg('Extra Help works with a Medicare drug plan. Join one if you do not have one.'),
      },
    ],
    prepare: [msg('Bank statements'), msg('Social Security or pension statements'), msg('Your Medicare card')],
    goodToKnow: [
      msg('Your home and car do not count as savings.'),
      msg('With Extra Help, you do not pay a late enrollment penalty for drug coverage.'),
    ],
    contacts: [socialSecurityLine, medicareLine],
    links: [{ label: msg('Apply on SSA.gov'), href: 'https://www.ssa.gov/medicare/part-d-extra-help' }],
    related: ['medicare-savings', 'pharmacy-savings', 'medicare'],
  },
  {
    id: 'patient-assistance',
    category: 'medicines',
    icon: 'pill',
    title: msg('Free or low-cost medicine from drug companies'),
    summary: msg(
      'Many drug companies and nonprofits run programs that give medicine free or at low cost to people who qualify.',
    ),
    forWho: [msg('People without insurance, or whose insurance does not cover a medicine well')],
    steps: [
      {
        title: msg('Find the exact name of your medicine'),
        detail: msg('Use the name and strength printed on the prescription label.'),
      },
      {
        title: msg('Search for programs'),
        detail: msg('Search NeedyMeds or the Medicine Assistance Tool. You do not need to share personal information to search.'),
      },
      {
        title: msg('Read the rules'),
        detail: msg('Programs often have income limits and may ask about your insurance.'),
      },
      {
        title: msg('Ask your doctor’s office to help'),
        detail: msg('Many forms need your prescriber’s signature. Some offices have staff who do this.'),
      },
      {
        title: msg('Send the application and keep copies'),
        detail: msg('Write down when it is due to be renewed. Many programs must be renewed every year.'),
      },
    ],
    prepare: [msg('Your prescription'), msg('Proof of income'), msg('Insurance information, if any')],
    goodToKnow: [msg('Never pay a company to sign you up for a program that is free.')],
    links: [
      { label: msg('Search NeedyMeds'), href: 'https://www.needymeds.org/' },
      { label: msg('Search the Medicine Assistance Tool'), href: 'https://medicineassistancetool.org/' },
    ],
    related: ['pharmacy-savings', 'extra-help', 'free-clinics'],
  },
  {
    id: 'pharmacy-savings',
    category: 'medicines',
    icon: 'bill',
    title: msg('Pay less at the pharmacy'),
    summary: msg('A few questions at the pharmacy counter can lower what you pay.'),
    forWho: [msg('Anyone who pays for prescriptions')],
    steps: [
      {
        title: msg('Ask for a generic'),
        detail: msg('Generic medicines work the same way and usually cost much less. Ask your doctor or pharmacist.'),
      },
      {
        title: msg('Ask for the cash price'),
        detail: msg('Sometimes paying without insurance costs less than your copay. Ask the pharmacist to check both.'),
      },
      {
        title: msg('Compare pharmacies'),
        detail: msg('Prices for the same medicine can be very different from one pharmacy to the next.'),
      },
      {
        title: msg('Ask about a 90-day supply'),
        detail: msg('Larger supplies or mail order can cost less for medicines you take every day.'),
      },
      {
        title: msg('Have Medicare? Spread out your costs'),
        detail: msg(
          'The Medicare Prescription Payment Plan lets you pay drug costs in monthly amounts. Covered insulin costs no more than $35 a month.',
        ),
      },
    ],
    goodToKnow: [
      msg('Never stop or change a medicine to save money without talking to your doctor or pharmacist first.'),
    ],
    links: [
      { label: msg('Medicare help with drug costs'), href: 'https://www.medicare.gov/basics/costs/help/drug-costs' },
    ],
    related: ['patient-assistance', 'extra-help'],
  },
]

export function getGuide(id: GuideId) {
  return guides.find((guide) => guide.id === id)
}

export function guidesIn(category: GuideCategory) {
  return guides.filter((guide) => guide.category === category)
}
