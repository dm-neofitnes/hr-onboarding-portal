import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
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

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.id) {
    throw new Error("User ID is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      id: user.id,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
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
    if (user.role === undefined) {
      if (user.id === ENV.ownerId) {
        user.role = 'admin';
        values.role = 'admin';
        updateSet.role = 'admin';
      }
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUser(id: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Onboarding steps queries
export async function getAllOnboardingSteps() {
  const db = await getDb();
  if (!db) return [];
  const { onboardingSteps } = await import("../drizzle/schema");
  return db.select().from(onboardingSteps).orderBy(onboardingSteps.stepNumber);
}

export async function getUserProgress(userId: string) {
  const db = await getDb();
  if (!db) return [];
  const { userProgress } = await import("../drizzle/schema");
  return db.select().from(userProgress).where(eq(userProgress.userId, userId));
}

export async function toggleStepCompletion(userId: string, stepId: string) {
  const db = await getDb();
  if (!db) return null;
  const { userProgress } = await import("../drizzle/schema");
  
  // Check if progress exists
  const { and } = await import("drizzle-orm");
  const existing = await db.select().from(userProgress)
    .where(and(
      eq(userProgress.userId, userId),
      eq(userProgress.stepId, stepId)
    ))
    .limit(1);
  
  if (existing.length > 0) {
    // Toggle completion
    const newCompleted = existing[0].completed ? null : new Date();
    await db.update(userProgress)
      .set({ completed: newCompleted })
      .where(eq(userProgress.id, existing[0].id));
    return { ...existing[0], completed: newCompleted };
  } else {
    // Create new progress entry
    const id = `progress_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await db.insert(userProgress).values({
      id,
      userId,
      stepId,
      completed: new Date(),
    });
    return { id, userId, stepId, completed: new Date() };
  }
}

// FAQ queries
export async function getAllFAQs() {
  const db = await getDb();
  if (!db) return [];
  const { faqs } = await import("../drizzle/schema");
  return db.select().from(faqs);
}

export async function searchFAQs(query: string) {
  const db = await getDb();
  if (!db) return [];
  const { faqs } = await import("../drizzle/schema");
  const { like, or } = await import("drizzle-orm");
  const searchPattern = `%${query}%`;
  return db.select().from(faqs).where(
    or(
      like(faqs.question, searchPattern),
      like(faqs.answer, searchPattern),
      like(faqs.category, searchPattern)
    )
  );
}

// Chat messages queries
export async function getChatHistory(userId: string, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  const { chatMessages } = await import("../drizzle/schema");
  const { desc } = await import("drizzle-orm");
  const messages = await db.select().from(chatMessages)
    .where(eq(chatMessages.userId, userId))
    .orderBy(desc(chatMessages.createdAt))
    .limit(limit);
  return messages.reverse();
}

export async function saveChatMessage(userId: string, role: "user" | "assistant", content: string) {
  const db = await getDb();
  if (!db) return null;
  const { chatMessages } = await import("../drizzle/schema");
  const id = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  await db.insert(chatMessages).values({ id, userId, role, content });
  return { id, userId, role, content, createdAt: new Date() };
}
