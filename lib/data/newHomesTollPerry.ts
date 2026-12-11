import type { NewHomeCommunity } from "@/lib/data/newHomes";

/**
 * Toll Brothers and Perry Homes communities added December 10, 2026.
 * Facts come from the builder or community pages in `sources`.
 * Shared communities (Kresston, Wildtree, Woodhavyn, Revera, StoneCreek) are one page each.
 */

export const tollPerryCommunities: NewHomeCommunity[] = [
  {
    slug: "kresston",
    citySlug: "magnolia",
    name: "Kresston",
    developer: "Johnson Development",
    address: "The Boot House, 26850 Trailblazers Run, Montgomery, TX 77316",
    location:
      "Kresston is a Johnson Development community in Magnolia, Montgomery County. The welcome center, The Boot House, is at 26850 Trailblazers Run, Montgomery, TX 77316. The community phone is 936-449-5566.",
    summary:
      "Kresston is a Johnson Development master-planned community in Magnolia. kresston.com says it covers about 1,400 acres. The same site says it is planned for over 3,500 homes. Johnson Development has published 3,200 +/- homes. Ask Natalie which count to use for the section you are touring. Eleven builders are listed on kresston.com/builders, on homesites from 40 feet to 80 feet. Districts on the community site are Heartland, Stableton, and Heartland Reserve.",
    priceNote:
      "kresston.com lists builder from-prices from the $299,990s (Chesmar) through the $700s and $790s on wider lots. A Johnson Development release from August 17, 2026, when nine builders were listed, said homes from the $290,000s to more than $800,000. Toll Brothers lists the Brazos Collection from $707,995. Prices change.",
    homes:
      "About 1,400 acres on kresston.com. Home count: over 3,500 on kresston.com, and 3,200 +/- on the Johnson Development page. Homesites run from 40 feet to 80 feet. Heartland Reserve is the 80-foot district.",
    builders: [
      { name: "Chesmar Homes", detail: "50-foot and Chateau homesites, from the $299,990s on kresston.com." },
      { name: "David Weekley Homes", detail: "50-foot and 60-foot homesites, from the $384,000s on kresston.com." },
      { name: "Gracepoint Homes", detail: "65-foot homesites, from the $690s on kresston.com." },
      { name: "Highland Homes", detail: "40-foot and 55-foot homesites, from the $360s on kresston.com." },
      { name: "Huntington Homes", detail: "70-foot homesites, from the mid $700s on kresston.com." },
      {
        name: "J. Patrick Homes",
        detail:
          "55-foot and 80-foot homesites. A November 23, 2026 Kresston article lists 80-foot homes from the $790s. The 80-foot model on that article is 26422 Weinberg Lane. Ask Natalie for 55-foot pricing.",
      },
      { name: "Newmark Homes", detail: "60-foot homesites, from the $500s on kresston.com." },
      {
        name: "Perry Homes",
        detail:
          "kresston.com lists 50-foot and 65-foot homesites from the $420s. Perry Homes lists 50-foot homesites from the $450s, about 2,100 to 3,200 square feet, and 65-foot homesites from the $650s, about 3,000 to 4,200 square feet. Models at 26616 Boots Dr and 26636 Boots Dr, Montgomery, TX 77316. kresston.com lists those model hours as Monday through Saturday 10 to 7, and Sunday 12 to 7.",
      },
      {
        name: "Toll Brothers",
        detail:
          "kresston.com lists 70-foot and 80-foot homesites from the $700s. Toll Brothers lists the Brazos Collection from $707,995, about 3,388 to 4,701 square feet, and the Pecos Collection from $764,995, about 3,623 to 5,989 square feet. A Kresston article on 80-foot homesites says from the $765s, about 3,250 to 6,000 square feet. Sales center at 26641 Golden Cellars Ln, Montgomery, TX 77316, phone 833-289-8655. The 80-foot model on the November 23 article is 26418 Weinberg Lane. Toll lists 1 quick move-in home.",
      },
      { name: "Village Builders", detail: "55-foot homesites, from the $495,990s on kresston.com." },
      { name: "Westin Homes", detail: "40-foot and 65-foot homesites, from $419,734s on kresston.com." },
    ],
    amenities: [
      "Open now on kresston.com: Legends Pointe, with Legends Pickleball Courts, Frontier Bluffs Splash Pad, Horseshoe Heights Playground, Bluestem Basin Pond, and an event lawn",
      "The Boot House welcome center",
      "Pond Park, which the community site describes as recently opened",
      "Planned, not open: Songbird Hollow Park in Stableton (coming fall), Maker's Grove Park (1.7 acres in Heartland Reserve, opening next year), and Liberty Junction, a planned 20-acre amenity district with an aquatic center, sports fields, pickleball, trails, and a campground",
      "The community site describes an annual Kresston Rodeo in March",
    ],
    schoolDistrict: "Magnolia ISD",
    schools:
      "kresston.com zones the community to Audubon Elementary, Magnolia Parkway Intermediate, Magnolia Parkway Junior High, and Magnolia West High. The same site says an on-site Kresston Elementary is planned to open around 2028. Johnson Development has said 2028-2029. This page uses the kresston.com timing. Confirm the lot with Magnolia ISD. This page does not rate schools.",
    sources: [
      { label: "Kresston", url: "https://kresston.com" },
      { label: "Kresston builders", url: "https://kresston.com/builders" },
      { label: "Kresston builder incentives", url: "https://kresston.com/builder-incentives" },
      { label: "Kresston model homes", url: "https://kresston.com/model-homes" },
      { label: "Kresston 80-foot presale article", url: "https://kresston.com/news/80-foot_presales" },
      { label: "Toll Brothers at Kresston", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Kresston" },
      { label: "Perry Homes at Kresston", url: "https://www.perryhomes.com/new-homes/texas/houston/kresston" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    faqs: [
      {
        question: "Where is Kresston and who develops it?",
        answer:
          "Kresston is in Magnolia, Montgomery County. Johnson Development is the developer. kresston.com says about 1,400 acres. The Boot House welcome center is 26850 Trailblazers Run, Montgomery, TX 77316.",
      },
      {
        question: "What school district is Kresston in?",
        answer:
          "Magnolia ISD. kresston.com lists Audubon Elementary, Magnolia Parkway Intermediate, Magnolia Parkway Junior High, and Magnolia West High. An on-site Kresston Elementary is planned for about 2028. Confirm the lot with the district.",
      },
      {
        question: "Which builders are in Kresston?",
        answer:
          "kresston.com/builders lists 11: Chesmar, David Weekley, Gracepoint, Highland, Huntington, J. Patrick, Newmark, Perry Homes, Toll Brothers, Village Builders, and Westin. Homesites run from 40 feet to 80 feet.",
      },
      {
        question: "What are the HOA dues and the tax rate?",
        answer:
          "kresston.com lists HOA dues of $1,300 per year. A 2025 tax image on that site, figures as of November 2025 per $100, lists MUD 146 at 1.5, Montgomery County at 0.3770, the hospital district at 0.0473, ESD 10 at 0.0873, Magnolia ISD at 0.9583, and Lone Star College at 0.1060, for a total of 3.0759. Those are 2025 rates. Confirm current rates before buying.",
      },
      {
        question: "Which Kresston amenities are open?",
        answer:
          "kresston.com lists Legends Pointe, The Boot House, and Pond Park as open. Songbird Hollow Park, Maker's Grove Park, and Liberty Junction are planned.",
      },
    ],
  },
  {
    slug: "wildtree",
    citySlug: "magnolia",
    name: "Wildtree",
    developer: "Shea Homes",
    address: "4919 Pinestraw Valley Way, Magnolia, TX 77316",
    location:
      "Wildtree is a Shea Homes community in Magnolia. Toll Brothers lists its sales center at 4919 Pinestraw Valley Way, Magnolia, TX 77316. Perry Homes lists sales at 4943 Pinestraw Valley Way, Montgomery, TX 77316.",
    summary:
      "Wildtree is a Shea Homes community in Magnolia. Toll Brothers and Perry Homes both publish homes here, along with Coventry, Newmark, and Shea. An official community PDF describes about 410 acres, with about 120 acres of open space. A news article has said 400 acres. This page uses the official PDF figure.",
    priceNote:
      "Toll Brothers lists 60-foot homesites from $409,995, with plans to 3,634 square feet. Perry Homes lists 40-foot homesites from the $300s, about 1,500 to 2,500 square feet. Prices change.",
    homes:
      "About 410 acres on the official PDF, and about 120 acres of open space. Builders named for the community are Coventry, Newmark, Toll Brothers on 60-foot homesites, Perry Homes on 40-foot homesites, and Shea.",
    builders: [
      { name: "Coventry Homes", detail: "Named among the Wildtree builders. Ask Natalie for the current Coventry price and model address." },
      { name: "Newmark Homes", detail: "Named among the Wildtree builders. Ask Natalie for the current Newmark price and model address." },
      { name: "Shea Homes", detail: "Shea Homes is the developer and a builder at Wildtree. Ask Natalie for the current Shea collection and price." },
      {
        name: "Perry Homes",
        detail:
          "40-foot homesites from the $300s, about 1,500 to 2,500 square feet. Sales at 4943 Pinestraw Valley Way, Montgomery, TX 77316.",
      },
      {
        name: "Toll Brothers",
        detail:
          "60-foot homesites from $409,995, with plans to 3,634 square feet. Sales center at 4919 Pinestraw Valley Way, Magnolia, TX 77316. Magnolia ISD.",
      },
    ],
    amenities: [
      "About 120 acres of open space on the official PDF",
      "Hillside Amenity Village is planned for spring 2027",
      "Ask Natalie which parks are open on the day you tour",
    ],
    schoolDistrict: "Magnolia ISD",
    schools:
      "Perry Homes lists Audubon Elementary, Magnolia Intermediate, Magnolia Junior High, and Magnolia West High. Confirm the lot with Magnolia ISD. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Wildtree", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Wildtree" },
      { label: "Perry Homes at Wildtree", url: "https://www.perryhomes.com/new-homes/texas/houston/wildtree" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
      { label: "Perry Homes Year End Sales Event", url: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston" },
    ],
    faqs: [
      {
        question: "Who develops Wildtree?",
        answer: "Shea Homes. Toll Brothers and Perry Homes both publish new homes in the community, along with Coventry, Newmark, and Shea.",
      },
      {
        question: "What do Toll Brothers and Perry Homes list at Wildtree?",
        answer:
          "Toll Brothers lists 60-foot homesites from $409,995. Perry Homes lists 40-foot homesites from the $300s, about 1,500 to 2,500 square feet.",
      },
      {
        question: "What is the HOA and the tax rate?",
        answer:
          "Official 2026 HOA dues are $1,275 per year, plus a $120 quarterly fiber fee. A 2025 tax sheet lists a total of 3.0808 per $100, including MUD 146B at 1.50. Confirm the current rate and each taxing line before you buy.",
      },
      {
        question: "What schools does Perry Homes list?",
        answer:
          "Magnolia ISD campuses: Audubon Elementary, Magnolia Intermediate, Magnolia Junior High, and Magnolia West High. Confirm the lot with the district.",
      },
    ],
  },
  {
    slug: "woodhavyn",
    citySlug: "magnolia",
    name: "Woodhavyn",
    developer: "Shea Homes",
    address: "29914 Amber Brook Dr, Magnolia, TX 77354",
    location:
      "Woodhavyn is a Shea Homes community in Magnolia. Toll Brothers lists its sales center at 29914 Amber Brook Dr, Magnolia, TX 77354. Perry Homes lists sales at 29910 Stony Forest Dr and 30710 Lila Grove Ln, Magnolia, TX 77354.",
    summary:
      "Woodhavyn is a Shea Homes community of about 300 acres in Magnolia. Shea, Perry Homes, and Toll Brothers publish homes here. The amenity is Havyn, which woodhavyn.com describes as open.",
    priceNote:
      "Toll Brothers lists 60-foot homesites from $499,995, about 3,078 to 3,634 square feet. The community site has also described Toll from the low $500s. Perry Homes lists 40-foot homesites from the $320s, about 1,500 to 2,500 square feet, and 50-foot homesites from the $400s. woodhavyn.com says the Perry 50-foot section is from the $420s. Prices change.",
    homes: "About 300 acres. Shea Homes, Perry Homes, and Toll Brothers are the builders named on the community and builder pages reviewed December 10, 2026.",
    builders: [
      { name: "Shea Homes", detail: "Developer and builder at Woodhavyn. Ask Natalie for the current Shea price and model." },
      {
        name: "Perry Homes",
        detail:
          "40-foot homesites from the $320s, about 1,500 to 2,500 square feet. 50-foot homesites from the $400s on Perry's page. woodhavyn.com says the 50-foot section is from the $420s. Sales at 29910 Stony Forest Dr and 30710 Lila Grove Ln, Magnolia, TX 77354.",
      },
      {
        name: "Toll Brothers",
        detail:
          "60-foot homesites from $499,995, about 3,078 to 3,634 square feet. Sales center at 29914 Amber Brook Dr, Magnolia, TX 77354.",
      },
    ],
    amenities: [
      "Havyn amenity village, described as open on woodhavyn.com/amenities",
      "The amenities page publishes a splash pad, a playground, and a lake with a viewing deck",
    ],
    schoolDistrict: "Magnolia ISD",
    schools: "Woodhavyn is in Magnolia ISD. Confirm the zoned campus for the lot with the district. This page does not rate schools.",
    sources: [
      { label: "Woodhavyn", url: "https://woodhavyn.com/" },
      { label: "Woodhavyn amenities", url: "https://woodhavyn.com/amenities" },
      { label: "Toll Brothers at Woodhavyn", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Woodhavyn" },
      { label: "Perry Homes at Woodhavyn", url: "https://www.perryhomes.com/new-homes/texas/houston/woodhavyn" },
    ],
    faqs: [
      {
        question: "Who builds in Woodhavyn?",
        answer: "Shea Homes, Perry Homes, and Toll Brothers. Shea Homes is the developer. The community is about 300 acres in Magnolia.",
      },
      {
        question: "What does Perry Homes cost at Woodhavyn?",
        answer:
          "Perry Homes lists 40-foot homesites from the $320s and 50-foot homesites from the $400s. woodhavyn.com says the 50-foot section is from the $420s. Ask Natalie which figure matches the homesite.",
      },
      {
        question: "What are the HOA dues?",
        answer:
          "Official 2026 HOA dues are $1,075 per year. A published tax total is 2.8808 per $100, with MUD 136 at 1.50. Confirm the current rate before you buy.",
      },
    ],
  },
  {
    slug: "escondido",
    citySlug: "magnolia",
    name: "Escondido",
    developer: "Published at escondidotx.com as Escondido Ranch",
    address: "1192 Wandering Brook St, Magnolia, TX 77354",
    location:
      "Escondido is in Magnolia. Perry Homes lists sales at 1192 and 1186 Wandering Brook St, Magnolia, TX 77354. The community site is escondidotx.com.",
    summary:
      "Escondido, published as Escondido Ranch, is a Magnolia community. escondidotx.com names Coventry, David Weekley, and Perry Homes. The community site lists a lake with a fishing pier, a sensory-friendly playground, pickleball, and a pavilion.",
    priceNote:
      "Perry Homes lists 45-foot homesites from the $330s, about 1,600 to 2,800 square feet, and 50-foot homesites from the $390s, about 2,100 to 3,300 square feet. Ask Natalie for Coventry and David Weekley prices.",
    homes: "Perry Homes publishes 45-foot and 50-foot homesites. Coventry and David Weekley are also named on escondidotx.com.",
    builders: [
      { name: "Coventry Homes", detail: "Named on escondidotx.com. Ask Natalie for the current price and model." },
      { name: "David Weekley Homes", detail: "Named on escondidotx.com. Ask Natalie for the current price and model." },
      {
        name: "Perry Homes",
        detail:
          "45-foot homesites from the $330s, about 1,600 to 2,800 square feet. 50-foot homesites from the $390s, about 2,100 to 3,300 square feet. Sales at 1192 and 1186 Wandering Brook St, Magnolia, TX 77354.",
      },
    ],
    amenities: [
      "Lake with a fishing pier",
      "Sensory-friendly playground",
      "Pickleball",
      "Pavilion",
    ],
    schoolDistrict: "Magnolia ISD",
    schools:
      "The community is in Magnolia ISD. Perry Homes and escondidotx.com do not name the same elementary campus. Confirm the zoned campus with Magnolia ISD. This page does not rate schools.",
    sources: [
      { label: "Escondido Ranch", url: "https://escondidotx.com/" },
      { label: "Perry Homes at Escondido", url: "https://www.perryhomes.com/new-homes/texas/houston/escondido" },
    ],
    faqs: [
      {
        question: "Who builds in Escondido?",
        answer: "escondidotx.com names Coventry, David Weekley, and Perry Homes.",
      },
      {
        question: "What does Perry Homes list at Escondido?",
        answer:
          "45-foot homesites from the $330s, about 1,600 to 2,800 square feet, and 50-foot homesites from the $390s, about 2,100 to 3,300 square feet.",
      },
      {
        question: "What school district is Escondido in?",
        answer: "Magnolia ISD. Confirm the zoned campus with the district. Sources do not agree on the elementary school.",
      },
      {
        question: "What are the HOA dues?",
        answer: "HOA dues and the tax rate were not on the pages used for this guide. Ask Natalie.",
      },
    ],
  },
  {
    slug: "dunham-pointe",
    citySlug: "cypress",
    name: "Dunham Pointe",
    developer: "Ask Natalie. A residential developer was not confirmed on the pages reviewed.",
    address: "20403 Via Casa Laura Dr, Cypress, TX 77433",
    location:
      "Toll Brothers places Dunham Pointe in Cypress. The sales center is 20403 Via Casa Laura Dr, Cypress, TX 77433. dunhampointecypress.com is a NewQuest Properties commercial site, not a confirmed residential developer page.",
    summary:
      "Dunham Pointe is a Toll Brothers community in Cypress. Toll Brothers lists Select 60-foot homesites and Estate 80-foot homesites, on a plan of 1,327 acres, in Cypress-Fairbanks ISD. The residential developer was not confirmed. Ask Natalie.",
    priceNote: "Toll Brothers lists Dunham Pointe from $569,995. Prices change.",
    homes:
      "1,327 acres on the Toll Brothers page. Select 60-foot and Estate 80-foot homesites. Amenities Toll describes include a clubhouse, fitness center, pools, a splash pad, lakes, and trails.",
    builders: [
      {
        name: "Toll Brothers",
        detail:
          "Select 60-foot and Estate 80-foot collections, from $569,995. Sales center at 20403 Via Casa Laura Dr, Cypress, TX 77433. Cypress-Fairbanks ISD.",
      },
    ],
    amenities: [
      "Clubhouse",
      "Fitness center",
      "Pools and a splash pad",
      "Lakes and trails",
    ],
    schoolDistrict: "Cypress-Fairbanks ISD",
    schools: "Toll Brothers places Dunham Pointe in Cypress-Fairbanks ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Dunham Pointe", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Dunham-Pointe" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    faqs: [
      {
        question: "Where is the Dunham Pointe sales center?",
        answer: "20403 Via Casa Laura Dr, Cypress, TX 77433, as published by Toll Brothers.",
      },
      {
        question: "What does Toll Brothers list at Dunham Pointe?",
        answer: "Select 60-foot and Estate 80-foot homesites, from $569,995, on 1,327 acres, in Cypress-Fairbanks ISD.",
      },
      {
        question: "Who is the residential developer?",
        answer: "Not confirmed on the pages reviewed December 10, 2026. Ask Natalie. Do not use the NewQuest commercial site as the homebuilder developer.",
      },
    ],
  },
  {
    slug: "watersong",
    citySlug: "cypress",
    name: "Watersong",
    developer: "Ask Natalie",
    address: "18700 Cypresswood Dr, Cypress, TX 77429",
    location: "Toll Brothers announced Watersong on December 10, 2026, at 18700 Cypresswood Dr, Cypress, TX 77429.",
    summary:
      "Watersong is a coming-soon Toll Brothers community in Cypress. A December 10, 2026 Toll Brothers announcement describes 45-foot, 50-foot, and 60-foot homesites, about 1,884 to over 3,900 square feet, with 3 to 5 bedrooms, 2 to 4.5 bathrooms, and 2-car to 3-car garages. Toll's page names the Haven, Serene, and Cove collections. Pricing is anticipated in the low $400s. No Year-End Savings Event was listed.",
    priceNote: "Toll Brothers says pricing is anticipated in the low $400s. Watersong is coming soon. Ask Natalie for a plan price.",
    homes:
      "Coming soon. 45-foot, 50-foot, and 60-foot homesites. About 1,884 to over 3,900 square feet. Three collections: Haven, Serene, and Cove. Cypress-Fairbanks ISD.",
    builders: [
      {
        name: "Toll Brothers",
        detail:
          "Coming soon at 18700 Cypresswood Dr, Cypress, TX 77429. Haven, Serene, and Cove collections. Anticipated in the low $400s. No Year-End Savings Event was listed on December 10, 2026. A news site has mentioned another builder here. That is not on Toll's announcement. Ask Natalie.",
      },
    ],
    amenities: [
      "Toll Brothers lists a clubhouse, a pool, lake access, pickleball, sport courts, a playground, trails, and an event lawn",
      "These are the announced amenities. Ask Natalie which of them will be open at the first move-in",
    ],
    schoolDistrict: "Cypress-Fairbanks ISD",
    schools: "The December 10, 2026 announcement places Watersong in Cypress-Fairbanks ISD. Confirm the campus when lots are released. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Watersong", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Watersong" },
      {
        label: "Toll Brothers Watersong announcement, December 10, 2026",
        url: "https://www.globenewswire.com/news-release/2026/12/10/3419597/1924/en/toll-brothers-announces-new-luxury-home-community-coming-soon-to-cypress-texas.html",
      },
    ],
    faqs: [
      {
        question: "Is Watersong open?",
        answer:
          "No. Toll Brothers announced it as coming soon on December 10, 2026. The address in that announcement is 18700 Cypresswood Dr, Cypress, TX 77429.",
      },
      {
        question: "What will homes at Watersong be like?",
        answer:
          "Toll Brothers describes 45-foot, 50-foot, and 60-foot homesites, about 1,884 to over 3,900 square feet, in the Haven, Serene, and Cove collections. Pricing is anticipated in the low $400s.",
      },
      {
        question: "Is there a current Toll Brothers incentive at Watersong?",
        answer: "No Year-End Savings Event was listed for Watersong on December 10, 2026. Ask Natalie about current incentives.",
      },
    ],
  },
  {
    slug: "pecan-ridge",
    citySlug: "fulshear",
    alsoListedOn: ["katy"],
    name: "Pecan Ridge",
    developer: "Ask Natalie. A developer was not named on the Toll Brothers page reviewed.",
    address: "7514 Sunset Ridge Ln, Fulshear, TX",
    location: "Toll Brothers places Pecan Ridge in Fulshear. The published address is 7514 Sunset Ridge Ln. The full page is filed under Fulshear and linked from Katy.",
    summary:
      "Pecan Ridge is a Toll Brothers community in Fulshear. Toll Brothers lists a Villa collection on 50-foot homesites and a Select collection on 60-foot homesites, on 296 acres, in Lamar Consolidated ISD.",
    priceNote: "Toll Brothers lists Pecan Ridge from $368,995. Prices change.",
    homes: "296 acres. Villa 50-foot and Select 60-foot homesites. Lamar Consolidated ISD.",
    builders: [
      {
        name: "Toll Brothers",
        detail: "Villa 50-foot and Select 60-foot collections, from $368,995. Address 7514 Sunset Ridge Ln, Fulshear. Lamar Consolidated ISD.",
      },
    ],
    amenities: ["Ask Natalie which parks and trails are open. A full amenity list was not captured from an official community site on December 10, 2026."],
    schoolDistrict: "Lamar Consolidated ISD",
    schools: "Toll Brothers places Pecan Ridge in Lamar Consolidated ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Pecan Ridge", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Pecan-Ridge" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    faqs: [
      {
        question: "What does Toll Brothers list at Pecan Ridge?",
        answer: "Villa homes on 50-foot homesites and Select homes on 60-foot homesites, from $368,995, on 296 acres in Fulshear.",
      },
      {
        question: "What school district is Pecan Ridge in?",
        answer: "Lamar Consolidated ISD, as published by Toll Brothers. Confirm the campus.",
      },
      {
        question: "Who is the developer?",
        answer: "Not named on the Toll Brothers page reviewed December 10, 2026. Ask Natalie.",
      },
    ],
  },
  {
    slug: "heritage-bend",
    citySlug: "fulshear",
    alsoListedOn: ["katy"],
    name: "Heritage Bend",
    developer: "Ask Natalie. Trade press has named a developer. That is not confirmed on Toll's page.",
    address: "Future location at Westpark Tollway and Texas Heritage Bend Parkway, Fulshear, TX",
    location:
      "Toll Brothers describes Heritage Bend as coming soon in Fulshear, at a future location near the Westpark Tollway and Texas Heritage Bend Parkway. The full page is filed under Fulshear and linked from Katy.",
    summary:
      "Heritage Bend is a coming-soon Toll Brothers community in Fulshear. Toll Brothers lists five collections, Lamar Consolidated ISD, and 25 miles of trails planned. Pricing is anticipated in the upper $400s. No Year-End Savings Event was listed.",
    priceNote: "Toll Brothers says pricing is anticipated in the upper $400s. Heritage Bend is coming soon. Ask Natalie for a plan price.",
    homes: "Coming soon. Five collections. Lamar Consolidated ISD. 25 miles of trails are planned.",
    builders: [
      {
        name: "Toll Brothers",
        detail:
          "Coming soon. Five collections. Anticipated in the upper $400s. Future location at the Westpark Tollway and Texas Heritage Bend Parkway. No Year-End Savings Event was listed on December 10, 2026.",
      },
    ],
    amenities: ["25 miles of trails are planned", "Toll Brothers has published a recreation-center rendering. Ask Natalie what will be open at the first move-in"],
    schoolDistrict: "Lamar Consolidated ISD",
    schools: "Toll Brothers places Heritage Bend in Lamar Consolidated ISD. Confirm the campus when lots are released. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Heritage Bend", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Heritage-Bend" },
    ],
    faqs: [
      {
        question: "Is Heritage Bend open?",
        answer: "No. Toll Brothers lists it as coming soon in Fulshear, with pricing anticipated in the upper $400s.",
      },
      {
        question: "How many collections does Toll Brothers list?",
        answer: "Five collections, in Lamar Consolidated ISD, with 25 miles of trails planned.",
      },
      {
        question: "Who is the developer?",
        answer: "Not confirmed on Toll's page. Ask Natalie. This page does not treat a news article as the developer of record.",
      },
    ],
  },
  {
    slug: "regency-at-chambers-creek",
    citySlug: "willis",
    name: "Regency at Chambers Creek",
    developer: "Caldwell Communities is the master-plan developer named by Toll Brothers",
    address: "9835 Vista Ridge Cir, Willis, TX 77318",
    location:
      "Regency at Chambers Creek is a Toll Brothers 55+ community in Willis. The sales center is 9835 Vista Ridge Cir, Willis, TX 77318. Caldwell Communities is the master-plan developer named on the Toll page.",
    summary:
      "Regency at Chambers Creek is a Toll Brothers 55+ community in Willis. Toll Brothers lists the Blossom collection on 45-foot homesites and the Riverside collection on 70-foot homesites. The master plan is by Caldwell Communities.",
    priceNote: "Toll Brothers lists Regency at Chambers Creek from $349,995. Prices change.",
    homes: "55+ community. Blossom 45-foot and Riverside 70-foot homesites. Sales center at 9835 Vista Ridge Cir, Willis, TX 77318.",
    builders: [
      {
        name: "Toll Brothers",
        detail:
          "55+ community. Blossom collection on 45-foot homesites and Riverside collection on 70-foot homesites, from $349,995. Sales center at 9835 Vista Ridge Cir, Willis, TX 77318.",
      },
    ],
    amenities: ["Ask Natalie which 55+ amenities are open. A full amenity inventory was not printed on the pages used for this guide."],
    schoolDistrict: "55+ community",
    schools:
      "Regency at Chambers Creek is a Toll Brothers 55+ community. It is not marketed as a school-zone community. Ask Natalie if you need a school district for a specific address. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Regency at Chambers Creek", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Regency-at-Chambers-Creek" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    faqs: [
      {
        question: "Is Regency at Chambers Creek age-restricted?",
        answer: "Yes. Toll Brothers publishes it as a 55+ community in Willis, with Blossom 45-foot and Riverside 70-foot homesites.",
      },
      {
        question: "What is the starting price?",
        answer: "Toll Brothers lists the community from $349,995. Confirm the collection.",
      },
      {
        question: "Who is the master-plan developer?",
        answer: "Toll Brothers names Caldwell Communities. The sales center is 9835 Vista Ridge Cir, Willis, TX 77318.",
      },
    ],
  },
  {
    slug: "evergrove",
    citySlug: "richmond",
    name: "Evergrove",
    developer: "Ask Natalie. A developer was not named on the Toll Brothers page reviewed.",
    address: "6027 Sunset Grove Lp, Richmond, TX",
    location: "Toll Brothers places Evergrove in Richmond. The published address is 6027 Sunset Grove Lp.",
    summary:
      "Evergrove is a Toll Brothers community in Richmond. Toll Brothers lists five collections on homesites from 45 feet to 80 feet, in Lamar Consolidated ISD.",
    priceNote: "Toll Brothers lists Evergrove from $389,995. Prices change.",
    homes: "Five collections, on 45-foot to 80-foot homesites. Lamar Consolidated ISD. Address 6027 Sunset Grove Lp, Richmond.",
    builders: [
      {
        name: "Toll Brothers",
        detail: "Five collections, 45-foot to 80-foot homesites, from $389,995. Address 6027 Sunset Grove Lp, Richmond. Lamar Consolidated ISD.",
      },
    ],
    amenities: ["Ask Natalie which amenities are open. A separate community amenity list was not confirmed on December 10, 2026."],
    schoolDistrict: "Lamar Consolidated ISD",
    schools: "Toll Brothers places Evergrove in Lamar Consolidated ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Evergrove", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Evergrove" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    faqs: [
      {
        question: "What does Toll Brothers list at Evergrove?",
        answer: "Five collections, from $389,995, on homesites from 45 feet to 80 feet, in Richmond.",
      },
      {
        question: "What school district is Evergrove in?",
        answer: "Lamar Consolidated ISD. Confirm the campus.",
      },
      {
        question: "Who is the developer?",
        answer: "Not named on the Toll Brothers page reviewed December 10, 2026. Ask Natalie.",
      },
    ],
  },
  {
    slug: "revera",
    citySlug: "richmond",
    name: "Revera",
    developer: "Ask Natalie. A developer was not named on the builder pages reviewed.",
    address: "1607 Seaside Horizon Ln, Richmond, TX 77469",
    location:
      "Revera is in Richmond. Perry Homes lists sales at 1607 Seaside Horizon Ln, Richmond, TX 77469, and describes the community as now open. Toll Brothers also publishes Costa and Oasis collections here.",
    summary:
      "Revera is a Richmond community where Toll Brothers and Perry Homes both publish new homes. Toll Brothers lists the Costa and Oasis collections on 50-foot and 60-foot homesites. Perry Homes lists 50-foot and 60-foot homesites and says the community is now open. Both place it in Lamar Consolidated ISD.",
    priceNote:
      "Toll Brothers lists Revera from $449,995. Perry Homes lists 50-foot homesites from the $500s and 60-foot homesites from the $660s. Prices change.",
    homes: "50-foot and 60-foot homesites. Toll Brothers: Costa and Oasis collections. Perry Homes: now open, sales at 1607 Seaside Horizon Ln.",
    builders: [
      {
        name: "Toll Brothers",
        detail: "Costa and Oasis collections on 50-foot and 60-foot homesites, from $449,995. Lamar Consolidated ISD.",
      },
      {
        name: "Perry Homes",
        detail:
          "50-foot homesites from the $500s and 60-foot homesites from the $660s. Now open. Sales at 1607 Seaside Horizon Ln, Richmond, TX 77469.",
      },
    ],
    amenities: ["Ask Natalie which amenities are open. A developer amenity list was not confirmed on December 10, 2026."],
    schoolDistrict: "Lamar Consolidated ISD",
    schools: "Toll Brothers and Perry Homes place Revera in Lamar Consolidated ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at Revera", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Revera" },
      { label: "Perry Homes at Revera", url: "https://www.perryhomes.com/new-homes/texas/houston/revera" },
    ],
    faqs: [
      {
        question: "Who builds in Revera?",
        answer: "Toll Brothers and Perry Homes both publish homes in Revera, in Richmond, in Lamar Consolidated ISD.",
      },
      {
        question: "What prices are published?",
        answer: "Toll Brothers lists the community from $449,995. Perry Homes lists 50-foot homesites from the $500s and 60-foot homesites from the $660s.",
      },
      {
        question: "Where is the Perry sales office?",
        answer: "1607 Seaside Horizon Ln, Richmond, TX 77469. Perry Homes says the community is now open.",
      },
    ],
  },
  {
    slug: "stonecreek-estates",
    citySlug: "richmond",
    name: "StoneCreek Estates",
    developer: "Ask Natalie. A developer was not named on the builder pages reviewed.",
    address: "1615 Seaside Horizon Ln, Richmond, TX 77469",
    location:
      "Toll Brothers publishes this Richmond community as StoneCreek, with a sales center at 1615 Seaside Horizon Ln, Richmond, TX 77469. Perry Homes publishes StoneCreek Estates, with sales at 5435 Violet Ridge Dr, Richmond, TX 77469. This page covers both names.",
    summary:
      "StoneCreek Estates is the Perry Homes name. Toll Brothers publishes the same Richmond area as StoneCreek and describes final homes. Both place the community in Lamar Consolidated ISD. Toll Brothers lists homes from $699,000. Perry Homes lists 50-foot homesites from the $470s and 60-foot homesites from the $610s, and marks the community Final Opportunity.",
    priceNote:
      "Toll Brothers lists StoneCreek from $699,000. Perry Homes lists StoneCreek Estates 50-foot homesites from the $470s and 60-foot homesites from the $610s. Prices change. Toll describes final homes.",
    homes:
      "Toll Brothers: final homes, sales center at 1615 Seaside Horizon Ln. Perry Homes: 50-foot and 60-foot homesites, Final Opportunity, sales at 5435 Violet Ridge Dr.",
    builders: [
      {
        name: "Toll Brothers",
        detail:
          "Published as StoneCreek. Final homes, from $699,000. Sales center at 1615 Seaside Horizon Ln, Richmond, TX 77469. Lamar Consolidated ISD.",
      },
      {
        name: "Perry Homes",
        detail:
          "Published as StoneCreek Estates. 50-foot homesites from the $470s and 60-foot homesites from the $610s. Final Opportunity. Sales at 5435 Violet Ridge Dr, Richmond, TX 77469.",
      },
    ],
    amenities: ["Ask Natalie which amenities are still open in a final-homes section."],
    schoolDistrict: "Lamar Consolidated ISD",
    schools: "Both builders place the community in Lamar Consolidated ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Toll Brothers at StoneCreek", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-StoneCreek" },
      { label: "Perry Homes at StoneCreek Estates", url: "https://www.perryhomes.com/new-homes/texas/houston/stonecreek-estates" },
    ],
    faqs: [
      {
        question: "Is StoneCreek the same community as StoneCreek Estates?",
        answer:
          "Toll Brothers uses the name StoneCreek. Perry Homes uses StoneCreek Estates. Both publish Richmond addresses in 77469 and Lamar Consolidated ISD. This page covers both. Ask Natalie if you are comparing a specific homesite.",
      },
      {
        question: "Are homes still available?",
        answer:
          "Toll Brothers describes final homes from $699,000. Perry Homes marks StoneCreek Estates as Final Opportunity, with 50-foot homesites from the $470s and 60-foot homesites from the $610s.",
      },
      {
        question: "Where are the sales offices?",
        answer:
          "Toll Brothers lists 1615 Seaside Horizon Ln, Richmond, TX 77469. Perry Homes lists 5435 Violet Ridge Dr, Richmond, TX 77469.",
      },
    ],
  },
  {
    slug: "walden-creek",
    citySlug: "montgomery",
    name: "Walden Creek",
    developer: "Ask Natalie. No official community site or developer was confirmed.",
    address: "18505 Scarlet Paintbrush Dr, Montgomery, TX 77356",
    location:
      "Perry Homes places Walden Creek in the Lake Conroe area of Montgomery. The sales office is 18505 Scarlet Paintbrush Dr, Montgomery, TX 77356. This page does not link a lake association site. That relationship was not verified.",
    summary:
      "Walden Creek is a Montgomery community near Lake Conroe where Perry Homes and David Weekley Homes publish homes. Perry Homes lists 45-foot and 60-foot homesites and Montgomery ISD campuses. HOA dues, taxes, amenities, and the developer were not confirmed. Ask Natalie.",
    priceNote:
      "Perry Homes lists 45-foot homesites from the $380s, about 1,900 to 2,800 square feet, and 60-foot homesites from the $550s, about 2,600 to 4,100 square feet. Ask Natalie for the David Weekley price.",
    homes: "Perry Homes: 45-foot and 60-foot homesites. David Weekley Homes also builds here. No official community site was confirmed.",
    builders: [
      { name: "David Weekley Homes", detail: "Also builds at Walden Creek. Ask Natalie for the current price, homesite width, and model address." },
      {
        name: "Perry Homes",
        detail:
          "45-foot homesites from the $380s, about 1,900 to 2,800 square feet. 60-foot homesites from the $550s, about 2,600 to 4,100 square feet. Sales office at 18505 Scarlet Paintbrush Dr, Montgomery, TX 77356.",
      },
    ],
    amenities: ["Ask Natalie. An official amenity list was not confirmed on December 10, 2026."],
    schoolDistrict: "Montgomery ISD",
    schools:
      "Perry Homes lists Stewart Creek Elementary, Montgomery Junior High, and Montgomery High. Confirm the lot with Montgomery ISD. This page does not rate schools.",
    sources: [
      { label: "Perry Homes at Walden Creek", url: "https://www.perryhomes.com/new-homes/texas/houston/walden-creek" },
    ],
    faqs: [
      {
        question: "Where is Walden Creek?",
        answer: "Perry Homes lists the sales office at 18505 Scarlet Paintbrush Dr, Montgomery, TX 77356, in the Lake Conroe area.",
      },
      {
        question: "Who builds there?",
        answer: "Perry Homes and David Weekley Homes. Perry lists 45-foot homesites from the $380s and 60-foot homesites from the $550s.",
      },
      {
        question: "What are the HOA dues?",
        answer: "HOA dues, the tax rate, the amenity list, and the developer were not confirmed. Ask Natalie.",
      },
    ],
  },
  {
    slug: "jubilee",
    citySlug: "waller",
    name: "Jubilee",
    developer: "Johnson Development",
    address: "26110 Happy Home St, Hockley, TX 77447",
    location:
      "Jubilee is a Johnson Development community in Hockley. It is filed under Waller because it is in Waller ISD, the same way other Hockley communities are filed on this site. Perry Homes lists sales at 26110 Happy Home St and 16611 Cheerful Trail St, Hockley, TX 77447.",
    summary:
      "Jubilee is a Johnson Development community in Hockley. Perry Homes describes it as Texas's first wellness community. That description is Perry's. The community has 30 acres of parks, 270 acres of green space, and a resort-style pool that is open. Perry Homes lists 60-foot and 80-foot homesites in Waller ISD.",
    priceNote:
      "Perry Homes lists 60-foot homesites from the $530s, about 2,700 to 4,100 square feet, and 80-foot homesites from the $730s, about 3,300 to 5,600 square feet. Prices change.",
    homes:
      "60-foot and 80-foot Perry homesites. 30 acres of parks and 270 acres of green space. HOA dues are $1,230 per year, with a 0.5% foundation fee.",
    builders: [
      {
        name: "Perry Homes",
        detail:
          "60-foot homesites from the $530s, about 2,700 to 4,100 square feet. 80-foot homesites from the $730s, about 3,300 to 5,600 square feet. Sales at 26110 Happy Home St and 16611 Cheerful Trail St, Hockley, TX 77447. Waller ISD.",
      },
    ],
    amenities: [
      "30 acres of parks and 270 acres of green space",
      "Resort-style pool, described as open",
      "Perry Homes describes Jubilee as a wellness community",
    ],
    schoolDistrict: "Waller ISD",
    schools: "Jubilee is in Waller ISD. Confirm the campus for the lot with the district. This page does not rate schools.",
    sources: [
      { label: "Perry Homes at Jubilee", url: "https://www.perryhomes.com/new-homes/texas/houston/jubilee" },
    ],
    faqs: [
      {
        question: "Where is Jubilee filed on this site?",
        answer:
          "Under Waller, because the address is Hockley and the district is Waller ISD. Perry's sales addresses are 26110 Happy Home St and 16611 Cheerful Trail St, Hockley, TX 77447.",
      },
      {
        question: "What does Perry Homes list?",
        answer: "60-foot homesites from the $530s and 80-foot homesites from the $730s. Perry describes Jubilee as a wellness community.",
      },
      {
        question: "What are the HOA dues and the tax rate?",
        answer:
          "HOA dues are $1,230 per year, plus a 0.5% foundation fee. A 2026 total tax rate of 3.0703 per $100 is published, with MUD 477 at 1.5. Confirm the current rate before you buy.",
      },
    ],
  },
  {
    slug: "the-grand-prairie",
    citySlug: "waller",
    name: "The Grand Prairie",
    developer: "EMBER",
    address: "16427 Verbena Glen Dr, Hockley, TX 77447",
    location:
      "The Grand Prairie is an EMBER community in Hockley, filed under Waller because it is in Waller ISD. Perry Homes lists sales at 16427 and 16431 Verbena Glen Dr, Hockley, TX 77447.",
    summary:
      "The Grand Prairie is a 1,730-acre EMBER community in Hockley. Six builders are named: David Weekley, Shea, Lennar, Village Builders, Perry Homes, and Westin. Perry Homes lists 40-foot and 50-foot homesites. An official builder page lists Perry from $320,000 to $530,000.",
    priceNote:
      "Perry Homes lists 40-foot homesites from the $300s, about 1,500 to 2,600 square feet, and 50-foot homesites from the $410s, about 2,100 to 3,200 square feet. An official builder page lists Perry from $320,000 to $530,000. Prices change.",
    homes: "1,730 acres. Six builders. Perry Homes on 40-foot and 50-foot homesites.",
    builders: [
      { name: "David Weekley Homes", detail: "Named among the six builders. Ask Natalie for the current price." },
      { name: "Shea Homes", detail: "Named among the six builders. Ask Natalie for the current price." },
      { name: "Lennar", detail: "Named among the six builders. Ask Natalie for the current price." },
      { name: "Village Builders", detail: "Named among the six builders. Ask Natalie for the current price." },
      { name: "Westin Homes", detail: "Named among the six builders. Ask Natalie for the current price." },
      {
        name: "Perry Homes",
        detail:
          "40-foot homesites from the $300s, about 1,500 to 2,600 square feet. 50-foot homesites from the $410s, about 2,100 to 3,200 square feet. An official builder page lists Perry from $320,000 to $530,000. Sales at 16427 and 16431 Verbena Glen Dr, Hockley, TX 77447.",
      },
    ],
    amenities: ["Ask Natalie which amenities are open. HOA dues were not confirmed on an official community page. Ask Natalie."],
    schoolDistrict: "Waller ISD",
    schools: "The Grand Prairie is in Waller ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Perry Homes at The Grand Prairie", url: "https://www.perryhomes.com/new-homes/texas/houston/the-grand-prairie" },
    ],
    faqs: [
      {
        question: "Who develops The Grand Prairie?",
        answer: "EMBER. The plan is 1,730 acres in Hockley, in Waller ISD.",
      },
      {
        question: "Which builders are named?",
        answer: "David Weekley, Shea, Lennar, Village Builders, Perry Homes, and Westin.",
      },
      {
        question: "What does Perry Homes list?",
        answer:
          "40-foot homesites from the $300s and 50-foot homesites from the $410s. An official builder page also lists Perry from $320,000 to $530,000.",
      },
    ],
  },
  {
    slug: "fulshear-lakes",
    citySlug: "fulshear",
    alsoListedOn: ["katy"],
    name: "Fulshear Lakes",
    developer: "Sam Yager Incorporated",
    address: "32510 Lakeside Park Dr, Fulshear, TX 77441",
    location:
      "Fulshear Lakes is a Sam Yager Incorporated community in Fulshear. Perry Homes lists sales at 32510 Lakeside Park Dr, Fulshear, TX 77441. The community site names sales manager Ray Ayala. The full page is filed under Fulshear and linked from Katy.",
    summary:
      "Fulshear Lakes is a Sam Yager community in Fulshear, in Lamar Consolidated ISD. Builders named on the community include Brohn, Century Communities, Chesmar, Drees, Empire, Perry Homes, Sitterle, Smith Douglas, and Westin. Amenities include trails and lake and creek access. Travis Park is planned.",
    priceNote:
      "Perry Homes lists 80-foot homesites from the $670s, about 3,400 to 5,100 square feet. fulshearlakes.com says from the $740s, about 4,100 to 5,000 square feet. Both figures are published. Ask Natalie which one matches the plan.",
    homes:
      "Perry Homes publishes an 80-foot section. The community site lists a wider builder lineup. HOA dues and the tax rate were not confirmed. Ask Natalie.",
    builders: [
      { name: "Brohn Homes", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Century Communities", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Chesmar Homes", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Drees Homes", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Empire Communities", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Sitterle Homes", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Smith Douglas Homes", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      { name: "Westin Homes", detail: "Named on the Fulshear Lakes builder list. Ask Natalie for the current price." },
      {
        name: "Perry Homes",
        detail:
          "80-foot homesites from the $670s on Perry's page, about 3,400 to 5,100 square feet. fulshearlakes.com says from the $740s, about 4,100 to 5,000 square feet. Sales at 32510 Lakeside Park Dr, Fulshear, TX 77441.",
      },
    ],
    amenities: ["Trails", "Lake and creek access", "Travis Park is planned"],
    schoolDistrict: "Lamar Consolidated ISD",
    schools: "Fulshear Lakes is in Lamar Consolidated ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Fulshear Lakes", url: "https://fulshearlakes.com/" },
      { label: "Perry Homes at Fulshear Lakes", url: "https://www.perryhomes.com/new-homes/texas/houston/fulshear-lakes" },
    ],
    faqs: [
      {
        question: "Who develops Fulshear Lakes?",
        answer: "Sam Yager Incorporated. The Perry sales address is 32510 Lakeside Park Dr, Fulshear, TX 77441.",
      },
      {
        question: "Why do the Perry prices differ?",
        answer:
          "Perry Homes lists 80-foot homes from the $670s. The community site lists from the $740s. Both were published. Ask Natalie for the plan you want.",
      },
      {
        question: "What school district is Fulshear Lakes in?",
        answer: "Lamar Consolidated ISD. Confirm the campus.",
      },
    ],
  },
  {
    slug: "grange",
    citySlug: "katy",
    name: "Grange",
    developer: "Johnson Development",
    address: "417 Dove Meadow Ln, Katy, TX 77493",
    location:
      "Grange is a Johnson Development community in Katy. The community site is liveingrange.com. Perry Homes lists sales at 417 and 429 Dove Meadow Ln, Katy, TX 77493.",
    summary:
      "Grange is a Johnson Development community in Katy, in Katy ISD. Perry Homes lists 50-foot and 60-foot homesites. The community site describes Town Green, The Retreat pool, Harvest Hall, fitness, and pickleball.",
    priceNote:
      "Perry Homes lists 50-foot homesites from the $470s, about 2,100 to 3,200 square feet, and 60-foot homesites from the $640s, about 2,800 to 4,100 square feet. Prices change.",
    homes:
      "50-foot and 60-foot Perry homesites. HOA dues are $1,320 per year. A 2025 tax rate of 3.33114 per $100 is published, with MUD 55A at 1.5.",
    builders: [
      {
        name: "Perry Homes",
        detail:
          "50-foot homesites from the $470s, about 2,100 to 3,200 square feet. 60-foot homesites from the $640s, about 2,800 to 4,100 square feet. Sales at 417 and 429 Dove Meadow Ln, Katy, TX 77493.",
      },
    ],
    amenities: ["Town Green", "The Retreat pool", "Harvest Hall", "Fitness", "Pickleball"],
    schoolDistrict: "Katy ISD",
    schools:
      "Katy ISD. The campuses named for Grange are Robertson Elementary, Katy Junior High, and Katy High. Confirm the lot with the district. This page does not rate schools.",
    sources: [
      { label: "Grange", url: "https://www.liveingrange.com/" },
      { label: "Perry Homes at Grange", url: "https://www.perryhomes.com/new-homes/texas/houston/grange" },
    ],
    faqs: [
      {
        question: "Who develops Grange?",
        answer: "Johnson Development. The community site is liveingrange.com. Perry's sales addresses are on Dove Meadow Lane in Katy, TX 77493.",
      },
      {
        question: "What does Perry Homes list?",
        answer: "50-foot homesites from the $470s and 60-foot homesites from the $640s.",
      },
      {
        question: "What schools are named?",
        answer: "Katy ISD: Robertson Elementary, Katy Junior High, and Katy High. Confirm the lot.",
      },
      {
        question: "What are the HOA dues?",
        answer:
          "HOA dues are $1,320 per year. A 2025 tax rate of 3.33114 per $100 is published, with MUD 55A at 1.5. Confirm the current rate before you buy.",
      },
    ],
  },
  {
    slug: "legacy-prairie-at-katy-court",
    citySlug: "katy",
    name: "Legacy Prairie at Katy Court",
    developer: "Ask Natalie. An official community site and developer were not confirmed.",
    address: "3811 Blue Indigo Way, Katy, TX 77493",
    location:
      "Perry Homes places Legacy Prairie at Katy Court in Katy. Sales addresses are 3811 and 3823 Blue Indigo Way, Katy, TX 77493. It is part of Katy Court. HOA dues, the tax rate, and the developer were not confirmed.",
    summary:
      "Legacy Prairie at Katy Court is a Perry Homes section in Katy, in Katy ISD. Perry Homes lists 65-foot and 70-foot homesites. An official community site was not confirmed. Ask Natalie about the developer, HOA dues, taxes, and which parks are open.",
    priceNote:
      "Perry Homes lists 65-foot homesites from the $570s, about 2,800 to 3,600 square feet, and 70-foot homesites from the $670s, about 3,000 to 5,300 square feet. Prices change.",
    homes: "Part of Katy Court. Perry Homes on 65-foot and 70-foot homesites. Katy ISD.",
    builders: [
      {
        name: "Perry Homes",
        detail:
          "65-foot homesites from the $570s, about 2,800 to 3,600 square feet. 70-foot homesites from the $670s, about 3,000 to 5,300 square feet. Sales at 3811 and 3823 Blue Indigo Way, Katy, TX 77493.",
      },
    ],
    amenities: ["Ask Natalie. An official amenity list was not confirmed on December 10, 2026."],
    schoolDistrict: "Katy ISD",
    schools: "Perry Homes places Legacy Prairie at Katy Court in Katy ISD. Confirm the campus for the lot. This page does not rate schools.",
    sources: [
      { label: "Perry Homes at Legacy Prairie at Katy Court", url: "https://www.perryhomes.com/new-homes/texas/houston/legacy-prairie-at-katy-court" },
    ],
    faqs: [
      {
        question: "Where is Legacy Prairie?",
        answer: "Perry Homes lists 3811 and 3823 Blue Indigo Way, Katy, TX 77493, as part of Katy Court.",
      },
      {
        question: "What does Perry Homes list?",
        answer: "65-foot homesites from the $570s and 70-foot homesites from the $670s, in Katy ISD.",
      },
      {
        question: "What are the HOA dues?",
        answer: "HOA dues, the tax rate, and the developer were not confirmed on an official community page. Ask Natalie.",
      },
    ],
  },
];
