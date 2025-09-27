// Product data for Baremas Oil
import oilsCategoryImage from "@/assets/premium-oils-category.jpg";
import snacksCategoryImage from "@/assets/gujarati-snacks-category.jpg";
import groundnutOilImage from "@/assets/groundnut-oil-product.jpg";
import whiteSesameOilImage from "@/assets/white_sesame_oil.png";
import blackSesameOilImage from "@/assets/black-sesame-oil.jpg";
import khakhraImage from "@/assets/khakhra.jpg";
import theplaImage from "@/assets/Thepla.jpg";
import blogImage from "@/assets/blog.jpg";

export const categories = [
  {
    id: 1,
    name: "Premium Oils",
    slug: "oils",
    description: "Cold-pressed, pure oils with authentic taste and aroma",
    image: oilsCategoryImage,
    subcategories: [
      {
        id: 11,
        name: "Groundnut Oil",
        slug: "groundnut-oil",
        parentId: 1,
      },
      {
        id: 12,
        name: "Sesame Oil",
        slug: "sesame-oil",
        parentId: 1,
      },
    ],
  },
  {
    id: 2,
    name: "Gujarati Snacks",
    slug: "snacks",
    description:
      "Traditional Gujarati savory snacks made with premium ingredients",
    image: snacksCategoryImage,
    subcategories: [
      {
        id: 21,
        name: "Namkeen",
        slug: "namkeen",
        parentId: 2,
      },
      {
        id: 22,
        name: "Farsan",
        slug: "farsan",
        parentId: 2,
      },
    ],
  },
];

export const products = [
  // Groundnut Oil Products
  {
    id: 1,
    name: "Premium Groundnut Oil",
    slug: "premium-groundnut-oil",
    categoryId: 11,
    category: "Groundnut Oil",
    price: "₹180/L",
    exportPrice: "$2.2/L",
    description:
      "Cold-pressed groundnut oil with rich aroma and authentic taste. Perfect for traditional cooking and deep frying.",
    features: [
      "100% Pure & Natural",
      "Cold Pressed Technology",
      "Rich in Vitamin E",
      "High Smoke Point",
      "Export Quality",
    ],
    images: [groundnutOilImage, groundnutOilImage, groundnutOilImage],
    packaging: ["500ml", "1L", "5L", "15L"],
    certifications: ["FSSAI", "ISO 22000", "HACCP"],
    exportInfo: {
      countries: ["UAE", "USA", "Canada", "UK", "Australia"],
      packingSizes: ["1L", "5L", "20L Containers"],
      shelfLife: "12 months",
    },
  },
  {
    id: 2,
    name: "Organic Groundnut Oil",
    slug: "organic-groundnut-oil",
    categoryId: 11,
    category: "Groundnut Oil",
    price: "₹220/L",
    exportPrice: "$2.8/L",
    description:
      "Certified organic groundnut oil made from organically grown peanuts without any chemicals or pesticides.",
    features: [
      "Certified Organic",
      "Pesticide Free",
      "Traditional Processing",
      "Premium Quality",
      "Health Conscious Choice",
    ],
    images: [groundnutOilImage, groundnutOilImage],
    packaging: ["500ml", "1L", "5L"],
    certifications: ["Organic Certified", "FSSAI", "ISO 22000"],
    exportInfo: {
      countries: ["Germany", "France", "Netherlands", "USA"],
      packingSizes: ["1L", "5L"],
      shelfLife: "12 months",
    },
  },
  // Sesame Oil Products
  {
    id: 3,
    name: "White Sesame Oil",
    slug: "white-sesame-oil",
    categoryId: 12,
    category: "Sesame Oil",
    price: "₹350/L",
    exportPrice: "$4.2/L",
    description:
      "Pure white sesame oil with delicate flavor, perfect for cooking and therapeutic use.",
    features: [
      "Pure White Sesame",
      "Cold Pressed",
      "Light Flavor",
      "Multipurpose Use",
      "Premium Grade",
    ],
    images: [whiteSesameOilImage, whiteSesameOilImage],
    packaging: ["200ml", "500ml", "1L"],
    certifications: ["FSSAI", "Export Quality"],
    exportInfo: {
      countries: ["Japan", "South Korea", "USA", "UK"],
      packingSizes: ["500ml", "1L"],
      shelfLife: "18 months",
    },
  },
  {
    id: 4,
    name: "Black Sesame Oil",
    slug: "black-sesame-oil",
    categoryId: 12,
    category: "Sesame Oil",
    price: "₹450/L",
    exportPrice: "$5.5/L",
    description:
      "Rich black sesame oil with intense flavor and aroma, ideal for traditional cooking and Ayurvedic use.",
    features: [
      "Pure Black Sesame",
      "Intense Flavor",
      "Ayurvedic Properties",
      "Traditional Method",
      "Premium Quality",
    ],
    images: [blackSesameOilImage, blackSesameOilImage],
    packaging: ["200ml", "500ml", "1L"],
    certifications: ["FSSAI", "Ayurvedic Grade"],
    exportInfo: {
      countries: ["Japan", "China", "Singapore", "USA"],
      packingSizes: ["500ml", "1L"],
      shelfLife: "18 months",
    },
  },
  // Gujarati Snacks
  {
    id: 5,
    name: "Khakhra Variety Pack",
    slug: "khakhra-variety-pack",
    categoryId: 21,
    category: "Namkeen",
    price: "₹120/pack",
    exportPrice: "$1.5/pack",
    description:
      "Crispy traditional Gujarati khakhra in multiple flavors - Plain, Methi, Jeera, and Masala.",
    features: [
      "4 Different Flavors",
      "Crispy & Fresh",
      "Traditional Recipe",
      "Long Shelf Life",
      "Ready to Eat",
    ],
    images: [khakhraImage, khakhraImage],
    packaging: ["400g Pack", "800g Family Pack"],
    certifications: ["FSSAI", "ISO 22000"],
    exportInfo: {
      countries: ["USA", "Canada", "UK", "UAE", "Australia"],
      packingSizes: ["400g", "800g"],
      shelfLife: "6 months",
    },
  },
  {
    id: 6,
    name: "Gujarati Thepla",
    slug: "gujarati-thepla",
    categoryId: 21,
    category: "Namkeen",
    price: "₹150/pack",
    exportPrice: "$1.8/pack",
    description:
      "Authentic Gujarati thepla made with methi leaves and traditional spices, perfect for travel and quick meals.",
    features: [
      "Fresh Methi Leaves",
      "Traditional Spices",
      "Travel Friendly",
      "Homestyle Taste",
      "Nutritious",
    ],
    images: [theplaImage],
    packaging: ["300g Pack", "600g Pack"],
    certifications: ["FSSAI"],
    exportInfo: {
      countries: ["USA", "UK", "Canada", "Australia"],
      packingSizes: ["300g", "600g"],
      shelfLife: "45 days",
    },
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Rajesh Patel",
    location: "Mumbai, India",
    rating: 5,
    text: "Best quality groundnut oil I've ever used. The aroma and taste are exceptional. Been using Baremas Oil for over 3 years now.",
    product: "Premium Groundnut Oil",
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "London, UK",
    rating: 5,
    text: "Amazing sesame oil quality! We import regularly for our restaurant chain. Consistent quality and great packaging.",
    product: "White Sesame Oil",
  },
  {
    id: 3,
    name: "Priya Sharma",
    location: "Delhi, India",
    rating: 5,
    text: "The khakhra variety pack is fantastic. Tastes just like homemade. My family loves all the flavors.",
    product: "Khakhra Variety Pack",
  },
  {
    id: 4,
    name: "David Chen",
    location: "Toronto, Canada",
    rating: 5,
    text: "Excellent export service and product quality. Baremas Oil has been our trusted supplier for authentic Indian products.",
    product: "Multiple Products",
  },
];

// Blog posts data
export const blogPosts = [
  {
    id: 1,
    title: "The Health Benefits of Cold-Pressed Groundnut Oil",
    slug: "health-benefits-cold-pressed-groundnut-oil",
    excerpt:
      "Discover why cold-pressed groundnut oil is considered one of the healthiest cooking oils and how it can benefit your overall health.",
    content: `Cold-pressed groundnut oil, also known as cold-pressed peanut oil, is extracted without heat or chemicals, preserving its natural nutrients and flavor. This traditional extraction method ensures that the oil retains its beneficial properties.

**Key Health Benefits:**

1. **Rich in Monounsaturated Fats**: Cold-pressed groundnut oil contains high levels of monounsaturated fats, which help reduce bad cholesterol and support heart health.

2. **Vitamin E Powerhouse**: This oil is an excellent source of vitamin E, a powerful antioxidant that protects cells from damage and supports immune function.

3. **High Smoke Point**: With a smoke point of around 450°F, it's perfect for high-temperature cooking without breaking down into harmful compounds.

4. **Anti-inflammatory Properties**: The presence of resveratrol and other antioxidants helps reduce inflammation in the body.

5. **Heart Health**: Regular consumption may help reduce the risk of heart disease when used as part of a balanced diet.

**Best Uses:**
- Deep frying and sautéing
- Salad dressings
- Traditional Indian cooking
- Baking and roasting

Always choose cold-pressed, unrefined groundnut oil from trusted sources to ensure maximum health benefits.`,
    author: "Dr. Priya Sharma",
    publishedDate: "2024-01-15",
    category: "Health",
    tags: ["groundnut oil", "health benefits", "cold-pressed", "heart health"],
    image: blogImage,
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Sesame Oil: The Ancient Superfood Oil for Modern Health",
    slug: "sesame-oil-ancient-superfood-modern-health",
    excerpt:
      "Learn about the incredible health properties of sesame oil that have been recognized for thousands of years in traditional medicine.",
    content: `Sesame oil has been revered for over 5,000 years as a healing oil in Ayurvedic medicine. This golden liquid is packed with nutrients that offer remarkable health benefits.

**Nutritional Profile:**
- Rich in polyunsaturated and monounsaturated fats
- Contains sesamin and sesamolin (powerful lignans)
- High in vitamin E and vitamin K
- Good source of magnesium, copper, and calcium

**Health Benefits:**

1. **Blood Pressure Regulation**: Studies show sesame oil can help lower blood pressure naturally.

2. **Diabetes Management**: The magnesium content helps regulate blood sugar levels.

3. **Bone Health**: Rich in zinc, calcium, and magnesium for strong bones.

4. **Skin and Hair Health**: Excellent moisturizer with anti-aging properties.

5. **Heart Protection**: The sesamol content provides cardioprotective benefits.

6. **Anti-inflammatory**: Reduces inflammation markers in the body.

**Traditional Uses:**
- Oil pulling for oral health
- Massage therapy
- Ayurvedic treatments
- Cooking and seasoning

**Modern Applications:**
- Stir-frying and sautéing
- Salad dressings
- Marinades
- Cosmetic applications

Choose high-quality, cold-pressed sesame oil for maximum therapeutic benefits.`,
    author: "Dr. Rajesh Patel",
    publishedDate: "2024-01-20",
    category: "Wellness",
    tags: ["sesame oil", "ayurveda", "superfood", "traditional medicine"],
    image: blogImage,
    readTime: "6 min read",
  },
  {
    id: 3,
    title: "Cooking Oils and Heart Health: Making the Right Choice",
    slug: "cooking-oils-heart-health-right-choice",
    excerpt:
      "A comprehensive guide to choosing the right cooking oils for optimal heart health and understanding their impact on cardiovascular wellness.",
    content: `Heart disease remains a leading cause of death worldwide, and dietary choices, particularly the type of cooking oil we use, play a crucial role in cardiovascular health.

**Understanding Fats:**

**Saturated Fats**: Should be limited but not completely avoided
**Monounsaturated Fats**: Heart-healthy fats that reduce bad cholesterol
**Polyunsaturated Fats**: Essential fats including omega-3 and omega-6
**Trans Fats**: Should be completely avoided

**Best Oils for Heart Health:**

1. **Cold-Pressed Groundnut Oil**
   - High in monounsaturated fats (46%)
   - Contains resveratrol
   - High smoke point for cooking

2. **Sesame Oil**
   - Balanced omega-6 to omega-3 ratio
   - Contains lignans for heart protection
   - Anti-inflammatory properties

3. **Olive Oil**
   - Rich in oleic acid
   - High antioxidant content
   - Mediterranean diet staple

**Oils to Limit:**
- Highly processed vegetable oils
- Oils high in trans fats
- Reused frying oils

**Cooking Tips for Heart Health:**
- Use different oils for different cooking methods
- Store oils properly to prevent oxidation
- Don't overheat oils beyond their smoke point
- Rotate between different healthy oils

**The Bottom Line:**
Choose cold-pressed, unrefined oils from reputable sources. Variety is key – using different oils provides a broader spectrum of nutrients and benefits.

Remember: The quality of oil matters as much as the type. Always opt for fresh, properly stored oils from trusted manufacturers.`,
    author: "Dr. Anita Desai",
    publishedDate: "2024-02-01",
    category: "Nutrition",
    tags: ["heart health", "cooking oils", "nutrition", "cardiovascular"],
    image: blogImage,
    readTime: "8 min read",
  },
  {
    id: 4,
    title: "The Traditional Oil Extraction Methods vs Modern Technology",
    slug: "traditional-oil-extraction-vs-modern-technology",
    excerpt:
      "Explore the differences between traditional oil extraction methods and modern technology, and understand which produces healthier oils.",
    content: `Oil extraction methods have evolved significantly over centuries, but the age-old question remains: which method produces the healthiest, most nutritious oil?

**Traditional Methods:**

**1. Wood/Stone Pressing (Ghani Method)**
- Uses wooden or stone mills
- Operates at room temperature
- Preserves natural nutrients
- Produces less quantity but higher quality
- No chemicals involved

**2. Bullock-Driven Mills**
- Slow extraction process
- Maintains oil temperature below 40°C
- Preserves natural flavor and aroma
- Traditional method still used in rural areas

**Modern Methods:**

**1. Cold Pressing**
- Mechanical extraction without heat
- Temperature controlled below 49°C
- Preserves nutrients and antioxidants
- Higher yield than traditional methods
- No chemical solvents

**2. Expeller Pressing**
- Uses mechanical pressure and heat
- Higher temperatures (60-99°C)
- Faster processing
- Good yield but some nutrient loss

**3. Solvent Extraction**
- Uses chemical solvents (hexane)
- High yield and efficiency
- Requires refining process
- May leave chemical residues

**Comparison:**

**Nutrient Retention:**
Traditional > Cold Pressing > Expeller > Solvent

**Flavor and Aroma:**
Traditional > Cold Pressing > Expeller > Solvent

**Yield Efficiency:**
Solvent > Expeller > Cold Pressing > Traditional

**Cost Effectiveness:**
Solvent > Expeller > Cold Pressing > Traditional

**Health Impact:**
Traditional = Cold Pressing > Expeller > Solvent

**Our Recommendation:**
For optimal health benefits, choose oils extracted through traditional methods or modern cold-pressing techniques. While they may cost more, the superior nutrition and purity make them worthwhile investments in your health.

**What to Look For:**
- "Cold-pressed" or "Traditional extraction" labels
- Minimal processing claims
- No chemical extraction
- Proper packaging to prevent oxidation`,
    author: "Engineer Amit Joshi",
    publishedDate: "2024-02-10",
    category: "Technology",
    tags: [
      "oil extraction",
      "traditional methods",
      "cold pressing",
      "technology",
    ],
    image: blogImage,
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Antioxidants in Cooking Oils: Nature's Defense System",
    slug: "antioxidants-cooking-oils-defense-system",
    excerpt:
      "Understand the role of antioxidants in cooking oils and how they protect your health from oxidative stress and inflammation.",
    content: `Antioxidants are compounds that protect our bodies from harmful free radicals. Cooking oils rich in antioxidants not only stay fresh longer but also provide significant health benefits.

**What Are Antioxidants?**
Antioxidants are molecules that neutralize free radicals – unstable atoms that can damage cells and contribute to aging and diseases like cancer, heart disease, and Alzheimer's.

**Key Antioxidants in Cooking Oils:**

**1. Vitamin E (Tocopherols)**
- Most common oil antioxidant
- Protects cell membranes
- Prevents oil rancidity
- Found in: Groundnut oil, sesame oil, sunflower oil

**2. Vitamin K**
- Important for blood clotting and bone health
- Found in: Sesame oil, olive oil

**3. Sesamol and Sesamin (Sesame Oil)**
- Unique to sesame oil
- Powerful anti-inflammatory effects
- Liver protective properties

**4. Resveratrol (Groundnut Oil)**
- Same compound found in red wine
- Heart protective
- Anti-aging properties

**5. Lignans**
- Plant compounds with antioxidant properties
- Hormone balancing effects
- Found in sesame and flax oils

**Health Benefits:**

**Cardiovascular Protection:**
- Reduces LDL oxidation
- Improves arterial health
- Lowers inflammation markers

**Cancer Prevention:**
- Neutralizes carcinogenic free radicals
- Supports cellular repair mechanisms
- Enhances immune function

**Brain Health:**
- Protects neurons from oxidative damage
- May reduce Alzheimer's risk
- Supports cognitive function

**Skin Health:**
- Prevents premature aging
- Protects from UV damage
- Maintains skin elasticity

**How to Maximize Antioxidant Benefits:**

1. **Choose Cold-Pressed Oils**: Heat destroys antioxidants
2. **Store Properly**: Dark, cool places prevent oxidation
3. **Use Fresh Oils**: Antioxidants degrade over time
4. **Don't Overheat**: High temperatures destroy beneficial compounds
5. **Buy Small Quantities**: Use within 6 months of opening

**Antioxidant Content Comparison:**
- Sesame Oil: Very High
- Cold-Pressed Groundnut Oil: High
- Extra Virgin Olive Oil: High
- Refined Oils: Low to Moderate

**The Bottom Line:**
Choosing antioxidant-rich oils is an investment in long-term health. These oils not only enhance flavor but also provide protection against chronic diseases and aging.

Look for oils that are cold-pressed, unrefined, and from reputable sources to ensure maximum antioxidant content.`,
    author: "Dr. Meera Kulkarni",
    publishedDate: "2024-02-18",
    category: "Health",
    tags: ["antioxidants", "free radicals", "health benefits", "nutrition"],
    image: blogImage,
    readTime: "6 min read",
  },
];

export const companyInfo = {
  name: "Baremas Oil",
  tagline: "Pure Taste, Premium Quality",
  description:
    "Leading manufacturer and exporter of premium groundnut oil, sesame oil, and authentic Gujarati snacks with over 20 years of experience in the food industry.",
  founded: "2003",
  location: "Gujarat, India",
  certifications: ["FSSAI", "ISO 22000", "HACCP", "Export License"],
  exportCountries: 15,
  products: "40+ SKUs",
  contact: {
    phone: "+91-9876543210",
    email: "info@baremasoil.com",
    address: "Industrial Area, Ahmedabad, Gujarat 380001, India",
    workingHours: "Mon-Sat: 9:00 AM - 6:00 PM",
  },
  social: {
    facebook: "https://facebook.com/baremasoil",
    instagram: "https://instagram.com/baremasoil",
    linkedin: "https://linkedin.com/company/baremasoil",
    whatsapp: "+919876543210",
  },
};
