import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { callOpenRouter } from "./openrouter";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // ============ Conversations ============
  conversations: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1).max(255),
        systemPrompt: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        const result = await db.createConversation(ctx.user.id, input.title, input.systemPrompt);
        return { success: true, conversationId: (result as any).insertId };
      }),

    list: protectedProcedure
      .query(async ({ ctx }) => {
        return await db.getUserConversations(ctx.user.id);
      }),

    getById: protectedProcedure
      .input(z.object({ conversationId: z.number() }))
      .query(async ({ ctx, input }) => {
        const conversation = await db.getConversationById(input.conversationId, ctx.user.id);
        if (!conversation) {
          throw new Error("Conversation not found");
        }
        const messageList = await db.getConversationMessages(input.conversationId);
        return { conversation, messages: messageList };
      }),

    rename: protectedProcedure
      .input(z.object({
        conversationId: z.number(),
        title: z.string().min(1).max(255),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.updateConversation(input.conversationId, ctx.user.id, { title: input.title });
        return { success: true };
      }),

    delete: protectedProcedure
      .input(z.object({ conversationId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.deleteConversation(input.conversationId, ctx.user.id);
        return { success: true };
      }),

    updateSystemPrompt: protectedProcedure
      .input(z.object({
        conversationId: z.number(),
        systemPrompt: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.updateConversation(input.conversationId, ctx.user.id, {
          systemPrompt: input.systemPrompt,
        });
        return { success: true };
      }),
  }),

  // ============ Messages ============
  messages: router({
    send: protectedProcedure
      .input(z.object({
        conversationId: z.number(),
        content: z.string().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        const conversation = await db.getConversationById(input.conversationId, ctx.user.id);
        if (!conversation) {
          throw new Error("Conversation not found");
        }

        await db.addMessage(input.conversationId, "user", input.content);

        const messages = await db.getConversationMessages(input.conversationId);
        const conversationHistory = messages.map(msg => ({
          role: msg.role as "user" | "assistant" | "system",
          content: msg.content,
        }));

        try {
          const aiResponse = await callOpenRouter({
            model: conversation.model,
            messages: [
              { role: "system", content: conversation.systemPrompt },
              ...conversationHistory,
            ],
            temperature: parseFloat(conversation.temperature.toString()),
            max_tokens: conversation.maxTokens,
          });

          await db.addMessage(input.conversationId, "assistant", aiResponse);
          return { success: true, response: aiResponse };
        } catch (error) {
          const errorMsg = error instanceof Error ? error.message : "Unknown error";
          const errorMessage = `Error: ${errorMsg}`;
          await db.addMessage(input.conversationId, "assistant", errorMessage);
          throw error;
        }
      }),
  }),

  // ============ System Config ============
  systemConfig: router({
    get: protectedProcedure
      .query(async ({ ctx }) => {
        let config = await db.getSystemConfig(ctx.user.id);
        if (!config) {
          await db.createOrUpdateSystemConfig(ctx.user.id, {});
          config = await db.getSystemConfig(ctx.user.id);
        }
        return config;
      }),

    update: protectedProcedure
      .input(z.object({
        defaultSystemPrompt: z.string().optional(),
        defaultModel: z.string().optional(),
        defaultTemperature: z.string().optional(),
        defaultMaxTokens: z.number().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createOrUpdateSystemConfig(ctx.user.id, input);
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
