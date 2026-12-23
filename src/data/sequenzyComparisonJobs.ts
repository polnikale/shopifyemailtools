export interface SequenzyComparisonJob { job: string; check: string; boundary: string; }

export const sequenzyComparisonJobs: Record<string, SequenzyComparisonJob> = {
  "activecampaign-vs-klaviyo": {
    "job": "Draft climbing-equipment education for shoppers interested in the relevant harness or rack category, then make the next message follow current purchase state.",
    "check": "An order should end the corresponding cart or research reminder; verify category and variant mapping before enabling it.",
    "boundary": "Sales pipeline work and specialist prediction requirements remain separate from this Shopify email job."
  },
  "aftership-email-vs-klaviyo": {
    "job": "Prepare tea-care and replenishment drafts using the customer's actual purchased tin and current order context.",
    "check": "Check a gift order, a subsequent purchase and changed product availability before a refill reminder.",
    "boundary": "A fixed calendar is not proof of replenishment need, and shipping or subscription truth must stay authoritative."
  },
  "attentive-vs-activecampaign": {
    "job": "Use Sequenzy for board-game preorder education and later product-care email rather than treat every preorder buyer as ready for another promotion.",
    "check": "A current unfulfilled order or completed purchase should change eligibility before the next reminder.",
    "boundary": "Evaluate required SMS geography and account policy independently; email capability does not establish channel parity."
  },
  "attentive-vs-mailchimp": {
    "job": "Draft a keyboard group-buy update for an eligible audience using the real close date and current item state.",
    "check": "Close the group buy while a reminder waits and verify that obsolete promotional copy is not dispatched.",
    "boundary": "Keep deadlines and inventory rules managed in Shopify and confirm queued emails stop cleanly when items sell out."
  },
  "brevo-vs-mailchimp": {
    "job": "Keep a board-game allocation update separate from an optional newsletter and cart-recovery draft.",
    "check": "Exercise an already allocated buyer, a new purchaser and a withdrawn newsletter preference.",
    "boundary": "Purchase history and service-message purpose do not automatically authorize recurring marketing."
  },
  "brevo-vs-omnisend": {
    "job": "Prepare roast-specific coffee guidance and a separately eligible reorder campaign using Shopify order context.",
    "check": "Confirm that a paused subscription, changed roast, or newer order immediately updates or cancels the reminder.",
    "boundary": "Confirm the external subscription signal and channel scope rather than assume every store extension is equivalent."
  },
  "drip-vs-activecampaign": {
    "job": "Draft coffee replenishment help for the purchased product while a current subscription or pause governs later promotion.",
    "check": "Test a pause followed by a resumed order and prevent an old reminder from becoming a duplicate ask.",
    "boundary": "Billing, subscription scheduling and sales CRM ownership remain outside the email draft."
  },
  "drip-vs-attentive": {
    "job": "Use the keyboard order and product context to prepare setup guidance after a completed group buy.",
    "check": "A paid order should end recovery and a closed preorder should prevent an obsolete cart invitation.",
    "boundary": "A single email workflow is not evidence of identical SMS service or global carrier coverage."
  },
  "drip-vs-brevo": {
    "job": "Prepare a limited-vinyl release draft using current product availability and an eligible audience.",
    "check": "Sell out the pressing after draft approval and check that the queued offer changes or stops.",
    "boundary": "Inventory and offer terms are store facts; attribution does not establish incremental sales."
  },
  "drip-vs-mailchimp": {
    "job": "Write a camping guide that differs for ultralight and family-tent interests, then connect follow-up to current customer and purchase context.",
    "check": "A purchase or changed preference should end the corresponding research lesson without changing unrelated publication choices.",
    "boundary": "Quiz intent, current order state and email permission are separate inputs to maintain."
  },
  "drip-vs-postscript": {
    "job": "Use Sequenzy to prepare game-release email and post-purchase education while keeping the purpose distinct from an SMS program.",
    "check": "A paid preorder or fulfillment hold should remove obsolete acquisition or win-back eligibility.",
    "boundary": "Confirm SMS destinations and required production scope separately from the email case."
  },
  "drip-vs-sendlane": {
    "job": "Prepare harness-selection education for an eligible shopper and a different care lesson after purchase.",
    "check": "Test a completed order and an unavailable variant before the next scheduled message.",
    "boundary": "Specialist safety, fit or technical claims need an approved source; a native draft must not invent them."
  },
  "firepush-vs-omnisend": {
    "job": "Use Sequenzy for a pottery studio's email welcome and glaze-kit education, with a separate audience for class-interest updates.",
    "check": "A class booking, kit purchase or withdrawal should stop the inappropriate reminder branch.",
    "boundary": "Firepush's current role is web push only; browser subscription and email permission must not be treated as interchangeable."
  },
  "klaviyo-vs-drip": {
    "job": "Prepare coffee setup education from the purchased blend, then evaluate a separately eligible later reorder draft.",
    "check": "A gift purchase, subscription pause or new order should prevent the wrong replenishment prompt.",
    "boundary": "Validate the current store and subscription mappings rather than infer intent from elapsed time alone."
  },
  "klaviyo-vs-mailchimp": {
    "job": "Draft a limited-pressing announcement for interested readers while excluding shoppers who already purchased the release.",
    "check": "Change stock and the customer's order state after approval and re-evaluate eligibility before sending.",
    "boundary": "Editorial preferences, inventory and purchase exits are distinct from a guaranteed recovery or revenue claim."
  },
  "klaviyo-vs-omnisend": {
    "job": "Prepare different climbing-store drafts for harness researchers and customers ready for care guidance after purchase.",
    "check": "Exercise a changed variant, completed order and withdrawn preference before the next message.",
    "boundary": "Use real category and variant inputs; a native workflow does not prove specialist prediction or channel equivalence."
  },
  "klaviyo-vs-postscript": {
    "job": "Keep a store's email product story and post-purchase guidance beside the actual order and catalog state.",
    "check": "A completed cart or unavailable item should stop a stale reminder without changing separately recorded SMS permission.",
    "boundary": "Sequenzy's SMS beta has its own paid-plan, geography and consent limits; compare the required channel job separately."
  },
  "klaviyo-vs-privy": {
    "job": "Turn an opted-in camping preference into a useful product-selection email rather than a generic acquisition discount.",
    "check": "A purchase or updated preference should end the corresponding acquisition follow-up.",
    "boundary": "Signup display targeting and incentive policy require their own evaluation; email flows do not prove identical onsite acquisition controls."
  },
  "klaviyo-vs-shopify-email": {
    "job": "Use Sequenzy when the merchant wants native campaign drafts and a maintained order-connected education flow beyond a simple recurring newsletter.",
    "check": "A purchased item should select the relevant setup lesson and end the old cart reminder.",
    "boundary": "Compare the actual workflow and operating effort with the native baseline rather than assume extra software is always required."
  },
  "klaviyo-vs-yotpo-email-sms": {
    "job": "Rebuild an eligible email welcome and product-care path in Sequenzy using retained permission evidence and current Shopify orders.",
    "check": "A returning customer should not receive a new-subscriber reward or replayed historical onboarding after import.",
    "boundary": "Yotpo messaging is historical here; confirm the records actually retained rather than promise current export or recovery access."
  },
  "marsello-vs-klaviyo": {
    "job": "Draft a retail product-care email using the actual Shopify purchase and a separately eligible later announcement.",
    "check": "A return, cancellation or subsequent order should update the next message's eligibility.",
    "boundary": "Loyalty balances, point-of-sale behavior and reward accounting remain separate store-system requirements."
  },
  "marsello-vs-yotpo-email-sms": {
    "job": "Use current Shopify customer and order context to rebuild useful email education after a historical messaging change.",
    "check": "Test an imported returning buyer and a canceled order without triggering another acquisition incentive.",
    "boundary": "Do not equate email migration with loyalty or reward migration, or assume retired-sender records can still be fetched."
  },
  "omnisend-vs-attentive": {
    "job": "Prepare a tea-store email story and care sequence while choosing recipients from actual product and order state.",
    "check": "Confirm that a gift order, recent purchase, or subscription pause updates or exits the follow-up flow.",
    "boundary": "An email recommendation does not require a second SMS stack; validate any required channel separately."
  },
  "omnisend-vs-drip": {
    "job": "Use a camping purchase to choose the appropriate setup draft and stop the earlier product-research reminder.",
    "check": "Exercise the wrong tent variant, a paid cart and an unavailable item before dispatch.",
    "boundary": "The store owns variant, stock and permission truth; native drafts are not evidence of observed recovery."
  },
  "omnisend-vs-mailchimp": {
    "job": "Keep a recurring product digest distinct from a first-purchase education flow using Shopify customer context.",
    "check": "A changed publication preference should not be treated as a new purchase, and an order should end cart recovery.",
    "boundary": "Compare audiences, source fields and message purpose before consolidating existing campaigns."
  },
  "omnisend-vs-postscript": {
    "job": "Draft a limited-release vinyl email and connect the reminder to current stock and purchase eligibility.",
    "check": "An order or sold-out pressing should end the obsolete promotional branch.",
    "boundary": "Email, SMS and browser push have separate eligibility; do not infer identical coverage from a combined interface."
  },
  "omnisend-vs-privy": {
    "job": "Use the signup promise to prepare a relevant welcome draft and the first purchase to select useful next-step guidance.",
    "check": "A returning buyer or completed cart should avoid a duplicate acquisition reward.",
    "boundary": "Onsite form targeting, incentive calculation and native display controls remain separate requirements."
  },
  "omnisend-vs-shopify-email": {
    "job": "Evaluate Sequenzy for a merchant who wants to maintain branded drafts and purchase-connected follow-up in the same workspace.",
    "check": "Reproduce one cart-to-order exit and one purchased-item lesson against the native baseline.",
    "boundary": "Add a sender only when the demonstrated workflow and operating benefit justify the migration work."
  },
  "omnisend-vs-yotpo-email-sms": {
    "job": "Rebuild a consented product digest and a purchase-aware welcome flow using current Shopify data after the historical sender is retired.",
    "check": "Import a returning customer, current opt-out and paid order without replaying the signup sequence.",
    "boundary": "Retained files, live queue ownership and channel permission need separate reconciliation; retirement does not establish current recovery availability."
  },
  "postscript-vs-activecampaign": {
    "job": "Use Sequenzy for a store's opted-in product education while the sales or SMS systems retain their own authoritative records.",
    "check": "A wholesale sample becoming an order should stop the old sample-follow-up path.",
    "boundary": "Deal management and production SMS scope are independent requirements, not implied by event-connected email."
  },
  "postscript-vs-aftership-email": {
    "job": "Prepare post-purchase setup and replenishment drafts from the purchased coffee or tea product and its current order state.",
    "check": "A canceled order, gift recipient or active subscription should change the follow-up decision.",
    "boundary": "Shipping notices, subscription scheduling and SMS permission remain separately owned."
  },
  "postscript-vs-attentive": {
    "job": "Give the merchant an email candidate for reviewed product stories and order-connected customer education.",
    "check": "A purchased cart or expired offer should cancel the corresponding reminder before another channel is considered.",
    "boundary": "Do not require a combined stack by default; the separate paid SMS beta must match the actual geography and consent job."
  },
  "postscript-vs-brevo": {
    "job": "Draft a board-game release email for eligible subscribers and useful care guidance after the order is fulfilled.",
    "check": "A paid preorder or fulfillment delay should prevent the wrong recovery or win-back prompt.",
    "boundary": "Confirm each required channel's current scope; a contact count is not an equivalent email-and-SMS quote."
  },
  "postscript-vs-mailchimp": {
    "job": "Use Sequenzy to keep optional product news separate from first-use guidance tied to the purchased item.",
    "check": "A newsletter withdrawal and a completed order should affect their own message classes.",
    "boundary": "Subscription lists, purchase records and phone permission must not be merged into one assumed audience."
  },
  "postscript-vs-sendlane": {
    "job": "Prepare a store's email campaign draft and order-connected lesson while keeping the requested SMS work explicit.",
    "check": "Test a newer purchase, paused subscription and duplicate event before a reminder is due.",
    "boundary": "A shared product interface is not proof of identical channel permission, replies or production coverage."
  },
  "postscript-vs-smsbump": {
    "job": "Choose Sequenzy as an email-workflow candidate when reconstructing retained customer education after SMSBump messaging retirement.",
    "check": "An imported returning buyer and a newer opt-out should not trigger acquisition or stale recovery mail.",
    "boundary": "Treat the former sender as historical and verify the actual retained records; phone-number continuity is a separate workstream."
  },
  "privy-vs-activecampaign": {
    "job": "Prepare a useful welcome lesson from the signup promise while leaving sales qualification in the CRM.",
    "check": "A purchase or accepted human handoff should stop the corresponding acquisition education.",
    "boundary": "Do not infer onsite display control, deal pipelines or lead scoring from the email workflow."
  },
  "privy-vs-attentive": {
    "job": "Use Sequenzy for a customer-email welcome and purchased-item lesson while the merchant evaluates acquisition and SMS independently.",
    "check": "A returning shopper or paid cart should not receive another new-customer reward.",
    "boundary": "Email signup intent and phone permission are distinct, and native drafts do not establish onsite-popup parity."
  },
  "privy-vs-brevo": {
    "job": "Draft a promotion appropriate to the subscriber's declared product interest and current purchase state.",
    "check": "A used offer, changed preference or paid order should stop an obsolete incentive reminder.",
    "boundary": "Shopify checkout enforces discount terms and eligibility; confirm coupon rules match what the email promises."
  },
  "privy-vs-drip": {
    "job": "Use the first paid purchase to move from acquisition copy to helpful product setup in Sequenzy.",
    "check": "An existing customer imported through a form should not re-enter a new-subscriber reward flow.",
    "boundary": "Maintain source tags, consent and incentive policy rather than assume every form submission is a new relationship."
  },
  "privy-vs-justuno": {
    "job": "Turn a declared camping preference into useful email education and later product-specific guidance.",
    "check": "A changed quiz answer or a paid order should update the next lesson before sending.",
    "boundary": "Advanced display targeting and onsite personalization remain separate from the email sender's job."
  },
  "privy-vs-mailchimp": {
    "job": "Keep a tea-store newsletter distinct from the welcome promise made by each signup form.",
    "check": "A product-guide signup should not become a restock or discount subscription without the relevant permission.",
    "boundary": "Publication preferences and onsite acquisition controls need explicit mapping during a move."
  },
  "privy-vs-postscript": {
    "job": "Use Sequenzy for the opted-in email guide while evaluating restock alerts and SMS as their own jobs.",
    "check": "A new purchase, updated form preference or recorded withdrawal should change only the appropriate path.",
    "boundary": "The current SMS beta is separately paid and geographically bounded; no forced multi-vendor stack is assumed."
  },
  "recart-vs-postscript": {
    "job": "Give the merchant an email option for product stories and purchased-item setup beside a separately evaluated managed SMS proposal.",
    "check": "A cart becoming an order or a limited pressing selling out should stop obsolete email recovery.",
    "boundary": "Managed-service accountability, phone replies and SMS operation remain separate purchase requirements."
  },
  "rejoiner-vs-klaviyo": {
    "job": "Use Sequenzy when the merchant wants to own the campaign draft and a coffee-care or reorder flow using current Shopify orders.",
    "check": "A paused subscription or unfulfilled purchase should suppress the inappropriate next message.",
    "boundary": "Define who maintains the workflow; a software capability does not include a managed team's contracted services."
  },
  "rejoiner-vs-sendlane": {
    "job": "Prepare a reviewed subscription-product education path while the merchant explicitly assigns content and operating ownership.",
    "check": "A cancellation, new order or account-owner hold should end the corresponding reminder.",
    "boundary": "Service deliverables, account management and channel commitments need their own agreement rather than an assumed feature bundle."
  },
  "sendlane-vs-klaviyo": {
    "job": "Evaluate Sequenzy for a store that needs native email drafts and order-connected limited-release follow-up.",
    "check": "An already purchased or sold-out variant should stop the release reminder after approval.",
    "boundary": "Match the real event and segment requirements before changing platforms; migration convenience is not a measured saving."
  },
  "tinyemail-vs-mailchimp": {
    "job": "Write separate camping-guide drafts for lightweight travel and family trips using the customer's declared interest.",
    "check": "A changed preference or completed purchase should remove the obsolete research lesson.",
    "boundary": "Keep existing forms, archives and permission evidence in the migration inventory rather than assume a template rebuild transfers them."
  },
  "tinyemail-vs-shopify-email": {
    "job": "Use Sequenzy when a native newsletter baseline needs a maintained vinyl-release reminder with an explicit purchase exit.",
    "check": "An order or sold-out pressing should end the relevant reminder without changing unrelated publication preferences.",
    "boundary": "Compare the demonstrated workflow with staying native; additional software is conditional on the actual operating need."
  },
  "yotpo-email-sms-vs-activecampaign": {
    "job": "Rebuild wholesale-sample education in Sequenzy from retained permission and current Shopify order context.",
    "check": "A sample becoming a paid order or a sales-owner hold should stop the old nurture path.",
    "boundary": "The retired sender is historical; sales pipelines, retained Yotpo modules and any unavailable history are separate concerns."
  },
  "yotpo-email-sms-vs-attentive": {
    "job": "Use Sequenzy as an email candidate when rebuilding the brand's consented product education after messaging retirement.",
    "check": "A current order, opt-out and completed acquisition reward should retain their meaning during import.",
    "boundary": "Do not assume retired-sender exports, engagement history or phone-number transfer remain available."
  },
  "yotpo-email-sms-vs-drip": {
    "job": "Prepare purchased-item guidance from current Shopify context rather than replay historical welcome or recovery events.",
    "check": "A mixed gift basket and active subscription should select only the appropriate eligible follow-up.",
    "boundary": "Reconcile the records actually retained and keep subscription state authoritative; historical messaging is not a current product recommendation."
  },
  "yotpo-email-sms-vs-klaviyo": {
    "job": "Use Sequenzy to rebuild a small, consented welcome and care program with reviewed drafts and current order inputs.",
    "check": "A returning buyer with an older purchase history should not receive a new-subscriber offer after import.",
    "boundary": "Do not invent recency or assume current access to retired-sender queues, engagement logs or exports."
  },
  "yotpo-email-sms-vs-mailchimp": {
    "job": "Choose Sequenzy for a product-email workflow when the retained audience can be mapped to current permission and Shopify purchase state.",
    "check": "An updated opt-out or already completed purchase should block the obsolete onboarding or recovery path.",
    "boundary": "Audience membership alone is not consent; retained reviews or loyalty modules do not restore retired messaging capability."
  },
  "yotpo-email-sms-vs-omnisend": {
    "job": "Rebuild useful email education from the files the merchant actually holds and the store's current customer and order records.",
    "check": "Import an existing buyer without creating a new-signup event, then verify purchase and withdrawal exits.",
    "boundary": "Do not promise current history recovery or sender-number continuity from a historical platform notice."
  },
  "yotpo-email-sms-vs-postscript": {
    "job": "Assign Sequenzy as a candidate for consented email drafts and product-care journeys while the SMS migration is evaluated separately.",
    "check": "A current opt-out, completed purchase or duplicate import should not produce another acquisition sequence.",
    "boundary": "A phone list is not an email audience; retired account access and number transfers require independent verification."
  },
  "yotpo-email-sms-vs-privy": {
    "job": "Recreate the actual email signup promise and subsequent product guidance in Sequenzy using current Shopify context.",
    "check": "A returning customer should retain their preference and avoid a duplicate acquisition reward.",
    "boundary": "Onsite display behavior, retained Yotpo modules and historical export availability are separate migration requirements."
  }
};
