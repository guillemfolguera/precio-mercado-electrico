import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  test1: defineTable({
    name: v.string(),
    email: v.string(),
  }),
});
