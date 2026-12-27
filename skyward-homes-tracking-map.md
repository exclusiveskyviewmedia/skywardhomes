# Skyward Homes: Meta Pixel tracking map

Pixel ID: 4743578369234303. The base code (PageView) is in the head of every page, and `assets/track.js` records everything below. No names, phone numbers or emails are ever sent to Meta, only choices such as house type, urgency and area.

## Fires on every page
| Event | Type | When | Details sent |
|---|---|---|---|
| PageView | Standard | Page loads | Meta default |
| ViewContent | Standard | Page loads | page name, branch |
| SessionStart | Custom | First page of a visit | utm_source, utm_medium, utm_campaign, utm_content, referrer |
| ScrollDepth | Custom | Visitor reaches 25%, 50%, 75%, 90% of the page | percent |
| TimeOnPage | Custom | 30s, 60s, 120s, 300s of active time (tab visible) | seconds |
| SectionView | Custom | Each section is at least half visible, once per page view | section heading |
| CTA_Click | Custom | Any button that opens the form, or a button-style link | button text, where on the page (header, hero, banner, floating button, footer, section name) |
| NavClick / FooterClick | Custom | Menu, logo or footer link | link text, destination |
| MenuOpen | Custom | Mobile menu button | none |
| FAQOpen | Custom | A question is opened | question text |
| GroupJoinClick | Custom | Direct click on the house hunting WhatsApp group button | button text, location |
| CustomerCareClick + Contact | Custom + Standard | Click on a customer care WhatsApp link | button text, location |
| OutboundClick | Custom | Link to another website | address |
| PageExit | Custom | Visitor leaves the page (best effort, can be lost) | seconds, max scroll |

## Form journey (all forms)
| Step | Event | Notes |
|---|---|---|
| 1 | FormOpen | Form pop-up appears. form_type = Abuja rental form, Kaduna rental form or General enquiry form |
| 2 | FormStart | Visitor first touches a field |
| 3 | FormFieldSelected | Each dropdown or area/location choice (house type, urgency, areas, branch) |
| 4 | FormSubmitAttempt | Send button pressed |
| 5a | FormError | Validation or sending problem, with the message |
| 5b | Lead (Standard) | Formspree accepted the form. Sends branch, property_type, urgency, locations, source_page, form_type |
| 6 | ThankYouView | Thank-you screen shown |
| 7 | WhatsAppRedirect | Countdown reaches 0 and the visitor is sent to WhatsApp (best effort) |
| 7 | RepChatClick + Contact | Visitor clicks "Chat with our representative now" |
| Exit | FormAbandon | Form closed without sending. started = true or false |

## Page by page

### Home (/)
- **Loads:** PageView, ViewContent (Home), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** What is Skyward Homes?; Real estate should not feel like a gamble.; Everything property, under one roof; Why people feel safe with Skyward Homes; Two branches, one standard; Three easy steps. No stories.; We are real, registered and easy to find; Apartments, houses and commercial spaces for rent in Abuja and Kaduna; Skyward Homes at a glance; Ready when you are
- **Buttons that open the form (CTA_Click):** "Get started"; "Get started now"; "I am ready for stress-free property"; "Start with a quick chat"; "Talk to us"
- **Form:** General enquiry form (what you need, branch). Lead then redirect to WhatsApp DM 2349024749976 after 7 seconds.

### About (/about/)
- **Loads:** PageView, ViewContent (About), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** What does Skyward Homes stand for?; Our story; What we stand for; Meet the people behind your next move; We are real, registered and easy to find; Skyward Homes at a glance; Let us make it easy
- **Buttons that open the form (CTA_Click):** "Get started"; "Start my stress-free journey"; "Start with a quick chat"; "Talk to our team"; "Talk to us"; "Work with us"
- **Form:** General enquiry form (what you need, branch). Lead then redirect to WhatsApp DM 2349024749976 after 7 seconds.

### Services (/services/)
- **Loads:** PageView, ViewContent (Services), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** What services does Skyward Homes offer?; How can we help you today?; Simple from start to finish; Questions? We love those.; Real estate services in Abuja and Kaduna, Nigeria; Not sure which service fits?
- **Buttons that open the form (CTA_Click):** "Ask our team"; "Enquire about this"; "Get started"; "Talk to us"
- **FAQ questions (FAQOpen):** Do you handle both residential and commercial property?; How fast will I hear back?; Which cities do you serve?; Can I get help if I am not sure what I need?
- **Form:** General enquiry form (what you need, branch). Lead then redirect to WhatsApp DM 2349024749976 after 7 seconds.

### Guides (/guides/)
- **Loads:** PageView, ViewContent (Guides), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** What should I know before renting in Nigeria?; Your questions, answered; Nigerian property terms, explained; Still have a question?
- **Buttons that open the form (CTA_Click):** "Ask our team"; "Ask us now"; "Get started"; "Talk to us"
- **Form:** General enquiry form (what you need, branch). Lead then redirect to WhatsApp DM 2349024749976 after 7 seconds.

### Abuja Branch (/abuja/)
- **Loads:** PageView, ViewContent (Abuja Branch), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** Tired of Abuja agent wahala? Pull up a chair, friend.; Where do you want to wake up?; Three easy steps. No stories.; Why people feel safe with Skyward Homes; Meet the people behind your next home; We're real, registered and easy to find; New houses drop in our WhatsApp group daily; Questions? We love those.; 24hr customer service and complaint centre
- **Buttons that open the form (CTA_Click):** "Find my apartment in 24hrs"; "Get apartment"; "Get my apartment"; "Get started"; "I'm ready for stress-free renting"; "Match me with a home"; "Request an apartment"; "Start my stress-free house hunt"; "Start with a quick chat"; "Talk to a Skyward rep"; "Talk to a rep"
- **FAQ questions (FAQOpen):** How fast will I get an apartment?; Which areas do you cover?; What house types do you have?; Is the pricing fair?; What if I have a complaint?
- **Direct group buttons (GroupJoinClick):** "Join house hunting group"; "Join our house hunting WhatsApp Group now"; "Join the house hunting group"
- **Customer care buttons (CustomerCareClick + Contact):** "Reach customer service / complaints"
- **Form:** Abuja rental form: name, phone, email, house type, areas. After Lead the visitor sees the thank-you screen and is redirected to WhatsApp DM 2349024749976 (10 seconds).

### Kaduna Branch (/kaduna/)
- **Loads:** PageView, ViewContent (Kaduna Branch), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** Tired of Kaduna agent wahala? Pull up a chair, friend.; Where in Kaduna do you want to be?; Three easy steps. No stories.; Why people feel safe with Skyward Homes; Meet the people behind your next home; We're real, registered and easy to find; Your Kaduna home is one chat away; Questions? We love those.; 24hr customer service and complaint centre
- **Buttons that open the form (CTA_Click):** "Chat with a rep"; "Chat with a rep now"; "Find my apartment in 24hrs"; "Get apartment"; "Get started"; "I'm ready for stress-free renting"; "Match me with a home"; "Request an apartment"; "Start my stress-free house hunt"; "Start with a quick chat"; "Talk to a Kaduna rep"; "Talk to a Skyward rep"
- **FAQ questions (FAQOpen):** How fast will I get an apartment?; Is Skyward Homes really in Kaduna?; Which areas do you cover?; What can I rent through you?; Is the pricing fair?; What if I have a complaint?
- **Direct group buttons (GroupJoinClick):** "Join the house hunting group"
- **Customer care buttons (CustomerCareClick + Contact):** "Reach customer service / complaints"
- **Form:** Kaduna rental form: name, phone, email, apartment type, urgency, locations. After Lead the visitor sees the thank-you screen and is redirected to WhatsApp DM 2349024749976 (7 seconds).

### Contact (/contact/)
- **Loads:** PageView, ViewContent (Contact), SessionStart if first page, scroll and time events as the visitor stays.
- **Sections tracked (SectionView):** How do I contact Skyward Homes?; Choose the best way to reach us; Two branches. One caring team.; Questions? We love those.; Prefer to talk it through?
- **Buttons that open the form (CTA_Click):** "Abuja enquiry"; "Contact us now"; "Get started"; "Kaduna enquiry"; "Send us a message"; "Talk to us"
- **FAQ questions (FAQOpen):** How soon will someone respond?; Where do I send a complaint?; Do you have an office I can visit?
- **Customer care buttons (CustomerCareClick + Contact):** "Chat with customer care"
- **Form:** General enquiry form (what you need, branch). Lead then redirect to WhatsApp DM 2349024749976 after 7 seconds.

## Where to see it
1. Meta **Events Manager > Data sources > your pixel > Overview** shows PageView, ViewContent, Lead and Contact.
2. Use **Test events** (enter your site address) to watch events appear live while you click around.
3. Custom events (CTA_Click, ScrollDepth, FormOpen, ThankYouView and the rest) show under **Overview > Custom events** and can be turned into **Custom conversions** for ad optimisation.

## Suggested setup for your ads
- Optimise Abuja and Kaduna ad sets for **Lead**.
- Build retargeting audiences from FormOpen or FormAbandon (people who nearly enquired), ScrollDepth 75 and GroupJoinClick.
- Compare the CTA_Click location values to learn which button placement works best.

## Good to know
- Numbers only appear after the site is live and visitors arrive. Nothing here is historical data.
- PageExit and WhatsAppRedirect fire just as the page unloads, so a few may be lost.
- Ad blockers and browsers with strict privacy settings can block the pixel, so Meta will show fewer events than real visits.
- Under the Nigeria Data Protection Act, consider adding a short cookie and tracking notice and a privacy policy page.
- Do not paste the pixel twice (for example in your host's settings as well). It would double-count PageView.
