import type { NewHomeCommunity } from "@/lib/data/newHomes";

/**
 * Outer-Houston Perry Homes communities, plus Toll Brothers at Midline.
 * Facts are from the December 10, 2026 research brief (official community
 * sites, Perry pages, and the Toll Brothers Midline page). Unpublished
 * items say Ask Natalie. No school ratings.
 */
export const perryOuterCommunities: NewHomeCommunity[] = [
  {
    slug: "candela",
    citySlug: "richmond",
    name: "Candela",
    developer: "Johnson Land Ventures",
    address: "26631 Candela Heights Drive, Richmond, TX 77406",
    location:
      "Candela's FAQ places the community 30 miles southwest of Houston, reached by I-69, the Westpark Tollway, or the Grand Parkway. Nearby places it names include Brazos Bend State Park, Imperial Farmers Market, and retail and dining. Perry's model park is on Gleaming Dawn Way. Perry's pages list model addresses at 26527 and 26535 Gleaming Dawn Way. Those are model homes.",
    summary:
      "Candela is a 578-acre Johnson Land Ventures community in Richmond with Coventry Homes, Perry Homes, and Westin Homes, Lamar CISD schools, and the Axis Amenity Center. Candela publishes homes from the $300s to $800s.",
    priceNote:
      "Candela publishes homes from the $300s to $800s. On Perry's page, the 40-foot section starts from the $380s, the 50-foot from the $490s, and the 60-foot from the $620s. Coventry and Westin incentives are not listed on candelatx.com. Ask Natalie about current incentives.",
    homes:
      "578 acres. Candela's FAQ says approximately 1,500 homes, and the home page says over 1,700 families upon completion, so about 1,500 to 1,700 homes planned (Candela publishes both). The home page also says 9 model homes and 50+ home designs. Candela's FAQ lists an $825 annual HOA fee and a total tax rate of 3.02 per $100, including Lamar CISD 1.1469, Fort Bend ESD 4 at 0.096, Fort Bend Drainage 0.010, Fort Bend General Fund 0.412, and MUD 229 at 1.35. Published by Candela, subject to change.",
    builders: [
      {
        name: "Coventry Homes",
        detail:
          "From the $340s to the $500s, on 40-foot, 50-foot, and 60-foot lots, about 1,526 to 2,898 square feet. candelatx.com does not list a current Coventry offer. Ask Natalie about current incentives.",
      },
      {
        name: "Perry Homes",
        detail:
          "Candela's builders page says from the $350s to the $760s, on 40-foot, 50-foot, and 60-foot lots, about 1,500 to 3,800 square feet. Perry's own page lists 40-foot from the $380s (about 1,500 to 2,700 square feet, 3 to 5 bedrooms), 50-foot from the $490s (about 2,300 to 3,300 square feet, 4 bedrooms), and 60-foot from the $620s (about 2,800 to 4,100 square feet, 4 to 5 bedrooms). Perry flags Final Opportunity on the 40-foot and 60-foot sections. The 50-foot section is not flagged.",
      },
      {
        name: "Westin Homes",
        detail:
          "From the $390s to the $600s, on 40-foot, 50-foot, and 60-foot lots, about 1,500 to 3,100 square feet. candelatx.com does not list a current Westin offer. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "The Axis Amenity Center, with a fitness center, resort-style pool and splash pad, yoga lawn, playground, and a pavilion with an outdoor fireplace and cafe lights",
      "A multi-purpose room at the Axis Amenity Center",
      "Sunshine Park",
      "Future Solstice Park and a future dog park",
      "Candela's amenities page lists a future on-site elementary school. Candela's FAQ lists Terrell Elementary as on-site. Confirm with Lamar CISD.",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "Candela lists Bentley Elementary (PreK-5), Terrell Elementary (listed on-site), Wertheimer Middle School (grade 6), Briscoe Junior High (grades 7-8), and Foster High School (grades 9-12). Perry's Candela page lists Terrell Elementary, Wertheimer Middle School, Briscoe Junior High, and Foster High. Confirm the lot's zoning with Lamar CISD.",
    sources: [
      { label: "Candela", url: "https://candelatx.com/" },
      { label: "Candela builders", url: "https://candelatx.com/builders/" },
      { label: "Candela FAQ", url: "https://candelatx.com/faq/" },
      { label: "Candela amenities", url: "https://candelatx.com/amenities/" },
      { label: "Perry Homes at Candela", url: "https://www.perryhomes.com/new-homes/texas/houston/candela" },
    ],
    seoTitle: "Candela New Homes in Richmond, TX | Natalie Pilkinton",
    metaDescription:
      "Tour Candela in Richmond, TX: 578 acres, Lamar CISD, Coventry, Perry and Westin homes from the $300s. Compare incentives and tour with Natalie Pilkinton.",
    callouts: [
      {
        href: "/new-homes/richmond/candela-south",
        label: "Candela South",
        text: " is a separate Perry Homes section nearby. Candela's official site does not describe that section.",
      },
    ],
    faqs: [
      {
        question: "Who builds homes in Candela?",
        answer:
          "Candela's builders page lists Coventry Homes, Perry Homes, and Westin Homes, with 40-foot, 50-foot, and 60-foot lots and combined pricing from the $300s to $800s.",
      },
      {
        question: "What are the HOA dues and tax rate at Candela?",
        answer:
          "Candela's FAQ lists an $825 annual HOA fee and a 3.02 total tax rate per $100, including MUD 229 at 1.35. Rates are subject to change, so ask Natalie to confirm for your lot.",
      },
      {
        question: "What school district is Candela in?",
        answer:
          "Lamar CISD. Candela lists Bentley and Terrell elementary, Wertheimer Middle School, Briscoe Junior High, and Foster High School. Confirm zoning for your address.",
      },
      {
        question: "What is the Perry Homes offer at Candela?",
        answer:
          "Perry's Year End Sales Event lists up to $55,000 in flex cash and low-rate incentives on select inventory homes (4.99%, 5.898% APR, 7/6 ARM) if the home closes by 12/31/2026 and you use Perry's affiliated lender, Crestmark or Parkstone. You are not required to use them to buy. Natalie is a REALTOR, not a lender.",
      },
      {
        question: "What amenities does Candela have?",
        answer:
          "The Axis Amenity Center with a resort-style pool, splash pad, fitness center, yoga lawn, playground, and pavilion, plus Sunshine Park. Solstice Park and a dog park are listed as future.",
      },
    ],
  },
  {
    slug: "candela-south",
    citySlug: "richmond",
    name: "Candela South",
    developer: "Ask Natalie",
    address: "8606 Gleaming Village Way, Richmond, TX 77406",
    location:
      "Perry's sales center is the model at 8606 Gleaming Village Way, Richmond, TX 77406. Perry lists hours of Monday through Saturday 10 am to 6 pm, and Sunday noon to 6 pm. Perry's directions reach it via Luz Ridge Road off Settegast Ranch Road. This address is a model home. The phone printed on Perry's page is not listed here. Call Natalie at (832) 981-5271.",
    summary:
      "Candela South is a Perry Homes 40-foot section in Richmond, near Candela, with homes from the $370s and Lamar CISD schools. HOA, tax, and amenity details for this section are not published, so Natalie confirms them with you.",
    priceNote:
      "Perry Homes lists Candela South 40-foot homes from the $370s. Perry flags the section Now Open. Acreage, the number of homes planned, HOA dues, and the tax rate are not published for this section. Ask Natalie.",
    homes:
      "Perry's page lists 40-foot homes from the $370s, about 1,500 to 2,700 square feet, 3 to 5 bedrooms, 2 to 4 baths, 1 to 2 stories, and a 2-car garage. Perry listed 24 homes when checked December 10, 2026. Acreage and homes planned: Ask Natalie. Westin Homes also markets a Candela South name on a third-party listing. That listing was not verified on a Westin page or on Candela's site. Ask Natalie before treating Westin as a builder here.",
    builders: [
      {
        name: "Perry Homes",
        detail:
          "Candela South 40-foot homes from the $370s, about 1,500 to 2,700 square feet, 3 to 5 bedrooms, 2 to 4 baths, 1 to 2 stories, 2-car garage. Perry flags the section Now Open. Model at 8606 Gleaming Village Way, Richmond, TX 77406.",
      },
    ],
    amenities: [
      "Ask Natalie. Amenity details for this section are not published. This page does not borrow Candela's Axis amenity list.",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "Perry lists Terrell Elementary, Wertheimer Middle School, and Foster High School. Perry's page prints Westheimer. The Lamar CISD campus is Wertheimer. Confirm the lot's zoning with Lamar CISD.",
    sources: [
      { label: "Perry Homes at Candela South", url: "https://www.perryhomes.com/new-homes/texas/houston/candela-south" },
      {
        label: "Perry Homes, Candela South 40-foot",
        url: "https://www.perryhomes.com/new-homes/texas/houston/candela-south/candela-south-40",
      },
      { label: "Candela, the neighboring community", url: "https://candelatx.com/" },
    ],
    seoTitle: "Candela South New Homes, Richmond TX | Perry Homes",
    metaDescription:
      "Candela South in Richmond, TX has Perry Homes 40 ft lots from the $370s in Lamar CISD. See pricing, schools and the current Perry offer with Natalie Pilkinton.",
    callouts: [
      {
        href: "/new-homes/richmond/candela",
        label: "Candela",
        text: " is the neighboring community. Perry lists Candela South as its own community. Candela's official site does not describe this section. Ask Natalie to confirm the HOA, MUD, and amenity access for the lot you choose.",
      },
    ],
    faqs: [
      {
        question: "Is Candela South the same community as Candela?",
        answer:
          "Perry lists Candela South as its own community near Candela. Candela's official site does not describe Candela South, so ask Natalie to confirm the HOA, MUD, and amenity access for the lot you choose.",
      },
      {
        question: "What does Perry build in Candela South?",
        answer:
          "Perry Homes 40-foot homesites from the $370s, about 1,500 to 2,700 square feet, 3 to 5 bedrooms, 2 to 4 baths, and 1 to 2 stories.",
      },
      {
        question: "What schools serve Candela South?",
        answer:
          "Lamar CISD. Perry lists Terrell Elementary, Wertheimer Middle School, and Foster High School. Confirm the zoning for your address.",
      },
      {
        question: "What incentive does Perry offer at Candela South?",
        answer:
          "Up to $55,000 in flex cash and low-rate incentives on select inventory homes (4.99%, 5.898% APR, 7/6 ARM), close by 12/31/2026, using Perry's affiliated lender Crestmark or Parkstone to get the offer. Not required to buy. Natalie is a REALTOR, not a lender.",
      },
    ],
  },
  {
    slug: "austin-point",
    citySlug: "richmond",
    name: "Austin Point",
    developer: "The Signorelli Company",
    address: "Richmond, TX 77469",
    location:
      "Austin Point sits along FM 762 in southwest Fort Bend County. The official site says it is at the future convergence of the Grand Parkway and Fort Bend Parkway. Both roads are still in engineering, design, right-of-way acquisition, and construction. Perry models are at 4714 North Star Trail (40-foot) and 4902 North Star Trail (60-foot), Richmond, TX 77469. Those addresses are model homes. Perry lists hours of Monday through Saturday 10 am to 6 pm, and Sunday noon to 6 pm.",
    summary:
      "Austin Point is a 6,400-acre Signorelli community in Richmond with nine builders, Lamar CISD schools, and homes from the $200s. Perry Homes builds 40-foot and 60-foot homes from the $350s and $550s.",
    priceNote:
      "Austin Point publishes homes from the $200s to $1.5M+. Per Perry Homes, the 40-foot section starts from the $350s and the 60-foot section from the $550s. The Austin Point builders page says Perry 40-foot from the mid $300s and 60-foot from the mid $500s. Other builders' incentives are not listed on the official site. Ask Natalie about current incentives.",
    homes:
      "6,400 acres, from the official site and a December 9, 2026 Houston Agent Magazine note on Signorelli adding 1,700 acres. The official site also says 50,000 expected residents, 1,000+ acres of nature, 3,500 commercial acres, and 8 districts. Total home count: Ask Natalie. The official site does not state one. HOA dues and the tax rate are not on the official site now. Ask Natalie. Do not rely on third-party agent blog numbers.",
    builders: [
      { name: "Ashton Woods", detail: "50-foot from the mid $300s, about 2,147 to 2,966 square feet. Model at 4719 Hydra Lane." },
      { name: "Beazer Homes", detail: "50-foot from the high $300s, about 2,053 to 2,947 square feet. Model at 4723 Hydra Lane." },
      {
        name: "CastleRock Communities",
        detail: "40-foot from the mid $200s, about 1,157 to 2,163 square feet. Model at 10903 Pursuit Place.",
      },
      {
        name: "David Weekley Homes",
        detail: "45-foot from the mid $300s, about 1,589 to 2,812 square feet. Model at 10902 Endeavor Drive.",
      },
      {
        name: "Drees Custom Homes",
        detail:
          "35-foot from the low $400s, about 2,353 to 2,512 square feet, at 10802 Pioneer Point. 70-foot from the high $500s, about 3,117 to 4,047 square feet, at 10731 Foundation Way.",
      },
      { name: "Newmark Homes", detail: "45-foot from the high $300s, about 1,800 to 2,700 square feet. Model at 10906 Endeavor Drive." },
      {
        name: "Perry Homes",
        detail:
          "Per Perry Homes: 40-foot from the $350s (about 1,500 to 2,600 square feet, 3 to 5 bedrooms, 2 to 4 baths) and 60-foot from the $550s (about 2,800 to 4,100 square feet, 4 to 5 bedrooms, 3 to 5 baths). Models at 4714 and 4902 North Star Trail. The Austin Point builders page says 40-foot from the mid $300s and 60-foot from the mid $500s. Perry's page showed no section flag when checked December 10, 2026.",
      },
      {
        name: "Westin Homes",
        detail:
          "40-foot from the high $300s, about 2,400 to 2,600 square feet, at 4718 North Star Trail. 60-foot from the high $500s, about 3,400 to 4,200 square feet, at 4906 North Star Trail.",
      },
      {
        name: "William David Homes",
        detail: "70-foot from the mid $800s, about 3,275 to 4,539 square feet. Model at 10727 Foundation Way.",
      },
    ],
    amenities: [
      "The 1824, the first gathering place, with the Honor Society coffee shop, an event lawn, parks and trails, a children's play area, and community events",
      "Shopping, dining, healthcare, education, and 8 districts are planned for later phases. The official site says renderings are conceptual.",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "Lamar CISD, on Perry's page and in an earlier Austin Point FAQ. Perry names Valasquez Elementary (Perry's spelling; confirm the campus name), Ryon Middle School, Reading Junior High, and George Ranch High School. Planned on-site schools were described in that earlier FAQ. Confirm the lot's zoning with Lamar CISD.",
    sources: [
      { label: "Austin Point", url: "https://www.austinpoint.com/" },
      { label: "Austin Point builders", url: "https://www.austinpoint.com/meet-the-builders/" },
      { label: "Austin Point find a home", url: "https://www.austinpoint.com/find-a-home/" },
      { label: "Austin Point about", url: "https://www.austinpoint.com/about-us/" },
      {
        label: "Signorelli expansion to 6,400 acres",
        url: "https://www.austinpoint.com/signorelli-expands-austin-point-to-6400-acres-as-southwest-fort-bend-county-emerges-as-a-major-economic-center/",
      },
      { label: "Perry Homes at Austin Point", url: "https://www.perryhomes.com/new-homes/texas/houston/austin-point" },
    ],
    seoTitle: "Austin Point New Homes in Richmond, TX | 9 Builders",
    metaDescription:
      "Austin Point is a 6,400-acre Signorelli community in Richmond, TX with 9 builders, Lamar CISD and homes from the $200s. Tour with Natalie Pilkinton.",
    faqs: [
      {
        question: "How big is Austin Point and who is the developer?",
        answer:
          "Austin Point is 6,400 acres in Fort Bend County, developed by The Signorelli Company. The official site says it will combine homes, jobs, education, healthcare, shopping, and open space, and that many pieces are planned for later phases.",
      },
      {
        question: "Which builders are at Austin Point?",
        answer:
          "Ashton Woods, Beazer Homes, CastleRock Communities, David Weekley Homes, Drees Custom Homes, Newmark Homes, Perry Homes, Westin Homes, and William David Homes, on lots from 35 to 70 feet, with homes from the mid $200s upward.",
      },
      {
        question: "What does Perry Homes build at Austin Point?",
        answer:
          "Perry has 40-foot homes from the $350s (about 1,500 to 2,600 square feet) and 60-foot homes from the $550s (about 2,800 to 4,100 square feet) per Perry's page.",
      },
      {
        question: "What school district is Austin Point in?",
        answer:
          "Lamar CISD. Perry lists Reading Junior High and George Ranch High School among the zoned campuses. Confirm zoning for your lot.",
      },
      {
        question: "What is The 1824?",
        answer:
          "Austin Point's first gathering place, with the Honor Society coffee shop, an event lawn, parks and trails, and resident events.",
      },
      {
        question: "What is the Perry offer at Austin Point?",
        answer:
          "Up to $55,000 in flex cash and low-rate incentives on select inventory homes (4.99%, 5.898% APR, 7/6 ARM), close by 12/31/2026, with Perry's affiliated lender required to get the offer. Natalie is a REALTOR, not a lender.",
      },
    ],
  },
  {
    slug: "the-george",
    citySlug: "richmond",
    name: "The George",
    developer: "Johnson Development",
    address: "7730 Tribute Circle, Richmond, TX 77469",
    location:
      "The community office is at 7730 Tribute Circle, Richmond, TX 77469. Perry's model is at 7722 Tribute Circle. The George is at Benton Road and Ricefield Road. The official site says it is a 10 minute drive to US 59 and Grand Parkway 99, with access to I-69. Directions from US 59 run via Richmond Parkway and Williams Way, which becomes Benton Road, about 3.7 miles. The community is named for the George family and The George Foundation.",
    summary:
      "The George is a 1,500-acre Johnson Development community in Richmond at Benton and Ricefield roads, planned for 4,000 homes, with eight builders and Lamar CISD schools. HOA is $1,300 a year and the published tax rate is 3.0689 per $100.",
    priceNote:
      "The George publishes homes from the mid $300s. Per Perry Homes, the 45-foot section starts from the $460s, about 1,900 to 3,000 square feet. The community builders page says Perry 45-foot from the mid $400s, about 1,900 to 2,800 square feet. Use Perry's page and confirm today's price with Natalie.",
    homes:
      "1,500+ acres, planned for 4,000 homes, with a planned 10+ acre central amenity complex. HOA is $1,300 per year, managed by CCMC (281-247-6654). The published total tax rate is 3.0689 per $100: Fort Bend County 0.412, Fort Bend Drainage 0.010, Lamar CISD 1.1469, MUD 237A 1.00, and WCID 12 0.50. A 2024 closing-fee chart, subject to change, lists a capitalization fee equal to 1 year of HOA ($1,300), a foundation fee of 0.5 percent of the sales price at purchase, and a $375 resale disclosure.",
    builders: [
      { name: "Chesmar Homes", detail: "40-foot from the mid $300s, about 1,600 to 2,500 square feet." },
      { name: "Newmark Homes", detail: "40-foot from the mid $300s, about 1,600 to 2,900 square feet." },
      { name: "Empire Homes", detail: "45-foot from the mid $400s, about 1,700 to 2,900 square feet." },
      {
        name: "Perry Homes",
        detail:
          "Per Perry Homes: 45-foot from the $460s, about 1,900 to 3,000 square feet, 3 to 5 bedrooms, 2 to 4 baths, 1 to 2 stories. Perry flags the section Now Open. The community builders page says from the mid $400s and about 1,900 to 2,800 square feet. Model at 7722 Tribute Circle.",
      },
      {
        name: "Westin Homes",
        detail:
          "From the mid $600s, about 3,000 to 3,600 square feet. The builders page files Westin under 50-foot. Confirm the lot width.",
      },
      { name: "David Weekley Homes", detail: "50-foot from the mid $500s, about 2,100 to 3,400 square feet." },
      { name: "J. Patrick Homes", detail: "60-foot from the low $600s, about 2,600 to 4,200 square feet." },
      { name: "Highland Homes", detail: "60-foot from the mid $600s, about 2,600 to 3,800 square feet." },
    ],
    amenities: [
      "Legacy Lookout, a treehouse-inspired playground",
      "Event lawn, yard games, picnic area, trails, and parks",
      "A full-time Lifestyle Director",
      "A 10-acre amenity center is in design. Other amenity plans are future.",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "Thomas Elementary, about 2 miles away until the on-site school opens. Lamar CISD bought 15 acres inside The George for a future elementary. Steenbergen Middle School is 6th grade only. Wright Junior High and Randle High School sit next to the community. Perry's page matches. Confirm the lot's zoning with Lamar CISD.",
    sources: [
      { label: "The George", url: "https://lifeatthegeorge.com/" },
      { label: "The George builders", url: "https://lifeatthegeorge.com/home-builders" },
      { label: "The George HOA and taxes", url: "https://lifeatthegeorge.com/hoa-taxes" },
      { label: "The George schools", url: "https://lifeatthegeorge.com/schools" },
      { label: "The George builder incentives", url: "https://lifeatthegeorge.com/builder-incentives" },
      { label: "The George amenities", url: "https://lifeatthegeorge.com/amenities" },
      { label: "Perry Homes at The George", url: "https://www.perryhomes.com/new-homes/texas/houston/the-george" },
    ],
    seoTitle: "The George New Homes in Richmond, TX | Johnson Dev.",
    metaDescription:
      "The George is a 1,500-acre Johnson Development community in Richmond, TX with 8 builders, Lamar CISD and homes from the mid $300s. Tour with Natalie.",
    faqs: [
      {
        question: "Who builds in The George?",
        answer:
          "Chesmar, Newmark, Empire, Perry, Westin, David Weekley, J. Patrick, and Highland Homes, on 40-foot to 60-foot lots, with homes from the mid $300s.",
      },
      {
        question: "What are The George's HOA dues and tax rate?",
        answer:
          "HOA is $1,300 a year, managed by CCMC. The published total tax rate is 3.0689 per $100, including MUD 237A at 1.00 and WCID 12 at 0.50. Rates change annually.",
      },
      {
        question: "Which schools serve The George?",
        answer:
          "Lamar CISD: Thomas Elementary (until the on-site school opens), Steenbergen Middle School, Wright Junior High, and Randle High School. Lamar CISD owns 15 acres inside the community for a future elementary.",
      },
      {
        question: "What are the amenities?",
        answer:
          "Legacy Lookout playground, an event lawn, yard games, a picnic area, trails, and a full-time Lifestyle Director. A 10-acre amenity center is in design.",
      },
      {
        question: "What incentive does Perry offer at The George?",
        answer:
          "Perry's End of Year Sales Event: up to $55,000 in flex cash and a 4.99% rate on select homes (5.898% APR, 7/6 ARM), close by 12/31/2026. Perry's affiliated lender is required for the offer, not required to buy. Natalie is a REALTOR, not a lender.",
      },
    ],
  },
  {
    slug: "brookewater",
    citySlug: "rosenberg",
    name: "Brookewater",
    developer: "A Starwood Land affiliate",
    address: "5214 Eloise Harper Lane, Rosenberg, TX 77471",
    location:
      "Brookewater is off US 59 and Finney Valley Road, just south of Spur 10, more than 35 miles southwest of Downtown Houston. The official site says it is about 30 minutes to Katy, Sugar Land, Greenway Plaza, and the Galleria. The information center is at 5214 Eloise Harper Lane. Perry's sales center is the model at 5202 Eloise Harper Lane. Information center hours are Monday and Tuesday 2 to 6 pm, and Wednesday through Sunday 10 am to 6 pm. Brookewater's site says a Starwood Land affiliate is the developer. A 2024 Houston Chronicle article named Hines.",
    summary:
      "Brookewater is a Rosenberg community off US 59 and Finney Valley Road with nine builders, Lamar CISD schools, and homes from the $300s. Perry Homes builds 40-foot homes from the $320s.",
    priceNote:
      "Brookewater publishes new homes from the $300s to $600s. Per Perry Homes, the 40-foot section starts from the $320s. Prices for the other builders are not published on Brookewater's builders page. The official site does not list current incentives for those builders. Ask Natalie about current incentives.",
    homes:
      "The official headline is new homes from the $300s to $600s. Acreage and the total number of homes are not stated on the Brookewater pages used for this guide. Ask Natalie. Annual HOA is $1,200 per lot, managed by VCM. The latest tax rate Brookewater published is labeled 2024: total 3.1689 per $100, including Fort Bend Drainage 0.01, Fort Bend ESD 8 at 0.1, Fort Bend General 0.412, Lamar CISD 1.1469, West Fort Bend Management at 0, and Fort Bend County MUD 253 at 1.5. Confirm current rates.",
    builders: [
      { name: "Ashton Woods", detail: "50-foot lots. A from-price is not published on Brookewater's builders page." },
      { name: "Chesmar Homes", detail: "45-foot and 60-foot lots. A from-price is not published on the builders page." },
      { name: "David Weekley Homes", detail: "45-foot and 55-foot lots. A from-price is not published on the builders page." },
      { name: "DRB Homes", detail: "50-foot and 60-foot lots. A from-price is not published on the builders page." },
      { name: "Highland Homes", detail: "40-foot lots, listed as now selling. A from-price is not published on the builders page." },
      {
        name: "Perry Homes",
        detail:
          "40-foot from the $320s, about 1,500 to 2,700 square feet, 3 to 5 bedrooms, 2 to 4 baths, 1 to 2 stories. Perry's page showed no section flag when checked December 10, 2026. Model at 5202 Eloise Harper Lane, Rosenberg, TX 77471.",
      },
      { name: "Taylor Morrison", detail: "45-foot lots. A from-price is not published on the builders page." },
      { name: "Tricoast Homes", detail: "50-foot lots. A from-price is not published on the builders page." },
      { name: "Westin Homes", detail: "55-foot lots. A from-price is not published on the builders page." },
    ],
    amenities: [
      "Resort-style pool and lazy river",
      "Amenity pavilion with an outdoor fireplace and seating",
      "Event lawn",
      "Neighborhood lake with fishing",
      "200+ acres of parks, lakes, trails, and open space, with more amenities planned",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "Beasley Elementary (K-5), Navarro Middle School (grade 6), George Junior High School (grades 7-8), and Terry High School (grades 9-12), on both the official page and Perry's page. A 15-acre site in the community is planned for a new elementary school. Confirm the lot's zoning with Lamar CISD.",
    sources: [
      { label: "Brookewater", url: "https://livebrookewater.com/" },
      { label: "Brookewater builders", url: "https://livebrookewater.com/builders/" },
      { label: "Brookewater amenities", url: "https://livebrookewater.com/amenities/" },
      { label: "Brookewater schools", url: "https://livebrookewater.com/schools/" },
      { label: "Brookewater HOA and taxes", url: "https://livebrookewater.com/hoa-and-taxes/" },
      { label: "Brookewater information center", url: "https://livebrookewater.com/information-center/" },
      { label: "Perry Homes at Brookewater", url: "https://www.perryhomes.com/new-homes/texas/houston/brookewater" },
    ],
    seoTitle: "Brookewater New Homes in Rosenberg, TX | 9 Builders",
    metaDescription:
      "Brookewater in Rosenberg, TX offers new homes from the $300s from 9 builders in Lamar CISD, with a lazy river and pool. See HOA, taxes and tour with Natalie.",
    faqs: [
      {
        question: "Which builders are in Brookewater?",
        answer:
          "Ashton Woods, Chesmar, David Weekley, DRB, Highland, Perry, Taylor Morrison, Tricoast, and Westin, on 40-foot to 60-foot lots.",
      },
      {
        question: "What are Brookewater's HOA dues and tax rate?",
        answer:
          "Annual HOA is $1,200 per lot, and the latest published total tax rate, labeled 2024, is 3.1689 per $100, including Fort Bend MUD 253 at 1.5. Confirm current rates.",
      },
      {
        question: "What schools serve Brookewater?",
        answer:
          "Lamar CISD: Beasley Elementary, Navarro Middle School, George Junior High, and Terry High School. A 15-acre elementary school site is inside the community.",
      },
      {
        question: "What amenities does Brookewater have?",
        answer:
          "A resort-style pool with a lazy river, an amenity pavilion with an outdoor fireplace, an event lawn, a fishing lake, and 200+ acres of parks, trails, and open space. More amenities are planned.",
      },
      {
        question: "What does the Perry offer include at Brookewater?",
        answer:
          "Up to $55,000 in flex cash and a 4.99% (5.898% APR) 7/6 ARM rate on select Perry inventory homes, close by 12/31/2026, using Perry's affiliated lender to get the offer. Natalie is a REALTOR, not a lender.",
      },
    ],
  },
  {
    slug: "valencia",
    citySlug: "manvel",
    name: "Valencia by Hillwood",
    developer: "Hillwood Communities",
    address: "6426 Sparkling Citrus Street, Manvel, TX 77578",
    location:
      "Valencia by Hillwood in Manvel is off Highway 288 and Highway 6. The community sales address is 6426 Sparkling Citrus Street, Manvel, TX 77578, phone 281-941-6551. Manvel Town Center, anchored by H-E-B, is about 7 miles away, with Pearland shopping nearby. Perry models, which are model homes, are at 5923 Regala Drive (45-foot), 6503 Sparkling Citrus Street (50-foot), 6507 Sparkling Citrus Street (60-foot), and 6502 Seville Street (70-foot), all Manvel 77578. Hillwood also developed Pomona in Manvel. This page is Valencia by Hillwood in Manvel, not Perry's Valencia product name used in other communities.",
    summary:
      "Valencia by Hillwood is a 440-acre Manvel community off Highway 288 with Beazer, Coventry, Perry, and Pulte homes, Alvin ISD schools, and the Orchard House amenity center. Homes run from the $300s to $800s.",
    priceNote:
      "Valencia by Hillwood publishes homes from the $300s to $800s. Per Perry Homes, the four sections start from the $440s, $460s, $570s, and $740s. The community site lists lower starting prices. Confirm with Natalie. HOA dues and the tax rate are not on the official pages used for this guide. Ask Natalie.",
    homes:
      "440 acres and just under 1,000 homes, on the site plan page. A 2022 Hillwood release on the news page says 938 single-family lots and 28 acres for commercial. Homes from the $300s to $800s, about 1,500 to 5,000 square feet. Four builders. The home page text says three of Houston's top builders, but it names four, and the new-homes page says four.",
    builders: [
      { name: "Beazer Homes", detail: "60-foot from the $490s, about 2,578 to 3,900 square feet, on the community new-homes page." },
      {
        name: "Coventry Homes",
        detail:
          "50-foot from the $420s (about 2,076 to 2,823 square feet), 60-foot from the $550s (about 2,772 to 3,819), and 70-foot from the $570s (about 3,075 to 4,587), on the community new-homes page.",
      },
      {
        name: "Perry Homes",
        detail:
          "Per Perry Homes, all four sections are flagged Now Open: 45-foot from the $440s (about 1,900 to 2,800 square feet), 50-foot from the $460s (about 2,100 to 2,800), 60-foot from the $570s (about 2,500 to 4,000), and 70-foot from the $740s (about 3,300 to 5,000). The community site lists 45-foot from the $400s, 50-foot from the $460s, 60-foot from the $590s, and 70-foot from the $680s. Confirm with Natalie.",
      },
      {
        name: "Pulte Homes",
        detail: "45-foot from the $370s and 50-foot from the $400s, about 1,565 to 3,210 square feet, on the community new-homes page.",
      },
    ],
    amenities: [
      "Orchard House clubhouse with an event lawn, infinity-edge pool with sun shelves, built-in grills, outdoor dining, and a playground",
      "The Peel nature-inspired play area, with Farmers Market and Fruit Stand play, a straw maze, the Orange Burst climbing structure, and swings",
      "Citrus Circuit outdoor fitness stations and a trail network",
      "Valencia Life app for events",
      "A future on-site elementary school",
      "Valencia says homes sit with a 100-year floodplain at the gutter line, are windstorm rated up to 120 mph, and that the community prevented flooding during Hurricane Beryl. That is the developer's statement, not a guarantee.",
    ],
    schoolDistrict: "Alvin ISD",
    schools:
      "Barbara Bennett Elementary (PK-5, opened August 2024), Manvel Junior High School (grades 6-8 on the community page), and Manvel High School (grades 9-12). Perry's page matches. A future on-site elementary school is planned. Confirm the lot's zoning with Alvin ISD.",
    sources: [
      { label: "Valencia by Hillwood", url: "https://www.valenciabyhillwood.com/" },
      { label: "Valencia new homes", url: "https://www.valenciabyhillwood.com/new-homes/" },
      { label: "Valencia amenities", url: "https://www.valenciabyhillwood.com/amenities/" },
      { label: "Valencia schools", url: "https://www.valenciabyhillwood.com/location/schools/" },
      { label: "Valencia developer", url: "https://www.valenciabyhillwood.com/the-developer/" },
      { label: "Perry Homes at Valencia", url: "https://www.perryhomes.com/new-homes/texas/houston/valencia" },
    ],
    seoTitle: "Valencia New Homes in Manvel, TX | Hillwood, Alvin ISD",
    metaDescription:
      "Valencia by Hillwood is a 440-acre Manvel, TX community in Alvin ISD with Beazer, Coventry, Perry and Pulte homes from the $300s. Tour with Natalie Pilkinton.",
    faqs: [
      {
        question: "Who builds in Valencia by Hillwood?",
        answer:
          "Beazer Homes, Coventry Homes, Perry Homes, and Pulte Homes, on 45-foot to 70-foot lots, with homes from the $300s to $800s.",
      },
      {
        question: "What are the amenities at Valencia?",
        answer:
          "Orchard House with an infinity-edge pool, event lawn, and playground, The Peel nature-play area, Citrus Circuit fitness stations, and a trail network. An on-site elementary school is planned.",
      },
      {
        question: "What schools serve Valencia?",
        answer:
          "Alvin ISD: Barbara Bennett Elementary, Manvel Junior High, and Manvel High School. Confirm zoning for your lot.",
      },
      {
        question: "What does Perry build at Valencia?",
        answer:
          "Four Perry sections: 45-foot from the $440s, 50-foot from the $460s, 60-foot from the $570s, and 70-foot from the $740s per Perry's page, from about 1,900 to 5,000 square feet. The community site lists slightly different starting prices, so confirm with Natalie.",
      },
      {
        question: "What is the Perry incentive at Valencia?",
        answer:
          "Up to $55,000 in flex cash and a 4.99% (5.898% APR) 7/6 ARM rate on select inventory homes, close by 12/31/2026, with Perry's affiliated lender required for the offer. Natalie is a REALTOR, not a lender.",
      },
    ],
  },
  {
    slug: "midline",
    citySlug: "webster",
    name: "Midline",
    developer: "Brookfield Residential and CDC Houston",
    address: "18118 Midline Landing Trail, Webster, TX 77598",
    location:
      "The welcome center is at 18118 Midline Landing Trail, Webster, TX 77598, phone 713-804-8804. Perry's model is at 18114 Midline Landing Trail. Toll Brothers' sales center is at 18122 Midline Landing Trail, Webster 77598, phone 833-289-8655. From I-45, exit FM 528 southwest, turn right on Beamer Road, then left on Midline Landing Trail. Baybrook Mall is at one end and Challenger Seven Memorial Park at the other. Galveston Bay and Downtown Houston are each within about 20 miles. Hobby Airport is 12 miles. Official city is Webster. Perry's site prints Houston, TX 77598. This page uses Webster.",
    summary:
      "Midline is a Brookfield Residential and CDC Houston community in Webster near Baybrook Mall, with four builders, Clear Creek ISD schools, and homes from the $400s. Perry builds 55-foot homes and Toll Brothers builds 70-foot homes.",
    priceNote:
      "Midline publishes homes from the $400s to $1M+. Per Perry Homes, the 55-foot section starts from the $590s. The community site says Perry from the mid $500s. Toll Brothers lists 70-foot homes starting at $689,995. Brookfield and Highland incentives are not published on midlinetx.com. Ask Natalie about current incentives.",
    homes:
      "The official site does not state acreage or a total home count. Toll describes a thousand-acre master plan. Ask Natalie for the rest. Midline says homes from the $400s to $1M+, 4 builders, 6 models, and 20+ quick move-ins, as of December 2026. Lot widths are 40 to 70 feet. HOA dues and the tax rate are not published on midlinetx.com. Ask Natalie. CDC Houston is a subsidiary of Coventry Development Corporation.",
    builders: [
      {
        name: "Brookfield Residential",
        detail:
          "About 2,000 to 3,800 square feet, from the low $400s. Current incentives are not published on midlinetx.com. Ask Natalie.",
      },
      {
        name: "Highland Homes",
        detail:
          "About 1,800 to 2,900 square feet, from the low $400s. Current incentives are not published on midlinetx.com. Ask Natalie.",
      },
      {
        name: "Perry Homes",
        detail:
          "Per Perry Homes: 55-foot from the $590s, about 2,400 to 3,600 square feet, 4 to 5 bedrooms, 3 to 4 baths, 1 to 2 stories, 2 to 3 car garage. Perry flags the section Now Open. The community site says from the mid $500s and about 2,400 to 3,600 square feet. Model at 18114 Midline Landing Trail.",
      },
      {
        name: "Toll Brothers",
        detail:
          "Single-family homes on 70-foot homesites, starting at $689,995, about 3,386 to over 4,651 square feet, one and two stories. Toll says 25 new homes in this collection, 6 home designs, 2 quick move-in homes, and a new phase coming soon. The community site says about 3,400 to 4,800 square feet from the high $600s. Sales center at 18122 Midline Landing Trail.",
      },
    ],
    amenities: [
      "Ask Natalie what is open today. The Midline Club is coming summer 2027, with a pool, event lawn, splash pad, and co-working space.",
      "The Line, a signature trail with 15 planned trail nodes",
      "Parks planned so no home is more than a quarter mile from one, plus playgrounds and a full-time lifestyle team",
      "Baybrook Mall is within walking distance",
    ],
    schoolDistrict: "Clear Creek ISD",
    schools:
      "Clear Creek ISD. Midline's own schools page does not name campuses. Perry and Toll both name Greene Elementary, Brookside Intermediate, and Clear Brook High School. Confirm the lot's zoning with Clear Creek ISD.",
    sources: [
      { label: "Midline", url: "https://www.midlinetx.com/" },
      { label: "Midline builders", url: "https://www.midlinetx.com/homes/homebuilders/" },
      { label: "Midline life", url: "https://www.midlinetx.com/the-life/" },
      { label: "Midline location", url: "https://www.midlinetx.com/location/" },
      { label: "Midline schools", url: "https://www.midlinetx.com/schools/" },
      { label: "Perry Homes at Midline", url: "https://www.perryhomes.com/new-homes/texas/houston/midline" },
      {
        label: "Toll Brothers at Midline",
        url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Midline",
      },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    seoTitle: "Midline New Homes in Webster, TX | Perry & Toll Brothers",
    metaDescription:
      "Midline in Webster, TX has Brookfield, Highland, Perry and Toll Brothers homes from the $400s in Clear Creek ISD near Baybrook Mall. Tour with Natalie.",
    faqs: [
      {
        question: "Which builders are at Midline?",
        answer:
          "Brookfield Residential, Highland Homes, Perry Homes, and Toll Brothers, on lots from 40 to 70 feet, with homes from the low $400s to $1M+ across the community.",
      },
      {
        question: "What do Perry and Toll Brothers build at Midline?",
        answer:
          "Perry builds 55-foot homes from the $590s (about 2,400 to 3,600 square feet). Toll Brothers builds 70-foot homes starting at $689,995 (about 3,386 to over 4,651 square feet).",
      },
      {
        question: "What school district is Midline in?",
        answer:
          "Clear Creek ISD. Perry and Toll list Greene Elementary, Brookside Intermediate, and Clear Brook High School. Confirm zoning for your lot.",
      },
      {
        question: "What are the current incentives at Midline?",
        answer:
          "Perry: up to $55,000 flex cash and a low rate on select inventory homes (4.99%, 5.898% APR, 7/6 ARM), close by 12/31/2026, with Perry's affiliated lender required. Toll Brothers: up to $60,000 flex credit plus $15,000 toward closing costs with Toll Brothers Mortgage Company, for deposits from December 5, 2026 to January 3, 2027. Natalie is a REALTOR, not a lender, and works with the lender you choose.",
      },
      {
        question: "When does The Midline Club open?",
        answer: "Midline says summer 2027, with a pool, event lawn, splash pad, and co-working space.",
      },
    ],
  },
  {
    slug: "legacy",
    citySlug: "league-city",
    name: "Legacy by Hillwood",
    developer: "Hillwood Communities",
    address: "625 Barrel Oak Drive, League City, TX 77546",
    location:
      "Legacy by Hillwood in League City is at League City Parkway and Legacy Drive. The community office is at 625 Barrel Oak Drive, League City, TX 77546, phone 713-936-2523. Perry's model is at 637 Barrel Oak Drive. The model park is along Barrel Oak Drive. This page is Legacy by Hillwood in League City, not Legacy Prairie at Katy Court in Katy. Hillwood Communities is a Perot company.",
    summary:
      "Legacy by Hillwood is a League City community at League City Parkway and Legacy Drive with ten builders, 1,630 planned homes, 60 acres of lakes, and Clear Creek ISD schools. HOA dues are $1,400 a year and the published tax rate is $2.93 per $100.",
    priceNote:
      "Legacy by Hillwood publishes homes from the $400s to $1M+. Per Perry Homes, the 50-foot section starts from the $550s, about 2,100 to 3,500 square feet. The community site lists Perry 50-foot from the $490s, about 2,100 to 3,000 square feet. Use Perry's page and confirm with Natalie. Other builders' current incentives are not listed on the community pages. Ask Natalie.",
    homes:
      "1,630 new single-family homes planned, 60 acres of connected lakes and waterways, and 10+ miles of trails. Acreage is not published on the official pages used for this guide. Ask Natalie. Homes from the $400s to $1M+, about 1,600 to 4,000+ square feet, on 50-foot to 80-foot homesites, from 10 builders. Annual HOA dues are $1,400, managed by FirstService Residential. The MUD is Legacy MUD 82. The published tax rate is $2.93 per $100 assessed value, and the page says it ranges from $2.93 and is subject to change annually.",
    builders: [
      { name: "Coventry Homes", detail: "50-foot from the $400s, about 1,928 to 2,916 square feet." },
      { name: "David Weekley Homes", detail: "50-foot from the $400s, about 1,912 to 2,777 square feet." },
      {
        name: "Perry Homes",
        detail:
          "Per Perry Homes: 50-foot from the $550s, about 2,100 to 3,500 square feet, 3 to 5 bedrooms, 2 to 4 baths, 1 to 2 stories, 2 to 3 car garage. Perry flags the section Now Open. The community site lists from the $490s and about 2,100 to 3,000 square feet. Model at 637 Barrel Oak Drive.",
      },
      { name: "Village Builders", detail: "50-foot from the $400s, about 1,830 to 2,924 square feet." },
      { name: "Beazer Homes", detail: "60-foot from the $500s, about 2,660 to 3,908 square feet." },
      { name: "Westin Homes", detail: "60-foot from the $660s, about 3,429 to 3,800 square feet." },
      { name: "Highland Homes", detail: "65-foot from the $670s, about 2,792 to 4,359 square feet." },
      { name: "Shea Homes", detail: "65-foot from the $600s, about 2,671 to 4,117 square feet." },
      { name: "Drees Custom Homes", detail: "70-foot from the mid $650s, about 2,938 to 4,452 square feet." },
      { name: "Partners in Building", detail: "80-foot from $1M+, about 3,378 to 4,684 square feet." },
    ],
    amenities: [
      "The Homestead amenity center, with a fitness center, two pools (a 9,000 square foot pool area, leisure and lap), an event lawn, and Legacy Hall meeting space",
      "Parks and 10+ miles of trails",
      "60 acres of lakes and waterways",
      "An on-site elementary school is planned in the center of the community",
      "Smart-home features and internet through HomePro and Centric are included, on the official HOA page",
    ],
    schoolDistrict: "Clear Creek ISD",
    schools:
      "Florence Campbell Elementary (PreK-5), Creekside Intermediate (grades 6-8 on the community page), and Clear Springs High School (grades 9-12). Perry's page matches. An on-site elementary school is planned. Confirm the lot's zoning with Clear Creek ISD.",
    sources: [
      { label: "Legacy by Hillwood", url: "https://www.legacybyhillwood.com/" },
      { label: "Legacy builders", url: "https://www.legacybyhillwood.com/our-builders/" },
      { label: "Legacy site plan", url: "https://www.legacybyhillwood.com/site-plan/" },
      { label: "Legacy amenities", url: "https://www.legacybyhillwood.com/amenities/" },
      { label: "Legacy schools", url: "https://www.legacybyhillwood.com/schools/" },
      { label: "Legacy HOA and taxes", url: "https://www.legacybyhillwood.com/hoa-taxes/" },
      { label: "Legacy developer", url: "https://www.legacybyhillwood.com/the-developer/" },
      { label: "Perry Homes at Legacy", url: "https://www.perryhomes.com/new-homes/texas/houston/legacy" },
    ],
    seoTitle: "Legacy New Homes in League City, TX | Hillwood Community",
    metaDescription:
      "Legacy by Hillwood in League City, TX has 10 builders, 1,630 planned homes from the $400s and Clear Creek ISD schools. Compare and tour with Natalie Pilkinton.",
    faqs: [
      {
        question: "How many builders and homes are in Legacy?",
        answer:
          "Ten builders (Coventry, David Weekley, Perry, Village Builders, Beazer, Westin, Highland, Shea, Drees, and Partners in Building) and 1,630 planned single-family homes on 50-foot to 80-foot lots.",
      },
      {
        question: "What are the HOA dues and tax rate at Legacy?",
        answer:
          "Annual HOA is $1,400, managed by FirstService Residential. Legacy's page lists a tax rate of $2.93 per $100 assessed value inside Legacy MUD 82, subject to change each year.",
      },
      {
        question: "What schools serve Legacy?",
        answer:
          "Clear Creek ISD: Florence Campbell Elementary, Creekside Intermediate, and Clear Springs High School. An on-site elementary school is planned.",
      },
      {
        question: "What amenities does Legacy have?",
        answer:
          "The Homestead amenity center with two pools, a fitness center, event lawn, and Legacy Hall, plus 10+ miles of trails and 60 acres of lakes and waterways.",
      },
      {
        question: "What incentive does Perry offer at Legacy?",
        answer:
          "Up to $55,000 in flex cash and a 4.99% (5.898% APR) 7/6 ARM rate on select inventory homes, close by 12/31/2026, using Perry's affiliated lender to get the offer. Natalie is a REALTOR, not a lender.",
      },
    ],
  },
];
