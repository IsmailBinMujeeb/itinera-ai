import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { z } from 'zod';
import env from './env.js';

const model = new ChatGoogleGenerativeAI({
    model: 'gemini-3.5-flash',
    temperature: 0,
    apiKey: env.GOOGLE_API_KEY,
});

const schema = z.object({
    title: z.string().nullable(),
    description: z.string().nullable(),
    destination: z.string().nullable(),
    start_date: z.iso.datetime().nullable(),
    end_date: z.iso.datetime().nullable(),
    flights: z
        .array(
            z.object({
                from: z.string().nullable(),
                to: z.string().nullable(),
                time: z.iso.datetime().nullable(),
            })
        )
        .default([]),
    hotel: z
        .object({
            name: z.string().nullable(),
            address: z.string().nullable(),
        })
        .nullable(),
    daily_plans: z
        .array(
            z.object({
                date: z.iso.datetime().nullable(),
                activities: z.string().nullable(),
            })
        )
        .default([]),
});

const structuredModel = model.withStructuredOutput(schema);

export async function invoke(text) {
    const result = await structuredModel.invoke(
        `You are an AI travel itinerary assistant.

        Your task is to analyze travel booking information extracted from uploaded travel documents such as flight tickets, hotel reservations, train tickets, or travel confirmations.

        Extract all relevant travel information accurately and generate a structured itinerary.

        Rules:
        - Only use information present in the provided text
        - Do not hallucinate missing booking details
        - If information is missing, return null
        - Organize the itinerary clearly
        - Generate a user-friendly daily travel plan
        - Return valid JSON only
        - Dates should be in ISO format when possible

        Extract travel details and generate itinerary.

        Booking Information:
        ${text}`
    );

    return result;
}
