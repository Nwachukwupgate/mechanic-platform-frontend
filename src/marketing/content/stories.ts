import type { StoryStep } from '../components/AppStory'
import {
  ScreenBuildQuote,
  ScreenChat,
  ScreenJobBoard,
  ScreenMap,
  ScreenPay,
  ScreenPost,
  ScreenQuotes,
  ScreenTrack,
  ScreenWallet,
} from '../components/PhoneScreens'

export const driverStory: StoryStep[] = [
  {
    title: 'Tell us what is wrong',
    body: 'Pick your car, choose the kind of fault, describe it in your own words and add a couple of photos. It takes about two minutes.',
    Screen: ScreenPost,
  },
  {
    title: 'Verified mechanics nearby see it',
    body: 'Your job goes to verified mechanics around you. Prefer someone in particular? Pick them from the map and send it to them directly.',
    Screen: ScreenMap,
  },
  {
    title: 'Compare itemised quotes',
    body: 'Quotes arrive with parts, labour and fees listed in naira. For harder faults a mechanic can offer an inspection visit first.',
    Screen: ScreenQuotes,
  },
  {
    title: 'Accept, then chat and call',
    body: 'When you accept a quote, chat opens and you can call the mechanic to agree the time and place.',
    Screen: ScreenChat,
  },
  {
    title: 'Follow the job',
    body: 'See each stage as it happens, from on the way to done. If more work is needed, nothing changes until you accept the new price.',
    Screen: ScreenTrack,
  },
  {
    title: 'Pay securely, then rate',
    body: 'Pay in the app through Paystack when you are happy, and leave a rating to help the next driver choose.',
    Screen: ScreenPay,
  },
]

export const mechanicStory: StoryStep[] = [
  {
    title: 'See jobs near your workshop',
    body: 'Open requests from drivers around you show up on your dashboard, with the car, the fault and photos.',
    Screen: ScreenJobBoard,
  },
  {
    title: 'Send a clear quote',
    body: 'List parts line by line, add your labour and any other fees. Or offer an inspection visit when you need to see the car first.',
    Screen: ScreenBuildQuote,
  },
  {
    title: 'Win the job and do the work',
    body: 'When the driver accepts, chat and their phone number open so you can arrange the visit. Update the status as you go.',
    Screen: ScreenChat,
  },
  {
    title: 'Get paid to your bank',
    body: 'In-app payments land in your wallet. Withdraw to your Nigerian bank account whenever you like.',
    Screen: ScreenWallet,
  },
]
