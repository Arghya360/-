export interface Blog {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "The Magic of Sundarbans Honey",
    excerpt: "Sundarbans honey is not just food—it's a gift from nature. Collected from the dense mangrove forests...",
    content: `Sundarbans honey is not just food—it's a gift from nature. Collected from the dense mangrove forests of the Sundarbans, this honey carries a unique flavor and powerful health benefits.

Unlike commercial honey, Sundarbans honey is wild-harvested by traditional honey collectors known as Mouals. They risk their lives to gather this liquid gold from deep forests where bees feed on diverse medicinal plants.

This honey is rich in antioxidants, antibacterial properties, and natural enzymes. It supports immunity, improves digestion, and boosts energy levels naturally.

At Madhu Prangan, we ensure that every drop of honey remains raw, pure, and unprocessed—just the way nature intended.`,
    image: "/src/assets/blog/1_LkUQkhnqQLyVtNTQ9tHvRw.jpg",
    author: "Madhu Prangan",
    date: "2024-01-15",
    category: "Health Benefits",
    readTime: "5 min",
  },
  {
    id: 2,
    title: "Why Sundarbans Honey is Different from Regular Honey",
    excerpt: "Not all honey is the same. Sundarbans honey stands out due to its origin and purity...",
    content: `Not all honey is the same. Sundarbans honey stands out due to its origin and purity.

Regular honey often comes from farmed bees and may be processed or mixed with sugar syrup. In contrast, Sundarbans honey is collected from wild bees in untouched forests.

The bees gather nectar from mangrove flowers, giving the honey a distinct taste, aroma, and medicinal value.

Its darker color and thicker texture indicate its richness in nutrients. This makes it far superior to ordinary store-bought honey.

Choosing Sundarbans honey means choosing authenticity, health, and nature.`,
    image: "/src/assets/blog/2692_1705481089_MLM-honey-blog.webp",
    author: "Madhu Prangan",
    date: "2024-01-20",
    category: "Comparison",
    readTime: "6 min",
  },
  {
    id: 3,
    title: "Health Benefits of Sundarbans Honey",
    excerpt: "Sundarbans honey is a natural powerhouse of health benefits...",
    content: `Sundarbans honey is a natural powerhouse of health benefits.

It helps boost immunity, making your body stronger against infections. Its antibacterial properties aid in healing wounds and soothing sore throats.

Regular consumption can improve digestion and metabolism. It also provides instant energy without harmful sugars.

This honey is also known for its role in skincare—helping maintain clear and glowing skin.

Including Sundarbans honey in your daily routine is a simple step toward a healthier lifestyle.`,
    image: "/src/assets/blog/Honey.jpg",
    author: "Madhu Prangan",
    date: "2024-01-25",
    category: "Health Benefits",
    readTime: "5 min",
  },
  {
    id: 4,
    title: "The Journey of Honey: From Forest to Your Table",
    excerpt: "Every jar of Sundarbans honey has an incredible journey behind it...",
    content: `Every jar of Sundarbans honey has an incredible journey behind it.

It begins deep inside the forest, where wild bees build hives high in trees. Skilled Mouals collect the honey carefully, often facing dangers like wild animals and rough terrain.

The honey is then filtered minimally to remove impurities while preserving its natural nutrients.

At Madhu Prangan, we ensure hygienic packaging without destroying the raw quality of honey.

From forest to table, the process is natural, ethical, and respectful to both bees and nature.`,
    image: "/src/assets/blog/sundarbans-honey-collectors-aerial-dhritiman-mukherjee_edegjy.jpg",
    author: "Madhu Prangan",
    date: "2024-02-01",
    category: "Process",
    readTime: "7 min",
  },
  {
    id: 5,
    title: "Raw Honey vs Processed Honey: What You Need to Know",
    excerpt: "Raw honey retains all its natural nutrients, while processed honey often loses them...",
    content: `Raw honey retains all its natural nutrients, while processed honey often loses them.

Processed honey is heated and filtered excessively, which destroys enzymes and reduces its health benefits.

Sundarbans honey is raw and unprocessed, meaning it keeps all its vitamins, minerals, and antioxidants intact.

It may crystallize over time—this is a sign of purity, not spoilage.

If you want real health benefits, always choose raw honey like Sundarbans honey.`,
    image: "/src/assets/blog/5._using_smoke_to_keep_the_bees_away.webp",
    author: "Madhu Prangan",
    date: "2024-02-05",
    category: "Education",
    readTime: "6 min",
  },
  {
    id: 6,
    title: "How to Use Sundarbans Honey in Daily Life",
    excerpt: "Sundarbans honey is versatile and easy to include in your daily routine...",
    content: `Sundarbans honey is versatile and easy to include in your daily routine.

Start your day with warm water and honey to boost metabolism. Use it as a natural sweetener in tea or coffee.

It can be added to smoothies, desserts, or even traditional recipes.

For skincare, apply it as a natural face mask to moisturize and brighten your skin.

With so many uses, Sundarbans honey is more than food—it's a lifestyle.`,
    image: "/src/assets/blog/honey-collection.jpeg",
    author: "Madhu Prangan",
    date: "2024-02-10",
    category: "Usage Tips",
    readTime: "5 min",
  },
  {
    id: 7,
    title: "The Role of Honey in Natural Healing",
    excerpt: "Honey has been used as medicine for centuries, and Sundarbans honey is no exception...",
    content: `Honey has been used as medicine for centuries, and Sundarbans honey is no exception.

Its antibacterial and anti-inflammatory properties make it effective for treating coughs, wounds, and infections.

It soothes sore throats and helps improve respiratory health.

Many people also use honey to improve digestion and gut health.

Choosing natural remedies like Sundarbans honey helps reduce dependency on chemicals and supports holistic wellness.`,
    image: "/src/assets/blog/Royal_Bee_Brother_Wild_Honey_Bee6_62ffea00-31a1-461d-be43-69010e076b20_1024x1024.webp",
    author: "Madhu Prangan",
    date: "2024-02-15",
    category: "Wellness",
    readTime: "6 min",
  },
  {
    id: 8,
    title: "Protecting the Sundarbans and Sustainable Honey Collection",
    excerpt: "The Sundarbans is one of the most important ecosystems in the world...",
    content: `The Sundarbans is one of the most important ecosystems in the world.

Sustainable honey collection ensures that bees are not harmed and forests remain protected.

Traditional collectors follow methods that allow bees to rebuild their hives, maintaining ecological balance.

At Madhu Prangan, we support ethical sourcing practices that protect both nature and local communities.

By buying Sundarbans honey, you contribute to environmental conservation.`,
    image: "/src/assets/blog/honey-collection.jpeg",
    author: "Madhu Prangan",
    date: "2024-02-20",
    category: "Sustainability",
    readTime: "7 min",
  },
  {
    id: 9,
    title: "Why Choose Madhu Prangan Honey?",
    excerpt: "At Madhu Prangan, purity is our promise...",
    content: `At Madhu Prangan, purity is our promise.

We source our honey directly from the Sundarbans, ensuring it remains 100% natural and chemical-free.

Our honey is carefully processed to retain its original taste, aroma, and nutrients.

We prioritize quality, hygiene, and customer trust above everything.

When you choose Madhu Prangan, you choose authenticity, health, and the true taste of nature.`,
    image: "/src/assets/blog/Honey.jpg",
    author: "Madhu Prangan",
    date: "2024-02-25",
    category: "Brand",
    readTime: "5 min",
  },
];
