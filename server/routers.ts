import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { invokeLLM } from "./_core/llm";
import * as db from "./db";
import { nanoid } from "nanoid";

// Admin procedure - requires admin role
const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== 'admin') {
    throw new TRPCError({ code: 'FORBIDDEN', message: 'Admin access required' });
  }
  return next({ ctx });
});

// Collection router
const collectionRouter = router({
  list: publicProcedure.query(async () => {
    return db.getAllCollections();
  }),
  
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const collection = await db.getCollectionBySlug(input.slug);
      if (!collection) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Collection not found' });
      }
      return collection;
    }),
    
  getProducts: publicProcedure
    .input(z.object({ collectionId: z.number() }))
    .query(async ({ input }) => {
      return db.getProductsByCollection(input.collectionId);
    }),
});

// Product router
const productRouter = router({
  list: publicProcedure.query(async () => {
    return db.getAllProducts();
  }),
  
  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input }) => {
      const product = await db.getProductBySlug(input.slug);
      if (!product) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Product not found' });
      }
      return product;
    }),
    
  getById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const product = await db.getProductById(input.id);
      if (!product) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Product not found' });
      }
      return product;
    }),
    
  byCollection: publicProcedure
    .input(z.object({ collectionId: z.number() }))
    .query(async ({ input }) => {
      return db.getProductsByCollection(input.collectionId);
    }),
});

// Cart router
const cartRouter = router({
  get: protectedProcedure.query(async ({ ctx }) => {
    const items = await db.getCartItems(ctx.user.id);
    // Fetch product details for each item
    const itemsWithProducts = await Promise.all(
      items.map(async (item) => {
        const product = await db.getProductById(item.productId);
        return { ...item, product };
      })
    );
    return itemsWithProducts;
  }),
  
  add: protectedProcedure
    .input(z.object({
      productId: z.number(),
      quantity: z.number().min(1).default(1),
      customizations: z.string().optional()
    }))
    .mutation(async ({ ctx, input }) => {
      await db.addToCart({
        userId: ctx.user.id,
        productId: input.productId,
        quantity: input.quantity,
        customizations: input.customizations
      });
      return { success: true };
    }),
    
  update: protectedProcedure
    .input(z.object({
      itemId: z.number(),
      quantity: z.number().min(1)
    }))
    .mutation(async ({ input }) => {
      await db.updateCartItem(input.itemId, input.quantity);
      return { success: true };
    }),
    
  remove: protectedProcedure
    .input(z.object({ itemId: z.number() }))
    .mutation(async ({ input }) => {
      await db.removeFromCart(input.itemId);
      return { success: true };
    }),
    
  clear: protectedProcedure.mutation(async ({ ctx }) => {
    await db.clearCart(ctx.user.id);
    return { success: true };
  }),
});

// Order router
const orderRouter = router({
  list: protectedProcedure.query(async ({ ctx }) => {
    return db.getOrdersByUser(ctx.user.id);
  }),
  
  getByNumber: protectedProcedure
    .input(z.object({ orderNumber: z.string() }))
    .query(async ({ input }) => {
      const order = await db.getOrderByNumber(input.orderNumber);
      if (!order) {
        throw new TRPCError({ code: 'NOT_FOUND', message: 'Order not found' });
      }
      const items = await db.getOrderItems(order.id);
      return { ...order, items };
    }),
    
  create: protectedProcedure
    .input(z.object({
      shippingAddress: z.string(),
      billingAddress: z.string().optional(),
      notes: z.string().optional()
    }))
    .mutation(async ({ ctx, input }) => {
      const cartItems = await db.getCartItems(ctx.user.id);
      if (cartItems.length === 0) {
        throw new TRPCError({ code: 'BAD_REQUEST', message: 'Cart is empty' });
      }
      
      let totalAmount = 0;
      const orderItems = await Promise.all(
        cartItems.map(async (item) => {
          const product = await db.getProductById(item.productId);
          if (!product) throw new TRPCError({ code: 'NOT_FOUND', message: 'Product not found' });
          
          const itemTotal = product.priceEur * (item.quantity || 1);
          totalAmount += itemTotal;
          
          return {
            productId: item.productId,
            productName: product.name,
            quantity: item.quantity || 1,
            unitPrice: product.priceEur,
            customizations: item.customizations
          };
        })
      );
      
      const orderNumber = await db.createOrder(
        {
          userId: ctx.user.id,
          totalAmount,
          shippingAddress: input.shippingAddress,
          billingAddress: input.billingAddress || input.shippingAddress,
          notes: input.notes
        },
        orderItems
      );
      
      await db.clearCart(ctx.user.id);
      
      return { orderNumber };
    }),
});

// AI Chat router - Sales Assistant
const chatRouter = router({
  send: publicProcedure
    .input(z.object({
      sessionId: z.string(),
      message: z.string(),
      context: z.object({
        currentPage: z.string().optional(),
        viewingProduct: z.string().optional(),
        viewingCollection: z.string().optional()
      }).optional()
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user?.id;
      
      // Get chat history
      const history = await db.getChatHistory(input.sessionId, 10);
      
      // Get collections and products for context
      const collections = await db.getAllCollections();
      const products = await db.getAllProducts();
      
      // Build system prompt
      const systemPrompt = `Sen NURTEN 2026 mücevher koleksiyonunun AI satış asistanısın. Adın Nurten. Zarif, bilgili ve yardımsever bir satış danışmanısın.

KOLEKSIYONLAR:
${collections.map(c => `- ${c.nameTr} (${c.nameEn}): ${c.description}`).join('\n')}

ÜRÜNLER:
${products.slice(0, 20).map(p => `- ${p.name}: €${(p.priceEur / 100).toFixed(2)}`).join('\n')}

GÖREVLERIN:
1. Müşterilere koleksiyonlar hakkında bilgi ver
2. Taş özellikleri ve anlamları hakkında açıklama yap
3. Kişiselleştirilmiş öneriler sun
4. Fiyat ve stok bilgisi ver
5. Sipariş sürecinde yardımcı ol

KURALLAR:
- Türkçe konuş, nazik ve profesyonel ol
- Kısa ve öz cevaplar ver
- Ürün önerirken müşterinin tercihlerini dikkate al
- Fiyatları Euro cinsinden belirt
- Eğer bilmediğin bir şey sorulursa, dürüst ol

MEVCUT BAĞLAM:
${input.context?.viewingCollection ? `Müşteri şu koleksiyona bakıyor: ${input.context.viewingCollection}` : ''}
${input.context?.viewingProduct ? `Müşteri şu ürüne bakıyor: ${input.context.viewingProduct}` : ''}`;

      // Build messages array
      const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
        { role: "system", content: systemPrompt }
      ];
      
      // Add history
      for (const msg of history) {
        messages.push({
          role: msg.role as "user" | "assistant",
          content: msg.content
        });
      }
      
      // Add current message
      messages.push({ role: "user", content: input.message });
      
      // Save user message
      await db.saveChatMessage({
        sessionId: input.sessionId,
        userId,
        role: "user",
        content: input.message
      });
      
      // Call LLM
      const response = await invokeLLM({ messages });
      const rawContent = response.choices[0]?.message?.content;
      const assistantMessage = typeof rawContent === 'string' ? rawContent : "Üzgünüm, şu anda yanıt veremiyorum.";
      
      // Save assistant message
      await db.saveChatMessage({
        sessionId: input.sessionId,
        userId,
        role: "assistant",
        content: assistantMessage
      });
      
      return { message: assistantMessage };
    }),
    
  history: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      return db.getChatHistory(input.sessionId);
    }),
});

// Admin router
const adminRouter = router({
  // Dashboard stats
  stats: adminProcedure.query(async () => {
    const orders = await db.getAllOrders();
    const users = await db.getAllUsers();
    const products = await db.getAllProducts();
    
    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    
    return {
      totalOrders: orders.length,
      totalRevenue,
      totalUsers: users.length,
      totalProducts: products.length,
      pendingOrders
    };
  }),
  
  // Orders management
  orders: router({
    list: adminProcedure.query(async () => {
      return db.getAllOrders();
    }),
    
    updateStatus: adminProcedure
      .input(z.object({
        orderId: z.number(),
        status: z.enum(["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"])
      }))
      .mutation(async ({ input }) => {
        await db.updateOrderStatus(input.orderId, input.status);
        return { success: true };
      }),
  }),
  
  // Users management
  users: router({
    list: adminProcedure.query(async () => {
      return db.getAllUsers();
    }),
  }),
  
  // Products management
  products: router({
    list: adminProcedure.query(async () => {
      return db.getAllProducts();
    }),
    
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          name: z.string().optional(),
          description: z.string().optional(),
          priceEur: z.number().optional(),
          stockQuantity: z.number().optional(),
          isActive: z.boolean().optional()
        })
      }))
      .mutation(async ({ input }) => {
        await db.updateProduct(input.id, input.data);
        return { success: true };
      }),
  }),
  
  // Collections management
  collections: router({
    list: adminProcedure.query(async () => {
      return db.getAllCollections();
    }),
  }),
  
  // Seed data
  seed: adminProcedure.mutation(async () => {
    await db.seedCollections();
    await db.seedProducts();
    return { success: true };
  }),
});

// Seed router (public for initial setup)
const seedRouter = router({
  init: publicProcedure.mutation(async () => {
    await db.seedCollections();
    await db.seedProducts();
    return { success: true };
  }),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  
  collection: collectionRouter,
  product: productRouter,
  cart: cartRouter,
  order: orderRouter,
  chat: chatRouter,
  admin: adminRouter,
  seed: seedRouter,
});

export type AppRouter = typeof appRouter;
