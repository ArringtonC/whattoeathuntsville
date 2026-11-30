// Original editorial intros for city and cuisine pages with 4+ reviewed restaurants.
// Grounded strictly in the restaurants Michaela and Arrington have reviewed on this site.

export interface CategoryIntro {
  paragraphs: string[];
  links?: { label: string; href: string }[];
}

export const CITY_INTROS: Record<string, CategoryIntro> = {
  Huntsville: {
    paragraphs: [
      'Huntsville is where we both grew up, and eating our way across the city has shown us how spread out the best food really is. Some of our favorite meals come from Downtown dining rooms like Domaine South, Melt, and One Eleven, while others live inside food hubs like Stovehouse, MidCity, and Bridge Street Town Centre.',
      'Drive a few minutes in any direction and the options shift completely: Airport Road is home to our weekly pho favorite Viet House, Pulaski Pike hides Floyd’s Barbecue and Pan-Z-Effie’s, South Parkway has reliable taco trucks and LawLer’s Barbecue, and Monrovia gives us Pico Fresh Mex and Mo’Bay Beignet Co. Every Huntsville restaurant below is a place we have actually visited, with notes on what to order and what a meal for two runs.',
    ],
    links: [
      { label: 'Our complete guide to what to eat in Huntsville', href: '/what-to-eat-in-huntsville/' },
      { label: 'Best tacos in Huntsville & Madison', href: '/guides/best-tacos-huntsville-madison/' },
      { label: 'Cheap eats in Huntsville', href: '/guides/cheap-eats-huntsville-madison/' },
    ],
  },
  Madison: {
    paragraphs: [
      'Madison has quietly turned into one of the strongest dining corridors in North Alabama. Along Highway 72 and Wall Triana you will find some of our favorite tacos and casual eats—including Taqueria Don Pancho’s crispy birria, Los Morelenses, Tacos de Canasta Acapulco, Taqueria Doña Vale, and longtime takeout staple China Dragon.',
      'Head over to Clift Farm and Town Madison and you get a completely different night out: date-night seafood and hot honey pizza at Chuck’s Fish, wine and dinner at Cooper’s Hawk, pan-seared bao at Steam Boys, acai bowls at Playa Bowls, and chicken sandwiches at Super Chix. Add Hughes Road standouts like Aloha Ramen House and Pita Street Food, and Madison easily fills a whole weekend of eating.',
    ],
    links: [
      { label: 'Date night in Huntsville & Madison', href: '/guides/date-night-huntsville-madison/' },
      { label: 'Best Asian food in Huntsville & Madison', href: '/stories/best-asian-food-huntsville-madison/' },
      { label: 'Clift Farm, Stovehouse & MidCity dining guide', href: '/stories/stovehouse-midcity-clift-farm-guide/' },
    ],
  },
  Harvest: {
    paragraphs: [
      'Harvest doesn’t always get the spotlight in Huntsville food roundups, which is exactly why we love pointing people out toward Nick Davis Road, Capshaw Road, and Highway 53. Some of our most memorable repeat stops sit right here—starting with Sunday New Orleans comfort plates from LJ’z Backyard Bayou and loaded brisket baked potatoes at RD’s Smokehouse Barbecue.',
      'You will also find a solid roadside taco stop at Taqueria Catedral by the Highway 53 Chevron and family favorites at Scoop & Slice Cafe off Capshaw Road. If you live in northwest Madison County or don’t mind a quick drive out of town, these Harvest spots are well worth the trip.',
    ],
    links: [
      { label: 'Best BBQ in Huntsville & Madison', href: '/stories/best-bbq-huntsville-madison/' },
      { label: 'Food trucks in Huntsville & Madison', href: '/guides/food-trucks-huntsville-madison/' },
    ],
  },
};

export const CUISINE_INTROS: Record<string, CategoryIntro> = {
  Mexican: {
    paragraphs: [
      'Mexican food is the single biggest category on What to Eat Huntsville—and for good reason. Across Huntsville, Madison, Harvest, and Hazel Green, you can bounce from cash-only food trucks and gas station counters to bright sit-down patios with margaritas and birria.',
      'For crispy birria tacos that stay crunchy instead of turning soggy, start at Taqueria Don Pancho in Madison or Taqueria Luna. For fish tacos, Taqueria Las Adelitas and our almost-weekly Monrovia spot Pico Fresh Mex are tough to beat. And if you want under-the-radar street tacos or homemade tortillas, check out Los Morelenses, Taqueria Doña Vale, Taqueria Los 3 Reales, and Tacos de Canasta Acapulco.',
    ],
    links: [
      { label: 'Best tacos in Huntsville & Madison', href: '/guides/best-tacos-huntsville-madison/' },
      { label: 'Food trucks in Huntsville & Madison', href: '/guides/food-trucks-huntsville-madison/' },
    ],
  },
  Asian: {
    paragraphs: [
      'Pho and ramen are two of our all-time favorite foods, so we have put serious miles into testing Asian restaurants across Huntsville and Madison. Our forever weekly go-to is Viet House on Airport Road, where spicy chicken pho plus spring rolls or dumplings still comes in under $40 for two.',
      'Beyond pho, the area covers almost every craving: rich ramen at Aloha Ramen House in Madison and Kyuramen on University Drive, pan-seared beef bao at Steam Boys in Clift Farm, crunchy banh mi at Viet Crispwich, yaki udon at Dragon Alley in MidCity, Korean fried chicken at Seoul Good and Chikin Jip, and classic takeout at China Dragon.',
    ],
    links: [
      { label: 'Best Asian food in Huntsville & Madison (deep dive)', href: '/stories/best-asian-food-huntsville-madison/' },
      { label: 'Cheap eats in Huntsville & Madison', href: '/guides/cheap-eats-huntsville-madison/' },
    ],
  },
  'Sweet treats': {
    paragraphs: [
      'Whether you need a Saturday morning pastry run or a late-afternoon ice cream stop, Huntsville and Madison have plenty of local bakeries, donut shops, and dessert counters worth a detour. Downtown has The Moon Bakeshop and Parlor Doughnuts, while Stovehouse packs Cutes and Cupcakes and Oh Crepe! under one roof.',
      'Out toward Madison and Monrovia, we keep going back to Beignets & Brew, Mo’Bay Beignet Co. on Jeff Road, Playa Bowls at Clift Farm, and Handel’s Ice Cream on Highway 72. Don’t sleep on home-bakery gems like Hunnydew Bakery or Japanese soufflé pancakes at Fluffy Fluffy on Whitesburg Drive either.',
    ],
    links: [
      { label: 'Brunch & breakfast in Huntsville & Madison', href: '/guides/brunch-breakfast-huntsville-madison/' },
      { label: 'Clift Farm, Stovehouse & MidCity dining guide', href: '/stories/stovehouse-midcity-clift-farm-guide/' },
    ],
  },
  American: {
    paragraphs: [
      'Our American list covers everything from downtown date-night dining rooms to neighborhood pubs and family hangout spots. When we want cocktails and a polished dinner, Domaine South, One Eleven, and Cooper’s Hawk at Clift Farm are our top sit-down picks.',
      'For something more laid-back, Melt downtown has been a longtime staple for sandwiches and tater tots, West End Grill on Old Madison Pike is a classic budget-friendly date night, Field Day on University Drive mixes pizza and games for groups and families, and Metro Diner handles both brunch and breakfast-for-dinner.',
    ],
    links: [
      { label: 'Date night in Huntsville & Madison', href: '/guides/date-night-huntsville-madison/' },
      { label: 'A local’s 48-hour Huntsville food itinerary', href: '/stories/huntsville-weekend-food-itinerary/' },
    ],
  },
  Breakfast: {
    paragraphs: [
      'From quick biscuit runs to sit-down weekend brunch, Huntsville and Madison cover both ends of the morning spectrum. Loona’s Cafe in Providence is a standout sit-down brunch spot that deserves way more attention, while Metro Diner on Airport Road is our reliable pick when we want classic diner plates.',
      'For faster mornings, The Biscuit Express on Moores Mill Road, Daylight Donuts in South Huntsville, Parlor Doughnuts on Clinton Avenue, and Playa Bowls in Clift Farm make easy grab-and-go stops before work or before exploring town.',
    ],
    links: [
      { label: 'Brunch & breakfast in Huntsville & Madison', href: '/guides/brunch-breakfast-huntsville-madison/' },
      { label: 'A local’s 48-hour Huntsville food itinerary', href: '/stories/huntsville-weekend-food-itinerary/' },
    ],
  },
  'Soul food': {
    paragraphs: [
      'Soul food and Southern comfort cooking are at the heart of Huntsville’s local dining scene, and some of our strongest recommendations live in this category. Start with the fried catfish at Big John’s (inside The Open Bottle on Hwy 72) or the Pulaski Pike food truck Pan-Z-Effie’s—two spots we almost kept to ourselves.',
      'For seasoned-to-perfection plates and rotating daily menus, check out Mizz Juju’s on Jordan Lane, Niyah’s Southern Grill off Jordan Road, Sac’s Kitchen on Mastin Lake Road, The Spot on Pulaski Pike, and New Orleans Sunday plates from LJ’z Backyard Bayou in Harvest.',
    ],
    links: [
      { label: 'Best soul food in Huntsville (deep dive)', href: '/stories/best-soul-food-huntsville/' },
      { label: 'Black-owned restaurants in Huntsville & Madison', href: '/guides/black-owned-restaurants-huntsville/' },
    ],
  },
  BBQ: {
    paragraphs: [
      'North Alabama barbecue has its own personality—smoky pork sandwiches, white sauce, and loaded baked potatoes big enough to count as two meals. Floyd’s Barbecue on Pulaski Pike has been a 20-year favorite for us and earns our pick for best pork sandwich in town, while LawLer’s Barbecue’s Two Potato Tuesdays ($16 for two loaded potatoes) is one of the best weekday deals in Huntsville.',
      'Rounding out our list are Harvest institution RD’s Smokehouse Barbecue (get the brisket baked potato), MidCity’s Blue Oak BBQ, South Huntsville’s City Barbeque, and catfish-plus-barbecue favorites Big John’s and Pan-Z-Effie’s.',
    ],
    links: [
      { label: 'Best BBQ in Huntsville & Madison (deep dive)', href: '/stories/best-bbq-huntsville-madison/' },
      { label: 'Cheap eats in Huntsville & Madison', href: '/guides/cheap-eats-huntsville-madison/' },
    ],
  },
  Wings: {
    paragraphs: [
      'Wings might be the most debated food in Huntsville, and we have worked through plenty of orders trying to narrow down our favorites. Right now, Wings & Gyros near UAH on Sparkman Drive is our go-to hidden gem, while MK Wings on Jordan Lane owns the hot honey and hot lemon pepper combo with Cajun fries.',
      'You will also find longtime neighborhood staples like Bo’s Best Wings (serving since 1998) and A-Town Wings in North Huntsville, plus sit-down spots with great deals like Entice Bar & Grille’s 50-cent Wing Wednesdays in Madison, West End Grill, and The Spot.',
    ],
    links: [
      { label: 'Best wings in Huntsville & Madison', href: '/guides/best-wings-huntsville-madison/' },
      { label: 'Cheap eats in Huntsville & Madison', href: '/guides/cheap-eats-huntsville-madison/' },
    ],
  },
  Chicken: {
    paragraphs: [
      'Fried chicken is one of our personal weak spots, and Huntsville and Madison give us everything from Nashville hot chicken at Hattie B’s on Memorial Parkway to crispy Korean-style wings and tenders at Seoul Good (Stovehouse) and Chikin Jip (Madison).',
      'For sandwiches, Mizz Juju’s on Jordan Lane serves a standout fried chicken sandwich alongside daily soul food specials, and Super Chix in Town Madison makes an easy post-game stop near Toyota Field.',
    ],
    links: [
      { label: 'Best wings in Huntsville & Madison', href: '/guides/best-wings-huntsville-madison/' },
      { label: 'Best soul food in Huntsville', href: '/stories/best-soul-food-huntsville/' },
    ],
  },
  Pizza: {
    paragraphs: [
      'Huntsville and Madison cover almost every style of pizza now—classic New York slices at Mozza on Jordan Lane (easily in our local top three), crispy Detroit-style corners at Jet’s Pizza on Balch Road in Madison, and upscale pies at Osteria Luca by Stovehouse and North Italia at Bridge Street.',
      'We also love downtown favorite Sam & Greg’s for its sweet and spicy BBQ pizza, plus Harvest gem Scoop & Slice Cafe when you’re craving a loaded Philly Cheesesteak pizza with jalapeños.',
    ],
    links: [
      { label: 'Best pizza in Huntsville & Madison (deep dive)', href: '/stories/best-pizza-huntsville-madison/' },
      { label: 'Date night in Huntsville & Madison', href: '/guides/date-night-huntsville-madison/' },
    ],
  },
  Sandwiches: {
    paragraphs: [
      'Some of the best lunches in Huntsville and Madison are tucked between two slices of bread—and in some surprising places. Cap’s Philly Cheesesteak serves authentic Philly cheesesteaks with house-made whiz from inside a gas station, while Viet Crispwich on Enterprise Way brings serious crunch with its Vietnamese sandwiches.',
      'Over in Madison, Jon Smith Subs on County Line Road is our pick over standard sub chains for a hot Cajun chicken sandwich, and Scoop & Slice Cafe in Harvest pairs sandwiches with pizza and ice cream.',
    ],
    links: [
      { label: 'Cheap eats in Huntsville & Madison', href: '/guides/cheap-eats-huntsville-madison/' },
      { label: 'Best Asian food in Huntsville & Madison', href: '/stories/best-asian-food-huntsville-madison/' },
    ],
  },
};
