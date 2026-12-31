import { WhatsAppContext } from '@/lib/whatsapp'

export interface ServiceDetail {
  slug: string
  name: string
  shortLabel: string
  browserTitle: string
  metaDescription: string
  h1: string
  summary: string
  introParagraph: string
  ctaLabel: string
  whatsappContext: WhatsAppContext
  galleryCategory: string
  guideSlug: string
  guideTitle: string
  tamilEquivalentPath?: string
  aariFaqHighlight?: {
    question: string
    answer: string
    modes: {
      id: 'aari_only' | 'aari_with_stitching'
      label: string
      summary: string
      checklist: string[]
    }[]
  }
  parentNote?: {
    title: string
    body: string
  }
  sections: {
    heading: string
    body: string[]
    bullets?: string[]
  }[]
  whatToBring: string[]
  relatedLinks: { label: string; href: string }[]
}

export const SERVICES_LIST: ServiceDetail[] = [
  {
    slug: 'blouse-stitching',
    name: 'Saree Blouse Stitching',
    shortLabel: 'Blouse Stitching',
    browserTitle: 'Saree Blouse Stitching in Coimbatore | Sree Star',
    metaDescription:
      'Planning a cotton or silk saree blouse? Explore necklines, sleeve lengths and fitting choices with Sree Star in Rathinapuri, Coimbatore.',
    h1: 'Saree Blouse Stitching in Coimbatore',
    summary:
      'Daily cotton, office-wear and silk saree blouses stitched around shoulder comfort, neckline coverage and clean fastenings.',
    introParagraph:
      'A reliable saree blouse starts with how it feels across your shoulders and armholes when you sit, reach forward and pin your pallu. At Sree Star in PM Samy Colony, Rathinapuri, we discuss neckline depth, sleeve length, closure preference and lining before cutting your fabric.',
    ctaLabel: 'Ask about blouse stitching',
    whatsappContext: 'service_enquiry',
    galleryCategory: 'Blouse',
    guideSlug: 'saree-blouse-fitting-checklist',
    guideTitle: 'How to Check Your Saree Blouse Fit Before You Leave the Shop',
    sections: [
      {
        heading: 'Everyday Fit, Necklines, Sleeves & Closures',
        body: [
          'Different fabrics behave very differently once worn through a full day. A crisp cotton blouse needs enough ease across the upper back and underarm to stay breathable without gapping, while a silk saree blouse often benefits from cleaner neckline stability so the pallu stays anchored without shifting.',
          'During your consultation, let us know whether you prefer front hooks, back hooks or side openings, your preferred neckline depth and coverage, and whether you want lining inside cotton or semi-silk fabrics.',
        ],
        bullets: [
          'Neckline depth & shoulder width matched to how you drape your pallu',
          'Sleeve length and cuff opening checked when your arm bends',
          'Choice of front-open, back-open or side closures and dori ties',
          'Lining guidance for breathable cotton vs structured silk blouses',
        ],
      },
      {
        heading: 'How to Describe a Fit Issue from an Older Blouse',
        body: [
          'If an older blouse felt uncomfortable, bringing it along makes every next stitch easier to improve. You do not need technical tailoring terms—tell us in plain words where the fabric felt tight or shifted.',
        ],
        bullets: [
          'Does the shoulder slip outward when you move your arms?',
          'Does the front or back neckline gape when you bend forward?',
          'Do the sleeves pinch around the bicep or leave red marks under the arm?',
          'Does the waist band ride up above the saree petticoat?',
        ],
      },
    ],
    whatToBring: [
      'Your saree and blouse piece (or running fabric)',
      'A well-fitting blouse you already like—or one whose fit you want corrected',
      'Any neckline or sleeve reference photo saved on your phone',
      'The date you need the blouse ready, if it is for a function',
    ],
    relatedLinks: [
      { label: 'Grand Designer Blouses', href: '/services/grand-blouse-designs/' },
      { label: 'Bridal & Wedding Blouses', href: '/services/bridal-blouse-stitching/' },
      { label: 'Read: Saree Blouse Fitting Checklist', href: '/journal/saree-blouse-fitting-checklist/' },
    ],
  },
  {
    slug: 'grand-blouse-designs',
    name: 'Grand Designer Blouses',
    shortLabel: 'Grand Blouses',
    browserTitle: 'Grand Designer Blouses in Coimbatore | Sree Star',
    metaDescription:
      'Explore grand blouse ideas for silk sarees and special functions. Compare statement sleeves, ornate backs and neckline details with Sree Star.',
    h1: 'Grand Designer Blouses in Coimbatore',
    summary:
      'Statement sleeves, detailed backs and border-coordinated necklines tailored for festivals, family functions and evening receptions.',
    introParagraph:
      'When choosing a grand blouse for a pattu or reception saree, where the detail sits matters just as much as the work itself. Before deciding between worked sleeves, an ornate back or an embroidered neckline, check how your saree drape and pallu frame each area.',
    ctaLabel: 'Discuss a grand blouse design',
    whatsappContext: 'service_enquiry',
    galleryCategory: 'Grand Blouse',
    guideSlug: 'grand-blouse-designs-pattu-sarees',
    guideTitle: 'Grand Blouse Designs for Pattu Sarees: Sleeves, Back or Neckline?',
    sections: [
      {
        heading: 'Matching Detail Placement to Your Saree Drape',
        body: [
          'A wide pleated pallu often hides most of the front neckline and one shoulder, while leaving your sleeve cuffs and the upper back visible. Repeating a motif from your saree border along the elbow sleeve or back frame creates balance without crowding the saree.',
        ],
        bullets: [
          'Festivals & temple functions: elbow sleeves echoing the saree zari border with a neat U- or pot-back frame',
          'Family functions: statement sleeves on plain-body silk sarees so the blouse carries visual contrast',
          'Receptions: balanced back cutwork or textured borders paired with understated jewellery',
        ],
      },
      {
        heading: 'Technique Questions & Aari Options',
        body: [
          'If you already know the areas you want highlighted and want to explore Aari stitches, bead lines or motif density in detail, check our Aari work page before finalising your layout.',
        ],
      },
    ],
    whatToBring: [
      'The saree (or clear photos of the saree body, border and pallu)',
      'Saved sleeve or back-neck ideas you want to compare',
      'Details of heavy necklaces or bangles if you want cuffs and necklines balanced around them',
    ],
    relatedLinks: [
      { label: 'Explore Aari Work Options', href: '/services/aari-work/' },
      { label: 'Bridal & Wedding Blouses', href: '/services/bridal-blouse-stitching/' },
      { label: 'Read: Grand Blouse Designs for Pattu Sarees', href: '/journal/grand-blouse-designs-pattu-sarees/' },
    ],
  },
  {
    slug: 'bridal-blouse-stitching',
    name: 'Bridal and Wedding Blouses',
    shortLabel: 'Bridal Blouses',
    browserTitle: 'Bridal Blouse Stitching in Coimbatore | Sree Star',
    metaDescription:
      'Planning a muhurtham, engagement or reception blouse? Discuss your saree, jewellery, embroidery and wedding date with Sree Star in Rathinapuri.',
    h1: 'Bridal and Wedding Blouse Stitching in Coimbatore',
    summary:
      'Muhurtham, engagement and reception blouses coordinated around your wedding schedule, saree drape, jewellery line and ceremony comfort.',
    introParagraph:
      'A wedding blouse is worn through long rituals, garlands, photography and seated ceremonies. At Sree Star in Rathinapuri, we plan bridal blouses around your ceremony date, saree border, necklace drop and fitting checks—never rushing critical comfort details.',
    ctaLabel: 'Check my wedding date',
    whatsappContext: 'bridal',
    galleryCategory: 'Bridal',
    guideSlug: 'muhurtham-blouse-kanjivaram-saree',
    guideTitle: 'How to Plan a Muhurtham Blouse for a Kanjivaram Saree',
    tamilEquivalentPath: '/ta/services/bridal-blouse-stitching/',
    sections: [
      {
        heading: 'Planning Around Saree Drape, Necklace Line & Ceremony Comfort',
        body: [
          'Two things decide how a bridal blouse photographs and feels: where your necklace sits against the neckline, and whether the embroidery inside the armhole or cuff stays smooth against your skin through hours of rituals.',
          'Bring a photo of your necklace or mention whether you are wearing a choker, long haram or layered sets so neckline embroidery is placed where it complements—not fights—your jewellery.',
        ],
        bullets: [
          'Coordinating neckline shape with choker vs long haram jewellery lines',
          'Checking underarm and inner-sleeve smoothness before final stitching',
          'Planning fitting trial questions around your wedding week schedule',
        ],
      },
      {
        heading: 'Bridal Blouse Stitching vs Ordering Embroidery Alone',
        body: [
          'A complete bridal blouse enquiry covers both the embroidery layout and full pattern cutting, lining, stitching and fit check on your schedule. If you only need Aari work on a blouse piece to be stitched elsewhere, please enquire under Aari work alone so placement markings are handled properly.',
          'Every wedding date enquiry is checked individually for availability before confirming.',
        ],
      },
    ],
    whatToBring: [
      'Your wedding, engagement or reception saree and blouse piece',
      'Photos of the jewellery (especially neckpieces) you plan to wear',
      'Your wedding and ceremony dates so availability can be checked',
      'A well-fitting reference blouse if you have one',
    ],
    relatedLinks: [
      { label: 'Read: Muhurtham Blouse Planning Guide', href: '/journal/muhurtham-blouse-kanjivaram-saree/' },
      { label: 'Aari Work (Alone or Stitched)', href: '/services/aari-work/' },
      { label: 'View Bridal Gallery', href: '/gallery/' },
    ],
  },
  {
    slug: 'aari-work',
    name: 'Aari Work (Including Work Alone)',
    shortLabel: 'Aari Work',
    browserTitle: 'Aari Work in Coimbatore | Blouse Embroidery | Sree Star',
    metaDescription:
      'Need Aari work alone or with blouse stitching? Share your fabric, preferred motif and event date with Sree Star in Rathinapuri for an estimate.',
    h1: 'Aari Work in Coimbatore — Work Alone or With Stitching',
    summary:
      'Enquire about Aari work alone on your blouse piece or Aari work combined with full custom blouse stitching.',
    introParagraph:
      'Whether you only need Aari needlework on a blouse piece or want both Aari embroidery and tailored stitching together, share your fabric status, placement preference and function date so we can check feasibility and guide your estimate.',
    ctaLabel: 'Request an Aari estimate',
    whatsappContext: 'aari_only',
    galleryCategory: 'Aari',
    guideSlug: 'aari-work-blouse-cost',
    guideTitle: 'What Decides the Cost of Aari Work on a Blouse?',
    tamilEquivalentPath: '/ta/services/aari-work/',
    aariFaqHighlight: {
      question: 'Can I get just the Aari work done?',
      answer:
        'Yes, you can enquire about Aari work alone. Tell us whether the blouse piece is uncut, already cut or stitched so we can check the design and placement.',
      modes: [
        {
          id: 'aari_only',
          label: 'Aari work only',
          summary:
            'For customers who want Aari needlework on their blouse piece and plan to handle stitching separately (or already have a stitched garment to check).',
          checklist: [
            'Specify whether your blouse piece is uncut, already cut or already stitched',
            'If another tailor will stitch it, confirm who will mark the neck and sleeve pattern lines before Aari frame stretching',
            'Note that not every pre-stitched or delicate garment can be framed safely—we check the fabric first',
          ],
        },
        {
          id: 'aari_with_stitching',
          label: 'Aari work with stitching',
          summary:
            'For customers who want Sree Star to draft the measurements, place the Aari layout to match the exact cut, and stitch the finished blouse.',
          checklist: [
            'Neckline, armhole and sleeve cuffs are marked directly from your measurements',
            'Embroidery and stitching components can be discussed transparently together',
            'Ready-to-wear fit is checked without mismatching pattern margins',
          ],
        },
      ],
    },
    sections: [
      {
        heading: 'What Shapes an Aari Work Estimate',
        body: [
          'Two blouses using a similar motif can require very different hours of work depending on how much area is covered and how tightly the stitches, beads or threads are packed.',
          'Before quoting, we check placement (neckline only, sleeves only, back + sleeves, or full bridal layout), motif density, material choices and whether the blouse piece is uncut, pre-cut or stitched.',
        ],
        bullets: [
          'Placement & area: narrow neckline line vs elbow sleeve motifs vs full bridal sleeves & back',
          'Motif density & repeats across cuffs and neckline curves',
          'Materials & thread matching to your saree border',
          'Pattern marking responsibility if another tailor is stitching after Aari work',
        ],
      },
    ],
    whatToBring: [
      'Your blouse piece (let us know if it is uncut, cut or already stitched)',
      'Your saree or a clear photo of the saree color and border',
      'Where you want the work (neck, sleeves, back or all three)',
      'Your function date for planning',
    ],
    relatedLinks: [
      { label: 'Read: What Decides the Cost of Aari Work?', href: '/journal/aari-work-blouse-cost/' },
      { label: 'Custom Embroidery Overview', href: '/services/embroidery/' },
      { label: 'View Aari Work Photos', href: '/gallery/' },
    ],
  },
  {
    slug: 'embroidery',
    name: 'Custom Embroidery',
    shortLabel: 'Embroidery',
    browserTitle: 'Custom Embroidery for Women’s Outfits in Coimbatore | Sree Star',
    metaDescription:
      'Explore embroidery placement for blouses, chudi necklines and lehengas. Ask Sree Star which designs suit your fabric and occasion.',
    h1: 'Custom Embroidery for Women’s Outfits in Coimbatore',
    summary:
      'Guidance on motif placement, scale, thread contrast and fabric suitability across blouses, chudi necklines and lehengas.',
    introParagraph:
      'If you know the visual mood you want—subtle floral hints, crisp contrast borders or standout sleeves—but have not decided on the technique or placement yet, we help match the embroidery scale and positioning to your fabric weight and outfit drape.',
    ctaLabel: 'Ask about embroidery for my fabric',
    whatsappContext: 'service_enquiry',
    galleryCategory: 'Embroidery',
    guideSlug: 'embroidery-placement-neckline-sleeves-border',
    guideTitle: 'Where Should Embroidery Go? A Guide to Necklines, Sleeves and Borders',
    sections: [
      {
        heading: 'Choosing Placement, Scale & Thread Contrast',
        body: [
          'Embroidery only shines where your outfit leaves it visible. On a saree or chudi set with a dupatta, a central chest motif can disappear behind the drape, whereas a neat neckline edge, sleeve cuff or skirt border stays clearly visible when you move.',
          'We check your fabric weave and weight first so threads and embellishments stay balanced without weighing down lighter cottons or pulling delicate edges.',
        ],
        bullets: [
          'Blouses: sleeves, neckline frames and back motifs matched to saree pallu coverage',
          'Chudi necklines: clean front yokes, border frames and subtle cuff repeats',
          'Lehengas: blouse borders and skirt hem accents balanced around flare volume',
        ],
      },
      {
        heading: 'Looking Specifically for Aari Needlework?',
        body: [
          'If you are specifically seeking Aari work—either combined with stitching or Aari work alone on a blouse piece—visit our dedicated Aari Work page for placement and fabric-state details.',
        ],
      },
    ],
    whatToBring: [
      'Your fabric (blouse piece, chudi material or lehenga fabric)',
      'Your dupatta or saree so we can check where the drape sits',
      'Any motif ideas saved on your phone',
    ],
    relatedLinks: [
      { label: 'Go to Aari Work (Alone or Stitched)', href: '/services/aari-work/' },
      { label: 'Read: Embroidery Placement Guide', href: '/journal/embroidery-placement-neckline-sleeves-border/' },
      { label: 'Browse Embroidery Examples', href: '/gallery/' },
    ],
  },
  {
    slug: 'lehenga-stitching',
    name: 'Lehenga Stitching',
    shortLabel: 'Lehenga Stitching',
    browserTitle: 'Lehenga Stitching for Women and Girls in Coimbatore | Sree Star',
    metaDescription:
      'Plan a custom lehenga with Sree Star in Rathinapuri. Discuss skirt flare, waist fit, blouse style, dupatta drape and the date of your function.',
    h1: 'Lehenga Stitching for Women and Girls in Coimbatore',
    summary:
      'Custom skirts, cholis and dupatta styling for women and girls—focused on skirt length, flare balance, waist ease and secure fastenings.',
    introParagraph:
      'A lehenga needs to feel effortless when walking, climbing steps and sitting through long family functions. At Sree Star in Rathinapuri, we discuss skirt length with your planned footwear, waistband comfort, lining, choli fit and dupatta pinning for both women and girls.',
    ctaLabel: 'Plan my lehenga fitting',
    whatsappContext: 'service_enquiry',
    galleryCategory: 'Lehenga',
    guideSlug: 'lehenga-fitting-checklist',
    guideTitle: 'What to Bring to a Lehenga Fitting and How to Check the Length',
    parentNote: {
      title: 'Note for Parents & Guardians Enquiring for Girls',
      body: 'When stitching a lehenga for a daughter or younger family member, comfort comes first: smooth inner lining, breathable waistbands, secure fastenings that stay put while playing or walking, and length that clears shoes safely without tripping. Please share only parent or guardian contact details when making an enquiry.',
    },
    sections: [
      {
        heading: 'Skirt Length, Flare, Choli & Dupatta Details',
        body: [
          'Every fabric drapes into a different flare. Before cutting, we check whether you are bringing unstitched yardage or a semi-stitched skirt panel—not every pre-bordered or semi-stitched piece allows the same hem adjustments, so we confirm feasibility before promising any work.',
        ],
        bullets: [
          'Skirt hem length measured with the heels or flats you intend to wear',
          'Waistband comfort checked both standing and seated',
          'Choli neckline, armhole ease and back closure balance',
          'Dupatta pinning plan so skirt and blouse details remain balanced',
        ],
      },
    ],
    whatToBring: [
      'Your lehenga fabric or semi-stitched skirt, blouse fabric and dupatta',
      'The heels or flat footwear you plan to wear at the function',
      'The date of the celebration',
    ],
    relatedLinks: [
      { label: 'Read: Lehenga Fitting & Length Checklist', href: '/journal/lehenga-fitting-checklist/' },
      { label: 'Custom Embroidery Options', href: '/services/embroidery/' },
      { label: 'View Lehenga & Frock Photos', href: '/gallery/' },
    ],
  },
  {
    slug: 'chudidar-stitching',
    name: 'Chudi and Chudidar Stitching',
    shortLabel: 'Chudi & Chudidar',
    browserTitle: 'Chudi and Churidar Stitching in Coimbatore | Sree Star',
    metaDescription:
      'Choose a neckline, sleeves and fit for a daily-wear or festive chudi. Discuss your fabric and style with Sree Star in Rathinapuri.',
    h1: 'Chudi and Churidar Stitching in Coimbatore',
    summary:
      'Daily-wear cotton and festive chudi sets tailored for shoulder movement, clean necklines, comfortable side slits and seated ease.',
    introParagraph:
      'A good daily-wear or festive chudi set should feel comfortable from morning errands to evening gatherings. We discuss the top cut, bottom style (chudidar gathers vs straight trousers), dupatta coordination, lining and necklines tailored to your material.',
    ctaLabel: 'Ask about chudi stitching',
    whatsappContext: 'service_enquiry',
    galleryCategory: 'Chudi',
    guideSlug: 'cotton-chudi-neck-designs',
    guideTitle: 'Cotton Chudi Neck Designs for Everyday Wear: Round, Square or V?',
    sections: [
      {
        heading: 'Top, Bottom & Dupatta Fit Details',
        body: [
          'A straight-cut top and a fitted chudidar bottom work together as one silhouette. During your visit, we clarify how much ease you like around the waist and hips while sitting, where the side slits should start, and whether the fabric needs cotton lining.',
          'For everyday cotton sets, framing a printed border or keeping a modest front neck depth makes the outfit easy to wear with or without pinning the dupatta.',
        ],
        bullets: [
          'Shoulder width and sleeve armhole ease for full arm movement',
          'Neckline coverage (round, square, V or framed border) matched to your dupatta',
          'Side-slit height and hip comfort when seated',
          'Distinction between gathered chudidar bottoms and straight-cut pants',
        ],
      },
    ],
    whatToBring: [
      'Your chudi top, bottom and dupatta fabric set',
      'A comfortable sample chudi top if you like its existing fit',
      'Any neckline pattern idea saved on your phone',
    ],
    relatedLinks: [
      { label: 'Read: Cotton Chudi Neck Designs Guide', href: '/journal/cotton-chudi-neck-designs/' },
      { label: 'Explore Chudi Neck Embroidery', href: '/services/embroidery/' },
      { label: 'Visit & Contact Sree Star', href: '/contact/' },
    ],
  },
]

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug)
}
