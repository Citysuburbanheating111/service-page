// Header and footer menus, mirroring the live citysuburbanheating.com menus.
//
// Labels, order and links are copied exactly from the live WordPress menu and footer
// (03/10/2026); links to service pages are relative (see app() below). These 24 dropdown keyword URLs are the exact paths in the approved
// GitHub directory. The production proxy rollout is managed separately.
// BRANDS sits between Commercial and Services (brandsMenu below).
// "Service Areas" is replaced by "Services", with the same two-column dropdown as
// the live home page menu: four other services and four main service areas.

export const LIVE_SITE = 'https://citysuburbanheating.com'

export type MenuLink = {label: string; href: string}
export type MenuGroup = MenuLink & {items: MenuLink[]}

const wp = (path: string) => `${LIVE_SITE}${path}`
// Service pages are this app, so their links stay relative: on the live site they
// open citysuburbanheating.com/services/..., and in a local or preview build they
// stay in that build. WordPress pages (home, about, service areas) use wp().
const app = (path: string) => path

export const liveMenu: MenuGroup[] = [
  {
    label: 'Heating',
    href: app('/services/heating/'),
    items: [
      {label: 'Heater repair', href: app('/services/heating/heater-repair/')},
      // Added to the live WordPress Heating menu on 28/10/2026 (pages published in Sanity only).
      {label: 'Furnace repair', href: app('/services/heating/furnace-repair-near-me/')},
      {label: 'Furnace Installation', href: app('/services/heating/furnace-installation-near-me/')},
      {label: 'Furnace Maintenance', href: app('/services/heating/furnace-maintenance-near-me/')},
      {label: 'Boiler Services', href: app('/services/heating/boiler-service/')},
      {label: 'Heat Pump', href: app('/services/heating/heat-pump/')},
      {label: 'Hybrid Heating Systems', href: app('/services/heating/hybrid-heating-systems/')},
      {label: 'HVAC Maintenance Plans', href: app('/services/heating/hvac-maintenance-plans/')},
      {label: 'Heater Installation', href: app('/services/heating/heater-installation/')},
      {label: 'Heater Maintenance', href: app('/services/heating/heater-maintenance/')},
    ],
  },
  {
    label: 'Cooling',
    href: app('/services/cooling/'),
    items: [
      {label: 'Ductless HVAC Services', href: app('/services/cooling/ductless-hvac-service/')},
      {label: 'Air Conditioning Repair', href: app('/services/cooling/air-conditioning-repair/')},
      {label: 'Air Conditioning Maintenance', href: app('/services/cooling/air-conditioning-maintenance/')},
      {label: 'Air Conditioning Installation', href: app('/services/cooling/air-conditioning-installation/')},
      {label: 'Cooling Maintenance Plans', href: app('/services/cooling/cooling-maintenance-plans-near-me/')},
      {label: 'Heat Pump Services', href: app('/services/cooling/heat-pump-services-near-me/')},
    ],
  },
  {
    label: 'Air Quality',
    href: app('/services/air-quality/'),
    items: [
      {label: 'Indoor Air Quality Test', href: app('/services/air-quality/indoor-air-quality-test-near-me/')},
      {label: 'Duct Repair', href: app('/services/air-quality/duct-repair-near-me/')},
      {label: 'Duct Maintenance', href: app('/services/air-quality/duct-maintenance-near-me/')},
      {label: 'Humidifier & Air Cleaner', href: app('/services/air-quality/humidifier-air-cleaner-near-me/')},
    ],
  },
  {
    label: 'Commercial',
    href: app('/services/commercial/'),
    items: [
      {label: 'Commercial HVAC System Installation', href: app('/services/commercial/commercial-hvac-system-installation-near-me/')},
      {label: 'Commercial HVAC System Replacement', href: app('/services/commercial/commercial-hvac-system-replacement-near-me/')},
      {label: 'Emergency & Routine Commercial HVAC Repairs', href: app('/services/commercial/emergency-routine-commercial-hvac-repairs-near-me/')},
      {label: 'Energy-Efficient HVAC Upgrades', href: app('/services/commercial/energy-efficient-hvac-upgrades-near-me/')},
      {label: 'Custom HVAC Maintenance Plan', href: app('/services/commercial/custom-hvac-maintenance-plan-near-me/')},
      {label: 'Ductwork Design & Repair Services', href: app('/services/commercial/ductwork-design-repair-services-near-me/')},
    ],
  },
]

// BRANDS (between Commercial and Services), the same menu as on citysuburbanheating.com/brands: kinds of equipment
// (each opens the brands hub with that filter on) and the six brands with the most published pages, as logo tiles.
// The brand pages are their own app on the same domain, so links are absolute. Logos are this app's own copies.
export type BrandTile = {name: string; href: string; logo: string; width: number; dark?: boolean}
export const brandsMenu: MenuLink & {kinds: MenuLink[]; brands: BrandTile[]; all: MenuLink} = {
  label: 'Brands',
  href: wp('/brands/'),
  kinds: [
    {label: 'Furnaces', href: wp('/brands/#furnace')},
    {label: 'Air conditioners', href: wp('/brands/#air-conditioner')},
    {label: 'Tankless water heaters', href: wp('/brands/#tankless-water-heater')},
    {label: 'Water heaters', href: wp('/brands/#water-heater')},
    {label: 'Thermostats', href: wp('/brands/#thermostat')},
  ],
  // Logo widths give every logo the same visual weight (same rule as the brand pages app).
  brands: [
    {name: 'Rheem', href: wp('/brands/rheem/'), logo: '/services/images/brand-logos/rheem.png', width: 30},
    {name: 'Carrier', href: wp('/brands/carrier/'), logo: '/services/images/brand-logos/carrier.png', width: 61},
    {name: 'Goodman', href: wp('/brands/goodman/'), logo: '/services/images/brand-logos/goodman.png', width: 65},
    {name: 'Lennox', href: wp('/brands/lennox/'), logo: '/services/images/brand-logos/lennox.png', width: 72},
    {name: 'Trane', href: wp('/brands/trane/'), logo: '/services/images/brand-logos/trane.png', width: 73},
    {name: 'Bradford White', href: wp('/brands/bradford-white/'), logo: '/services/images/brand-logos/bradford-white.png', width: 76, dark: true},
  ],
  all: {label: 'All brands →', href: wp('/brands/')},
}

export type ServicesColumn = {heading: string; items: MenuLink[]; all: MenuLink}

// Copied from the live home page "Services" menu (21/10/2026).
export const servicesMenu: MenuLink & {columns: ServicesColumn[]} = {
  label: 'Services',
  href: '/services/',
  columns: [
    {
      heading: 'Other services',
      items: [
        {label: 'Air Duct Cleaning, Repair & Sealing', href: app('/services/indoor-air-quality-ventilation/air-duct-cleaning-repair-near-me/')},
      ],
      all: {label: 'All services →', href: app('/services/')},
    },
    {
      heading: 'Service areas',
      items: [
        {label: 'West Loop', href: wp('/service-area/west-loop/')},
        {label: 'Lincoln Park', href: wp('/service-area/lincoln-park/')},
        {label: 'Wicker Park', href: wp('/service-area/wicker-park/')},
        {label: 'Lakeview', href: wp('/service-area/lakeview/')},
      ],
      all: {label: 'All service areas →', href: wp('/service-areas/')},
    },
  ],
}

export const topBarLinks: MenuLink[] = [
  {label: 'Finance', href: 'https://retailservices.wellsfargo.com/pl/0024376626'},
  {label: 'About Us', href: wp('/about-us/')},
  {label: 'Contact Us', href: wp('/contact-us/')},
]

export const footerServiceLinks: MenuLink[] = [
  {label: 'Heating', href: app('/services/heating/')},
  {label: 'Cooling', href: app('/services/cooling/')},
  {label: 'Air Quality', href: app('/services/air-quality/')},
  {label: 'Commercial', href: app('/services/commercial/')},
]

export const business = {
  phoneDisplay: '(773) 238-3838',
  phoneShort: '773-238-3838',
  phoneHref: 'tel:+17732383838',
  email: 'service@citysuburbanheating.com',
  address: '1225 North Cleaver Street, Chicago, Illinois 60642, United States',
  mapsHref: 'https://maps.app.goo.gl/vAjkqcNb4BBPs41aA',
  reviewsHref: 'https://www.google.com/maps/place/City+%26+Suburban+Heating+%26+Cooling/@41.90408,-87.6634153,17z/data=!4m8!3m7!1s0x880fd302d5248501:0xb1c6abfab8cf849b!8m2!3d41.9042251!4d-87.6635221!9m1!1b1',
  financeHref: 'https://retailservices.wellsfargo.com/pl/0024376626',
  scheduleHref: wp('/contact-us/'),
  logo: wp('/wp-content/uploads/2025/05/city-suburban-transparent-logo.png'),
  googleRating: wp('/wp-content/uploads/2025/05/google-rating-image.png'),
  socials: [
    {label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61576251038690'},
    {label: 'Instagram', href: 'https://www.instagram.com/city_suburban_heating_cooling'},
    {label: 'Yelp', href: 'https://www.yelp.com/biz/city-and-suburban-heating-and-cooling-chicago'},
  ],
} as const
