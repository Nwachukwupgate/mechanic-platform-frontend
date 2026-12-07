export type FaqItem = { q: string; a: string }
export type FaqGroup = { title: string; items: FaqItem[] }

export const faqGroups: FaqGroup[] = [
  {
    title: 'For drivers',
    items: [
      {
        q: 'How do I find a mechanic?',
        a: 'Add your vehicle, pick the fault (mechanical, electrical or other), describe it and add a few photos. Then either post it so nearby mechanics can quote, or pick a mechanic from the map and send the request to them.',
      },
      {
        q: 'Why do you ask for photos?',
        a: 'Clear photos help mechanics quote accurately before they visit. For faults that are hard to describe, such as "other mechanical", we ask for at least two.',
      },
      {
        q: 'What is in a quote?',
        a: 'Each quote lists parts (item by item where the mechanic adds them), labour, and any other fees, with the total in naira. You can compare quotes side by side, ask the mechanic questions, and accept the one you want.',
      },
      {
        q: 'When can I chat with or call the mechanic?',
        a: 'Chat opens once you accept a quote. The mechanic’s phone number shows while the job is active, and is hidden again once the job is finished.',
      },
      {
        q: 'What if I am not happy with the work?',
        a: 'You can open a dispute or report the job from the booking in the app, and our team will step in. You can also rate the mechanic, and block them from your future jobs.',
      },
    ],
  },
  {
    title: 'Quotes and payment',
    items: [
      {
        q: 'What is an inspection visit?',
        a: 'Some faults need to be seen before anyone can price the repair. A mechanic can offer an inspection visit for a small fee. You pay the fee, they visit and diagnose, then send the full repair quote for you to accept or decline.',
      },
      {
        q: 'How do I pay?',
        a: 'In the app, through Paystack’s secure checkout. If you agree to pay the mechanic cash in hand, you can mark the job as paid directly instead.',
      },
      {
        q: 'Can the price change after I accept?',
        a: 'If the mechanic finds more work is needed, they send an updated breakdown. Nothing changes until you accept it, and you can decline it.',
      },
    ],
  },
  {
    title: 'For mechanics',
    items: [
      {
        q: 'How do I join?',
        a: 'Download the app or sign up on the website as a mechanic, then complete your workshop profile, services and location, and upload your certificate. Our team verifies your profile before you appear to customers as verified.',
      },
      {
        q: 'How do I get jobs?',
        a: 'Open requests near your workshop appear on your dashboard. Customers can also send requests to you directly. Send a quote with your parts and labour, and the job is yours when the customer accepts.',
      },
      {
        q: 'How do I get paid?',
        a: 'When a customer pays in the app, your earnings go to your wallet and you can withdraw to your Nigerian bank account. If a customer pays you cash, the platform fee for that job is added to what you owe and you can settle it from your wallet.',
      },
      {
        q: 'What does the platform charge?',
        a: 'A fee on labour only. Parts and other costs you pass on are not charged. Every quote must include labour for this reason.',
      },
    ],
  },
]
