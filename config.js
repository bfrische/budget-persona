// Edit these lists freely, then click "Reload config" in the extension popup
// (or the reload icon on chrome://extensions) to apply your changes.

export const CONFIG = {
  // Random gap between sessions, in minutes.
  minIntervalMin: 20,
  maxIntervalMin: 60,

  // Only run between these local hours (24h clock). [9, 23] = 9am–11pm.
  activeHours: [9, 23],

  // Each session runs this many steps back to back in the same window.
  stepsPerSession: [3, 6],

  // Hard cap on one session's length; anything still running after this is closed.
  maxSessionMin: 90,

  // Relative odds of each kind of step.
  weights: { site: 4, youtube: 4, search: 2 },

  // How long to linger on a site / search page, in seconds.
  siteDwellSec: [45, 150],

  // How long to watch a YouTube video, in minutes. Longer watch time = stronger signal.
  watchMin: [4, 12],

  // The worker window opens unfocused in a corner so it doesn't steal your screen.
  // "minimized" hides it entirely, but Chrome may throttle video playback there.
  window: { state: "normal", width: 520, height: 420, left: 0, top: 0 },

  sites: [
    // Discount & dollar stores
    "https://www.dollartree.com",
    "https://www.dollargeneral.com",
    "https://www.familydollar.com",
    "https://www.aldi.us",
    "https://www.walmart.com/search?q=rollback",
    "https://www.target.com/c/clearance",
    "https://www.biglots.com",
    "https://www.fivebelow.com",
    "https://groceryoutlet.com",
    "https://www.tjmaxx.com",
    "https://www.rossstores.com",
    // Secondhand & marketplace
    "https://www.thredup.com",
    "https://poshmark.com",
    "https://www.mercari.com",
    "https://www.offerup.com",
    "https://www.ebay.com/deals",
    "https://www.thriftbooks.com",
    "https://www.freecycle.org",
    "https://www.buynothingproject.org",
    "https://www.goodwill.org",
    // Deals, coupons & cashback
    "https://www.thekrazycouponlady.com",
    "https://slickdeals.net",
    "https://www.retailmenot.com",
    "https://www.couponcabin.com",
    "https://www.flipp.com",
    "https://www.ibotta.com",
    "https://www.rakuten.com",
    "https://www.dealnews.com",
    "https://www.bradsdeals.com",
    "https://hip2save.com",
    // Frugal blogs & communities
    "https://www.budgetbytes.com",
    "https://www.thepennyhoarder.com",
    "https://www.wisebread.com",
    "https://www.moneysavingmom.com",
    "https://www.ramseysolutions.com/budgeting",
    "https://www.mrmoneymustache.com",
    "https://www.reddit.com/r/Frugal/",
    "https://www.reddit.com/r/povertyfinance/",
    "https://www.reddit.com/r/EatCheapAndHealthy/",
    "https://www.reddit.com/r/budgetfood/",
    "https://www.reddit.com/r/MealPrepSunday/",
    "https://www.reddit.com/r/Thriftstorehauls/",
    "https://www.reddit.com/r/coupons/",
    "https://www.reddit.com/r/Flipping/",
    // Assistance & community resources
    "https://www.findhelp.org",
  ],

  // YouTube searches; a random video from the top results gets watched.
  youtubeSearches: [
    "dollar tree haul",
    "struggle meals",
    "extreme budget meals",
    "$1 meals",
    "5 dollar meal ideas",
    "aldi haul on a budget",
    "walmart budget grocery haul",
    "costco budget haul",
    "grocery budget for family of 4",
    "once a month grocery haul",
    "pantry meals on a budget",
    "cheap healthy dinners for family",
    "feeding a family on a tight budget",
    "rice and beans recipes budget",
    "depression era cooking",
    "cheap meal prep for the week",
    "meal plan on a budget",
    "how to live on a tight budget",
    "how to budget low income",
    "frugal living tips",
    "frugal living challenge",
    "no spend month challenge",
    "cash stuffing budget",
    "thrift store haul",
    "thrift with me",
    "goodwill bins haul",
    "dollar general penny list",
    "how to save money on groceries",
    "living paycheck to paycheck tips",
  ],

  // Optional: specific channels (handle form, e.g. "@BudgetBytes").
  // One of the latest uploads from the channel's Videos tab gets watched.
  youtubeChannels: [
    "@BudgetBytes",
  ],

  // Google searches. Deliberately avoids loan/credit terms, which attract predatory ads.
  googleSearches: [
    "cheap meals for a week",
    "cheap grocery list for the month",
    "cheap family dinner ideas",
    "cheap recipes with pantry staples",
    "how to meal plan on a budget",
    "how to lower grocery bill",
    "cheapest grocery store near me",
    "aldi weekly ad",
    "walmart grocery pickup deals",
    "dollar store deals this week",
    "dollar general penny list this week",
    "best coupon apps",
    "best cash back apps for groceries",
    "how to stretch a paycheck",
    "how to cut household expenses",
    "no spend challenge ideas",
    "how to lower electric bill",
    "how to save money on utilities",
    "how to save money on gas",
    "cheapest phone plan",
    "cheap apartments near me",
    "used cars under 5000",
    "thrift stores near me",
    "secondhand furniture near me",
    "where to find free furniture",
    "buy nothing group near me",
    "food bank near me",
    "community fridge near me",
    "free things to do this weekend",
  ],
};
