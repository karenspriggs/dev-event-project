import {NextRequest, NextResponse} from "next/server";
import connectDB from "@/lib/mongodb";
import Event from '@/database/event.model';

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const formData = await req.formData();

        const event = {
            ...Object.fromEntries(formData.entries()),
            agenda: JSON.parse(formData.get("agenda") as string),
            tags: JSON.parse(formData.get("tags") as string)
        };

        const createdEvent = await Event.create(event);

        return NextResponse.json({message: "Event Created Successfully", event: createdEvent}, { status: 201 });
    } catch (e) {
        console.error(e)
        return NextResponse.json({message: "Event Creation Failed", error: e instanceof Error ? e.message : "Unknown Error"})
    }
}