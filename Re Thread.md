## Re Thread: Complete Web App Concept

The web app should be the **digital prototype of the exact Re Thread concept described in the competition brief**. It should not become a generic clothing marketplace, a normal thrift store, or an AI fashion stylist. The core idea is simple: **a person has an old piece of clothing, Re Thread helps them understand what can be done with it, and then connects that clothing to another useful life instead of letting it become waste.** This fits the circular fashion model, where clothing is kept in use through reuse, resale, repair, remaking, and recycling. ([Pchpure][1])

The entire platform should be **completely free**. There should be no subscriptions, payment gateway, seller fees, premium plans, or complicated business accounts. The competition concept specifically describes a peer to peer ecosystem where users can trade clothes for points and connect with local designers, so the web app should focus on making that journey extremely simple.

The primary user flow should be: **visit Re Thread, create an account or log in, arrive at the dashboard, scan an old piece of clothing, receive an AI analysis, choose what to do with it, and then complete that action through the Re Thread community.** The user should not have to navigate through a complicated onboarding process before getting to the actual purpose of the application.

## The Main Purpose

Re Thread exists because people often have clothes sitting unused in their wardrobes, while those same clothes still have material, functional, or creative value. Instead of asking someone to simply throw them away, Re Thread gives the garment a path forward.

The platform should answer one question immediately: **“What can I do with this old piece of clothing?”**

The answer comes from the AI scan. The system looks at the garment and determines what it appears to be, what condition it is in, what materials or visible characteristics it may have, and what circular options make sense. It then gives the user a small number of clear choices rather than overwhelming them.

The three central outcomes should remain directly connected to the competition brief: **trade it with another user, send it toward an upcycling opportunity with a local designer, or recycle it when it is no longer realistically reusable.** The platform can also recommend repair or redesign where appropriate, but these should support the main concept rather than turn Re Thread into an enormous fashion platform.

## The Home Dashboard

After logging in, the user should immediately see a clean dashboard built around the central action: **Scan a Clothing Item**.

The dashboard can show a large scan area at the top with a camera or upload action. Under that, the user can see their current Re Thread points, the number of garments they have given a second life, their active trades, and a small impact summary.

The impact section should make the concept visible without pretending to provide scientifically exact environmental calculations. It could show things such as **“12 garments kept in circulation”** or **“8 successful clothing trades”**. These are activity metrics generated from the platform itself. If you eventually add environmental estimates, they should be clearly presented as estimates rather than exact claims.

The dashboard should also have access to the user's wardrobe, marketplace, trades, designer connections, points, and profile. There should be no need for multiple dashboards or account types for ordinary users.

## The AI Scanner

The scanner is the feature that should make Re Thread feel different from a basic clothing marketplace.

The user presses **Scan Clothing** and either takes a photograph using their camera or uploads a photograph. The AI analyses the image. Existing fashion applications already use computer vision to identify garment characteristics such as category, colour, condition, and other attributes, so this is a realistic direction for the prototype rather than an arbitrary science fiction feature. ([Recloth.io][2])

The AI should attempt to identify the **garment category**, such as T shirt, shirt, jeans, trousers, jacket, dress, skirt, hoodie, sweater, or similar. It should identify the **dominant colour**, visible **patterns**, approximate **style**, and visible **condition**. It can also look for obvious damage such as stains, tears, holes, fraying, fading, missing buttons, or other visible wear.

The AI should not pretend it can reliably determine the exact fabric composition purely from a photograph. If the clothing label is visible, the user can optionally photograph the label as a second image, allowing the system to extract information such as material, size, and brand. This makes the concept more credible.

The AI can then produce something like: **“Black oversized cotton T shirt. Condition: Good. Visible wear: Minor fading around collar. Recommended paths: Trade, Upcycle, Recycle.”**

That result is the important moment in the application. The user has gone from **“I have an old T shirt”** to **“I now know what I can do with it.”**

## What the AI Output Should Look Like

The result page should show the uploaded clothing image prominently, followed by an **AI Clothing Profile**.

For example, the application could display: **Black T shirt**, **Category: T shirt**, **Colour: Black**, **Condition: Good**, **Visible wear: Minor fading**, **Material: Cotton, based on label**, and **Estimated remaining usability: High**.

Then comes the most important section, called something like **“Give It Another Life”**.

The AI could recommend: **Trade it**, because the garment is still wearable; **Upcycle it**, because its condition makes it suitable for redesign; or **Recycle it**, if the garment is too damaged for reuse.

The system should explain the recommendation in one short sentence. For example, **“This shirt is still wearable, so trading it locally could give it another owner.”** Or, **“The fabric is in good condition but the garment has visible wear, making it a good candidate for redesign.”**

This makes the AI part directly relevant to the competition rather than adding AI simply because AI sounds impressive.

## The Trade System

If the user chooses **Trade**, the garment becomes available to other Re Thread users in the local community.

The user should be able to specify their approximate location or neighbourhood, while avoiding the need to expose an exact home address publicly. The marketplace should then prioritise nearby users.

A person browsing the marketplace could see cards containing the garment image, category, colour, condition, approximate distance, and the number of points associated with the item.

The user can then select **Request Trade**. The owner receives the request and can accept or decline it. Once both sides agree, the trade becomes an active trade inside the application.

Because the competition brief specifically says users can trade clothes **for points**, the points system should be central. Points are not money. They are simply Re Thread's internal reward mechanism for circular participation.

A user could receive points for successfully giving a garment to another user, completing an accepted trade, contributing a garment to an upcycling project, or helping keep clothing in circulation.

There should be **no ability to purchase points and no monetary marketplace**. That keeps the system free and keeps the project aligned with the competition.

## The Designer Connection

The second major path is **Upcycle With a Designer**.

If the user chooses this option, Re Thread should show local designers who are interested in working with that type of garment.

For example, someone scans an old oversized denim jacket. The AI determines that it is in reasonable condition but has visible wear. Re Thread might show nearby designers who work with denim and offer ideas such as **cropped jacket redesign**, **patchwork**, **bag conversion**, or **custom embroidery**.

The user can select a designer and send a request containing the AI generated garment profile.

The designer then sees the garment, its condition, the user's location area, and the proposed upcycling request. The designer can accept the request and communicate through the platform.

For the competition prototype, you do not need to build a complex professional designer management system. A simple **Designer Profile**, **Request**, and **Accept or Decline** flow is enough.

This is important because the original competition concept specifically says that the app's AI **matches users with local designers who redesign their clothes**. The web app should visibly demonstrate that part of the concept.

## The Recycle Path

Not every piece of clothing should be traded or redesigned. Some garments will simply be too damaged.

If the AI determines that a garment appears heavily damaged, the result should recommend **Recycle**.

For the prototype, this can lead to a local recycling or textile collection recommendation rather than pretending that Re Thread itself operates recycling plants.

The user's dashboard can then record that the garment was marked for recycling. This completes the circular journey instead of making the app only about resale.

The hierarchy should therefore be clear: **reuse when possible, upcycle when useful, recycle when necessary.**

## The Wardrobe

Every scanned garment should automatically be saved into the user's **Digital Wardrobe** unless they choose not to save it.

The wardrobe is essentially the user's personal collection of clothing that they have brought into Re Thread.

Each item should show its photograph, category, colour, condition, and current status. A garment might have a status such as **In Wardrobe**, **Available for Trade**, **Upcycling Request**, **Traded**, or **Recycled**.

This gives the user a reason to keep returning to the application and lets them see how many pieces they have moved back into circulation.

## The Marketplace

The marketplace should be called something like **Local Exchange** rather than simply “Shop”.

That language is important because Re Thread is not supposed to feel like another ecommerce store. The purpose is to **keep existing clothing moving between people**.

The user can browse clothing available nearby, search by category, colour, size, and condition, and view individual garment pages.

The garment page should show the original photograph, AI generated garment information, condition, approximate location, and the points required or offered for the exchange.

The platform should prioritise nearby exchanges because the original brief specifically describes Re Thread as **hyper local**.

## Points and Impact

The user should have a simple **My Impact** section.

This can show how many garments they have scanned, how many they have traded, how many have gone to designers, how many have been recycled, and how many points they have earned.

The points should act as a behavioural incentive rather than a currency. The message should be that the more clothing you keep circulating, the more points you earn.

You could even give users simple milestones such as **First Thread**, **10 Items Reused**, or **Circular Champion**, but I would keep gamification restrained so the core sustainability message remains clear.

## The User Profile

The profile should be extremely simple.

It should contain the user's name, profile photograph, general location, points, completed trades, circular impact, and optionally their preferred clothing categories.

The profile could also show a **Re Thread Score**, but I would avoid making this a social popularity score. It should instead represent participation in the circular system.

There should be no complicated seller rating ecosystem in the first version. You are building a competition prototype, not trying to recreate an entire marketplace platform.

## The Designer Profile

There should be only one meaningful additional user type beyond the ordinary user: **Designer**.

A designer profile can show the designer's name, location, speciality, examples of previous upcycling work, accepted garment categories, and current requests.

A designer could specialise in denim, embroidery, tailoring, patchwork, reconstruction, or similar forms of clothing redesign.

The important part is that designers are not a completely separate administrative system. They are simply users with a **Designer Mode** or verified designer profile.

This keeps the architecture simple while still demonstrating the competition's local designer matching concept.

## Administration

You should have only **one Admin role**.

The admin dashboard does not need to be complicated. It should exist mainly to manage the platform's community and content.

The administrator should be able to view users, manage reported listings, verify designer profiles, remove inappropriate content, and monitor basic platform activity.

There should not be separate superadmins, moderators, managers, support administrators, finance administrators, or other roles. They add complexity without helping your competition presentation.

## The Complete User Journey

The ideal demonstration would start with you opening Re Thread as a completely new user.

You create an account and immediately reach the dashboard.

You click **Scan Clothing**.

You upload or photograph an old T shirt.

The AI analyses the image and produces the garment profile.

It identifies the garment as a black T shirt, recognises its visible condition, and explains that it is still suitable for reuse.

Re Thread then presents three clear choices: **Trade It**, **Upcycle It**, or **Recycle It**.

You select **Trade It**.

The platform shows nearby Re Thread users interested in similar clothing.

You select another user and request a trade.

The other user accepts.

The trade becomes completed, both users receive points, and your dashboard updates.

The old T shirt has now moved from **unused clothing** to **another person's wardrobe**.

That single journey is essentially the entire competition concept brought to life.

## What Makes the Prototype Strong

The strongest version of the app is not one with fifty features. It is one where a judge can understand the concept in **less than a minute**.

The visual story should be:

**Old clothes are sitting unused.**

**Re Thread scans them.**

**AI understands them.**

**Re Thread finds their next purpose.**

**A local person trades them or a local designer transforms them.**

**The clothing stays in circulation.**

That is the product.

Current circular fashion platforms are already exploring combinations of AI wardrobe recognition, local peer to peer exchange, and garment reuse, which supports the general product direction. The competition's differentiator should therefore be the particularly clear combination of **AI scanning + local matching + designer upcycling + point based peer exchange**, rather than trying to compete with every possible fashion application feature. ([Recloth.io][2])

For your actual prototype, I would make the **AI Scanner the centre of the entire experience**. Everything else should flow from its result. That gives you an extremely strong live demonstration for the judges because you can physically take an old piece of clothing, scan it, show the AI analysis, and then demonstrate how Re Thread gives that garment a new path.

The central product message can therefore be:

**“Don't throw it away. Re Thread it.”**