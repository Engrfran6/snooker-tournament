import { z } from "zod"

export const registrationSchema = z.object({
  nickname: z
    .string()
    .min(2, "Nickname must be at least 2 characters")
    .max(30, "Nickname must be less than 30 characters")
    .regex(/^[a-zA-Z0-9_\s]+$/, "Nickname can only contain letters, numbers, underscores and spaces"),
  whatsappNumber: z.string().regex(/^\+?[\d\s\-()]{10,}$/, "Please enter a valid phone number"),
})

export const tournamentSearchSchema = z.object({
  query: z.string().optional(),
  status: z.enum(["all", "upcoming", "active", "completed"]).optional(),
  minFee: z.number().optional(),
  maxFee: z.number().optional(),
})

export const matchScheduleSchema = z.object({
  proposedDate: z.string().refine((date) => new Date(date) > new Date(), "Date must be in the future"),
  proposedTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Invalid time format"),
})

export const playerLookupSchema = z.object({
  identifier: z.string().min(2, "Please enter your nickname or WhatsApp number"),
})

export type RegistrationInput = z.infer<typeof registrationSchema>
export type TournamentSearchInput = z.infer<typeof tournamentSearchSchema>
export type MatchScheduleInput = z.infer<typeof matchScheduleSchema>
export type PlayerLookupInput = z.infer<typeof playerLookupSchema>
