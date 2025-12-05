import { eq, desc, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, users, 
  collections, InsertCollection, Collection,
  products, InsertProduct, Product,
  cartItems, InsertCartItem, CartItem,
  orders, InsertOrder, Order,
  orderItems, InsertOrderItem, OrderItem,
  chatMessages, InsertChatMessage, ChatMessage
} from "../drizzle/schema";
import { ENV } from './_core/env';
import { nanoid } from 'nanoid';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ============ USER OPERATIONS ============
export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = { openId: user.openId };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod", "phone", "address"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllUsers() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(users).orderBy(desc(users.createdAt));
}

// ============ COLLECTION OPERATIONS ============
export async function getAllCollections() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(collections).where(eq(collections.isActive, true)).orderBy(collections.sortOrder);
}

export async function getCollectionBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(collections).where(eq(collections.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getCollectionById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(collections).where(eq(collections.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createCollection(data: InsertCollection) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(collections).values(data);
}

export async function updateCollection(id: number, data: Partial<InsertCollection>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(collections).set(data).where(eq(collections.id, id));
}

// ============ PRODUCT OPERATIONS ============
export async function getProductsByCollection(collectionId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).where(and(eq(products.collectionId, collectionId), eq(products.isActive, true)));
}

export async function getProductBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getProductById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllProducts() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).orderBy(desc(products.createdAt));
}

export async function createProduct(data: InsertProduct) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(products).values(data);
}

export async function updateProduct(id: number, data: Partial<InsertProduct>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(products).set(data).where(eq(products.id, id));
}

// ============ CART OPERATIONS ============
export async function getCartItems(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(cartItems).where(eq(cartItems.userId, userId));
}

export async function addToCart(data: InsertCartItem) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Check if item already exists
  const existing = await db.select().from(cartItems)
    .where(and(eq(cartItems.userId, data.userId), eq(cartItems.productId, data.productId)))
    .limit(1);
  
  if (existing.length > 0) {
    await db.update(cartItems)
      .set({ quantity: (existing[0].quantity || 1) + (data.quantity || 1) })
      .where(eq(cartItems.id, existing[0].id));
  } else {
    await db.insert(cartItems).values(data);
  }
}

export async function updateCartItem(id: number, quantity: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, id));
}

export async function removeFromCart(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(cartItems).where(eq(cartItems.id, id));
}

export async function clearCart(userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.delete(cartItems).where(eq(cartItems.userId, userId));
}

// ============ ORDER OPERATIONS ============
export async function createOrder(data: Omit<InsertOrder, 'orderNumber'>, items: Omit<InsertOrderItem, 'orderId'>[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const orderNumber = `NRT-${Date.now()}-${nanoid(6).toUpperCase()}`;
  const [result] = await db.insert(orders).values({ ...data, orderNumber }).$returningId();
  
  if (result && items.length > 0) {
    await db.insert(orderItems).values(items.map(item => ({ ...item, orderId: result.id })));
  }
  
  return orderNumber;
}

export async function getOrdersByUser(userId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
}

export async function getOrderByNumber(orderNumber: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getOrderItems(orderId: number) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orderItems).where(eq(orderItems.orderId, orderId));
}

export async function getAllOrders() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(orders).orderBy(desc(orders.createdAt));
}

export async function updateOrderStatus(id: number, status: Order['status']) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.update(orders).set({ status }).where(eq(orders.id, id));
}

// ============ CHAT OPERATIONS ============
export async function saveChatMessage(data: InsertChatMessage) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  await db.insert(chatMessages).values(data);
}

export async function getChatHistory(sessionId: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(chatMessages)
    .where(eq(chatMessages.sessionId, sessionId))
    .orderBy(chatMessages.createdAt)
    .limit(limit);
}

// ============ SEED DATA ============
export async function seedCollections() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existingCollections = await db.select().from(collections).limit(1);
  if (existingCollections.length > 0) return; // Already seeded
  
  const collectionsData: InsertCollection[] = [
    {
      slug: "ask-ve-sans",
      nameEn: "Love & Luck",
      nameTr: "Aşk ve Şans",
      description: "Dört yapraklı yonca motifi ile aşk ve şansı simgeleyen koleksiyon. Her yaprak armut kesim yakut veya zümrüt ile çerçevelenmiş pırlantalarla süslenmiştir.",
      story: "Sen benim şansımsın. Her taşta bir dilek, her parçada sonsuz bir aşk hikayesi.",
      stones: JSON.stringify(["Emerald", "Ruby", "Diamond"]),
      metals: JSON.stringify(["18K Rose Gold"]),
      icon: "🍀",
      colorPrimary: "#B76E79",
      colorSecondary: "#50C878",
      sortOrder: 1
    },
    {
      slug: "dogaya-donus",
      nameEn: "Return to Nature",
      nameTr: "Doğaya Dönüş",
      description: "Gün batımında ormanın renklerini kutlayan koleksiyon. Yaprak şeklindeki halkalar sitrin ve zümrüt ile süslenmiştir.",
      story: "Doğanın kalbinde, altın yaprakların arasında kaybolmak...",
      stones: JSON.stringify(["Citrine", "Emerald", "Diamond"]),
      metals: JSON.stringify(["18K Rose Gold"]),
      icon: "🌿",
      colorPrimary: "#E4D00A",
      colorSecondary: "#228B22",
      sortOrder: 2
    },
    {
      slug: "tutkunun-rengi",
      nameEn: "Color of Passion",
      nameTr: "Tutkunun Rengi",
      description: "Cesur renklerle tutkuyu yakalayan koleksiyon. Fuşya yakutlar ve yeşil zümrütler birbirine sarılır.",
      story: "Tutkuyla yanan bir kalp, renklerin dansında kaybolur.",
      stones: JSON.stringify(["Fuchsia Ruby", "Emerald", "Citrine"]),
      metals: JSON.stringify(["18K Yellow Gold", "18K Rose Gold"]),
      icon: "🔥",
      colorPrimary: "#FF00FF",
      colorSecondary: "#FFD700",
      sortOrder: 3
    },
    {
      slug: "gunesin-sicakligi",
      nameEn: "Warmth of the Sun",
      nameTr: "Güneşin Sıcaklığı",
      description: "Güneş ışığından ilham alan koleksiyon. Parlak sitrinler güneşin sıcaklığını yansıtır.",
      story: "Her sabah yeniden doğan güneş gibi, umut ve sıcaklık taşıyan parçalar.",
      stones: JSON.stringify(["Citrine", "White Diamond"]),
      metals: JSON.stringify(["18K Yellow Gold"]),
      icon: "☀️",
      colorPrimary: "#FFD700",
      colorSecondary: "#FFA500",
      sortOrder: 4
    },
    {
      slug: "suyun-sesi",
      nameEn: "Sound of Water",
      nameTr: "Suyun Sesi",
      description: "Suyun akışkanlığını damla şeklindeki motiflerle ifade eden koleksiyon. Mor turmalin ve yakutlar dalgaları simgeler.",
      story: "Suyun fısıltısı, taşların şarkısı... Huzurun melodisi.",
      stones: JSON.stringify(["Violet Tourmaline", "Ruby", "Diamond"]),
      metals: JSON.stringify(["18K Rose Gold"]),
      icon: "💧",
      colorPrimary: "#8B008B",
      colorSecondary: "#E6E6FA",
      sortOrder: 5
    },
    {
      slug: "zamansiz-ask",
      nameEn: "Timeless Love",
      nameTr: "Zamansız Aşk",
      description: "Sonsuzluk sembolleri ve iç içe geçen dairelerle ebedi aşkı temsil eden koleksiyon.",
      story: "Zaman geçer, aşk kalır. Sonsuzluğun parıltısı.",
      stones: JSON.stringify(["White Diamond", "Fancy Diamond"]),
      metals: JSON.stringify(["18K Rose Gold", "18K Yellow Gold"]),
      icon: "♾️",
      colorPrimary: "#FFB6C1",
      colorSecondary: "#FFFACD",
      sortOrder: 6
    },
    {
      slug: "hayata-renk-kat",
      nameEn: "Add Color to Life",
      nameTr: "Hayata Renk Kat",
      description: "Renklerin kutlaması. Çok renkli turmalinler, inciler ve pırlantalar bir arada.",
      story: "Hayat bir gökkuşağı, her renk bir duygu, her parça bir hikaye.",
      stones: JSON.stringify(["Pink Tourmaline", "Green Tourmaline", "Blue Tourmaline", "Pearl", "Diamond"]),
      metals: JSON.stringify(["18K Yellow Gold"]),
      icon: "🌈",
      colorPrimary: "#FF69B4",
      colorSecondary: "#00CED1",
      sortOrder: 7
    },
    {
      slug: "sevginin-koruyucu-gucu",
      nameEn: "Protective Power of Love",
      nameTr: "Sevginin Koruyucu Gücü",
      description: "Koruyucu meleklerden ilham alan koleksiyon. Stilize kanatlar altın ve pırlantalarla işlenmiştir.",
      story: "Sevgi korur, sevgi sarar. Bir meleğin kanatları altında güvende.",
      stones: JSON.stringify(["Diamond"]),
      metals: JSON.stringify(["18K Yellow Gold", "Platinum"]),
      icon: "🪽",
      colorPrimary: "#FFD700",
      colorSecondary: "#FFFFFF",
      sortOrder: 8
    }
  ];
  
  await db.insert(collections).values(collectionsData);
}

export async function seedProducts() {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existingProducts = await db.select().from(products).limit(1);
  if (existingProducts.length > 0) return; // Already seeded
  
  const allCollections = await db.select().from(collections);
  
  const productsData: InsertProduct[] = [];
  
  for (const collection of allCollections) {
    // Create 3 products per collection: necklace, earrings, bracelet/ring
    productsData.push(
      {
        collectionId: collection.id,
        slug: `${collection.slug}-kolye`,
        name: `${collection.nameTr} Kolye`,
        productType: "necklace",
        description: `${collection.nameTr} koleksiyonundan zarif kolye. ${collection.description}`,
        stones: collection.stones,
        metals: collection.metals,
        priceEur: 89000 + ((collection.sortOrder ?? 0) * 10000), // €890 - €980
        stockQuantity: 5
      },
      {
        collectionId: collection.id,
        slug: `${collection.slug}-kupe`,
        name: `${collection.nameTr} Küpe`,
        productType: "earrings",
        description: `${collection.nameTr} koleksiyonundan şık küpe çifti. ${collection.description}`,
        stones: collection.stones,
        metals: collection.metals,
        priceEur: 65000 + ((collection.sortOrder ?? 0) * 8000), // €650 - €714
        stockQuantity: 8
      },
      {
        collectionId: collection.id,
        slug: `${collection.slug}-bileklik`,
        name: `${collection.nameTr} Bileklik`,
        productType: "bracelet",
        description: `${collection.nameTr} koleksiyonundan zarif bileklik. ${collection.description}`,
        stones: collection.stones,
        metals: collection.metals,
        priceEur: 75000 + ((collection.sortOrder ?? 0) * 9000), // €750 - €822
        stockQuantity: 6
      },
      {
        collectionId: collection.id,
        slug: `${collection.slug}-set`,
        name: `${collection.nameTr} Tam Set`,
        productType: "set",
        description: `${collection.nameTr} koleksiyonunun tamamı: Kolye, küpe ve bileklik. ${collection.description}`,
        stones: collection.stones,
        metals: collection.metals,
        priceEur: 199000 + ((collection.sortOrder ?? 0) * 25000), // €1990 - €2190
        stockQuantity: 3
      }
    );
  }
  
  await db.insert(products).values(productsData);
}
